const WebSocket = require('ws');

const RECONNECT_DELAY_MS = 5000;
const UPDATE_INTERVAL_MS = 5000; // Interval for requesting status
const MULTI_PRESS_DEBOUNCE_MS = 100; // Time window to consider presses "simultaneous"

module.exports = class ShellyI4 {
    name = String;
    state = {
        socket: WebSocket,
        status: String,
        pending: Set,
        multipress_timer: Number,
        history: {
            'input:0': Boolean,
            'input:1': Boolean,
            'input:2': Boolean,
            'input:3': Boolean,
        },
    }
    data = {
        inputs: {
            'input:0': Boolean,
            'input:1': Boolean,
            'input:2': Boolean,
            'input:3': Boolean,
        }
    };
    config = {
        ip: String,
        update_interval: Number,
        reconnect_delay: Number,
        multipress_timer: Number
    };
    constructor(object) {
        this.name = object.name
        this.state = object.state
        this.data = object.data
        this.config = object.config
    }
    async build() {

        global.system.log(0, `${this.name} : Attempting to connect to ws://${this.config.ip}/rpc...`);
        this.data.status = 'Connecting';
        try {
            this.state.socket = new WebSocket(`ws://${this.config.ip}/rpc`);
            this.state.socket.on('message', data => {
                try {
                    // console.log("Raw data received:", data); // Keep this for raw inspection
                    const parsedData = JSON.parse(data);
                    this.onShellyUpdate(parsedData);
                } catch (parseError) {
                    global.system.log(4, `${this.name} : Error parsing WebSocket message: ${parseError.message}`);
                }
            });
            this.state.socket.on('open', () => {
                global.system.log(2, `${this.name} : Connected to device!`);
                this.data.status = 'Connected';
                try {
                    this.state.socket.send(JSON.stringify({
                        id: 2,
                        src: 'user_1',
                        method: 'Input.Listen',
                        params: {
                            id: '*',
                            call_every: 0
                        }
                    }));
                    global.system.log(0, `${this.name} : Sent Input.Listen command to subscribe to input events.`);
                } catch (sendError) {
                    global.system.log(4, `${this.name} : Error sending Input.Listen request: ${sendError.message}`);
                }
            });
            this.state.socket.on('error', (error) => {
                global.system.log(4, `${this.name} : WebSocket error occurred: ${error.message}`);
                this.data.status = 'Error';
            });
            this.state.socket.on('close', (code, reason) => {
                global.system.log(3, `${this.name} : Disconnected from device. Code: ${code}, Reason: ${reason || 'No reason'}`);
                this.data.status = 'Disconnected';

                global.system.log(0, `${this.name} : Attempting to reconnect in ${this.config.reconnect_delay / 1000} seconds...`);
                setTimeout(() => this.build(), this.config.reconnect_delay);
            });
        } catch (initError) {
            global.system.log(4, `${this.name} : Failed to initialize WebSocket: ${initError.message}`);
            this.data.status = 'Initialization Error';
            setTimeout(() => this.build(), this.config.reconnect_delay);
        }
    }
    async run() {
        this.updateInterval = setInterval(() => {
            if (this.state.status === 'Connected') {
                this.getStatus();
            }
        }, this.config.update_interval);
    }
    getStatus() {
        if (this.state.socket && this.state.socket.readyState === WebSocket.OPEN) {
            try {
                this.state.socket.send(JSON.stringify({
                    id: 1,
                    src: 'user_1',
                    method: 'Shelly.GetStatus',
                    params: {},
                }));
                this.state.status = 'Connected';
            } catch (sendError) {
                global.system.log(4, `${this.name} : Error sending status request: ${sendError.message}`);
                this.state.status = 'Connected';
            }
        } else {
            global.system.log(1, `${this.name} : WebSocket not open, cannot send status request.`);
            this.state.status = 'Disconnected';
        }
    }
    async onShellyUpdate(data) {
        if (data.id === 1 && data.result) {
            global.system.log(0, `${this.name} : Received Shelly.GetStatus response.`);
            this.updateDeviceData(data.result);
        }
        else if (data.method === 'NotifyStatus' && data.params) {
            global.system.log(0, `${this.name} : Received real-time NotifyStatus notification.`);

            for (let i = 0; i <= 3; i++) {
                const inputKey = `input:${i}`;
                if (data.params[inputKey] && typeof data.params[inputKey].id !== 'undefined' && typeof data.params[inputKey].state !== 'undefined') {
                    this.updateInputState(data.params[inputKey].id, data.params[inputKey].state);
                }
            }
        }
        else {
            global.system.log(1, `${this.name} : Unhandled Shelly message type:`, data);
        }
    }
    updateDeviceData(result) {
        for (let i = 0; i <= 3; i++) {
            const inputKey = `input:${i}`;
            if (result[inputKey] && typeof result[inputKey].state !== 'undefined') {
                this.updateInputState(result[inputKey].id, result[inputKey].state);
            }
        }
    }
    updateInputState(inputId, newState) {
        const inputKey = `input:${inputId}`;
        const oldState = this.state.history[inputKey];
        this.state.history[inputKey] = newState;
        this.data.inputs[inputKey] = newState;
        if (oldState !== newState) {
            global.system.log(0, `${this.name} : Input ${inputId} changed state: ${oldState} -> ${newState}.`);
            if (newState === true) {
                this.state.pending.add(inputId);
                this.state.multipress_timer = setTimeout(() => {
                    this.processMultiPress();
                }, this.config.multipress_timer);
            } else {
                this.onButtonReleased(inputId);
            }
        }
    }
    processMultiPress() {
        const pressedButtons = Array.from(this.state.pending).sort((a, b) => a - b);
        global.system.log(2, `${this.name} : Detected combined press: ${pressedButtons.join(', ')}`);
        if (pressedButtons.length === 1) {
            this.onSingleButtonPressed(pressedButtons[0]);
        } else if (pressedButtons.length === 2) {
            this.onTwoButtonsPressed(pressedButtons[0], pressedButtons[1]);
        } else if (pressedButtons.length === 3) {
            this.onThreeButtonsPressed(pressedButtons[0], pressedButtons[1], pressedButtons[2]);
        } else if (pressedButtons.length === 4) {
            this.onFourButtonsPressed(pressedButtons[0], pressedButtons[1], pressedButtons[2], pressedButtons[3]);
        }
        this.state.pending.clear();
        this.state.multipress_timer = null;
    }
    onSingleButtonPressed(buttonId) {
        global.system.log(2, `${this.name} : Single button ${buttonId} pressed!`);
        var result = global.system.runEvent(`OnButtonEcoSystemMain`, {
            shelly: this.data._id,
            buttons: [buttonId]
        })
    }
    onTwoButtonsPressed(button1Id, button2Id) {
        global.system.log(2, `${this.name} : Two buttons pressed: ${button1Id}, ${button2Id}!`);
        var result = global.system.runEvent(`OnButtonEcoSystemMain`, {
            shelly: this.data._id,
            buttons: [button1Id, button2Id]
        })
    }
    onThreeButtonsPressed(button1Id, button2Id, button3Id) {
        global.system.log(2, `${this.name} : Three buttons pressed: ${button1Id}, ${button2Id}, ${button3Id}!`);
        var result = global.system.runEvent(`OnButtonEcoSystemMain`, {
            shelly: this.data._id,
            buttons: [button1Id, button2Id, button3Id]
        })
    }
    onFourButtonsPressed(button1Id, button2Id, button3Id, button4Id) {
        global.system.log(2, `${this.name} : Four buttons pressed: ${button1Id}, ${button2Id}, ${button3Id}, ${button4Id}!`);
        var result = global.system.runEvent(`OnButtonEcoSystemMain`, {
            shelly: this.data._id,
            buttons: [button1Id, button2Id, button3Id, button4Id]
        })
    }
    onButtonReleased(buttonId) {
        global.system.log(0, `${this.name} : Button ${buttonId} was released.`);
        // Optional: Add logic for button release events if needed (e.g., stopping a continuous action)
    }
    destroy() {
        this.stopUpdates();
        if (this.state.socket) {
            this.state.socket.close();
            this.state.socket = null;
        }
        if (this.multiPressTimer) {
            clearTimeout(this.multiPressTimer);
            this.multiPressTimer = null;
        }
        global.system.log(0, `${this.name} : Instance destroyed.`);
    }
}