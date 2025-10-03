const WebSocket = require('ws');

module.exports = class ShellyPM2 {
    name = String;
    state = {
        socket: WebSocket,
        status: String,
        circuits: [
            {
                enabled: Boolean,
                wh: Number,
                kwh: Number,
                total: Number,
                voltage: Number,
                current: Number,
            },
            {
                enabled: Boolean,
                wh: Number,
                kwh: Number,
                total: Number,
                voltage: Number,
                current: Number,
            }
        ]
    }
    data = {
        circuits: [
            {
                enabled: Boolean,
                wh: Number,
                kwh: Number,
                total: Number,
                voltage: Number,
                current: Number,
            },
            {
                enabled: Boolean,
                wh: Number,
                kwh: Number,
                total: Number,
                voltage: Number,
                current: Number,
            }
        ]
    };
    config = {
        ip: String,
        update_interval: Number,
        reconnect_delay: Number
    };
    constructor(object) {
        this.name = object.name
        this.state = object.state
        this.data = object.data
        this.config = object.config
    }
    build() {
        this.data.status = 'Connecting...';
        try {
            this.state.socket = new WebSocket(`ws://${this.config.ip}/rpc`)
            this.state.socket.on('message', data => {
                try {
                    const parsedData = JSON.parse(data);
                    this.onUpdate(parsedData);
                } catch (parseError) {
                    global.system.log(4, `${this.name} : Error parsing WebSocket message: ${parseError.message}`);
                }
            });
            this.state.socket.on('open', () => {
                global.system.log(2, `${this.name} : Connected to device!`);
                this.state.status = 'Connected';
            });
            this.state.socket.on('error', (error) => {
                global.system.log(4, `${this.name} : WebSocket error occurred: ${error.message}`);
                this.state.status = 'Error';
            });
            this.state.socket.on('close', (code, reason) => {
                global.system.log(3, `${this.name} : Disconnected from device. Code: ${code}, Reason: ${reason || 'No reason'}`);
                this.state.status = 'Disconnected';

                global.system.log(0, `${this.name} : Attempting to reconnect in ${this.config.reconnect_delay / 1000} seconds...`);
                setTimeout(() => this.build(), this.config.reconnect_delay);
            });
        } catch (initError) {
            global.system.log(4, `${this.name} : Failed to initialize WebSocket: ${initError.message}`);
            this.state.status = 'Initialization Error';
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
    stop() {
        if (this.state.socket) {
            this.state.socket.close();
            this.state.socket = null;
        }
        global.system.log(0, `${this.name} : Instance stopped.`);
    }
    toggle(switchId) {
        if (switchId !== 0 && switchId !== 1) {
            global.system.log(4, `${this.name} : Invalid switchId: ${switchId}. Must be 0 or 1.`);
            return;
        }

        const currentEnableState = this.state.circuits[switchId].enabled;
        const newEnableState = !currentEnableState;
        global.system.log(0, `${this.name} : Toggling switch ${switchId} from ${currentEnableState ? 'ON' : 'OFF'} to ${newEnableState ? 'ON' : 'OFF'}.`);
        this.setSwitch(switchId, newEnableState);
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
                this.data.status = 'Connected';
            } catch (sendError) {
                global.system.log(4, `${this.name} : Error sending status request: ${sendError.message}`);
                this.data.status = 'Connected';
            }
        } else {
            global.system.log(1, `${this.name} : WebSocket not open, cannot send status request.`);
            this.data.status = 'Disconnected';
        }
    }
    setSwitch(switchId, state) {
        if (this.state.socket && this.state.socket.readyState === WebSocket.OPEN) {
            if (switchId !== 0 && switchId !== 1) {
                global.system.log(4, `${this.name} : Invalid switchId: ${switchId}. Must be 0 or 1.`);
                return;
            }
            const setSwitchRequest = {
                id: 2,
                src: 'user_1',
                method: 'Switch.Set',
                params: {
                    id: switchId,
                    on: state,
                },
            };

            try {
                this.state.socket.send(JSON.stringify(setSwitchRequest));
                global.system.log(0, `${this.name} : Sent command to set switch ${switchId} to ${state ? 'ON' : 'OFF'}.`);
                this.state.circuits[switchId].enabled = state;
            } catch (sendError) {
                global.system.log(4, `${this.name} : Error sending switch control request: ${sendError.message}`);
            }
        } else {
            global.system.log(1, `${this.name} : WebSocket not open, cannot send switch control request.`);
        }
    }
    async onUpdate(data) {
        if (data.id === 1 && data.result) {
            const status = data.result;
            global.system.log(0, `${this.name} : Received direct Shelly status update response.`);

            if (status['switch:0']) {
                this.updateState(0, status['switch:0']);
            }

            if (status['switch:1']) {
                this.updateState(1, status['switch:1']);
            }
        }
    }
    updateState(circuitId, circuitData) {
        this.state.circuits[circuitId].enabled = circuitData.output
        this.state.circuits[circuitId].wh = circuitData.apower
        this.state.circuits[circuitId].kwh = circuitData.apower / 1000
        this.state.circuits[circuitId].voltage = circuitData.voltage
        this.state.circuits[circuitId].current = circuitData.current
        this.state.circuits[circuitId].total = circuitData.aenergy.total
        this.data.circuits[circuitId].enabled = circuitData.output
        this.data.circuits[circuitId].wh = circuitData.apower
        this.data.circuits[circuitId].kwh = circuitData.apower / 1000
        this.data.circuits[circuitId].voltage = circuitData.voltage
        this.data.circuits[circuitId].current = circuitData.current
        this.data.circuits[circuitId].total = circuitData.aenergy.total
    }
}