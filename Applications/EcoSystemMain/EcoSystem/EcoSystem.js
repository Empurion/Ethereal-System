const WebSocket = require('ws');

module.exports = class EcosystemMain {
    name = '';
    state = {
        mode: String,
        power: {
            Heat: Boolean,
            UVB: Boolean,
        },
        atmosphere: {
            temperature: Number,
            humidity: Number
        }
    }
    data = {
        location: {}
    };
    config = {
        ip: String
    };
    constructor() {
    }
    build() {
        this.data.status = 'Connecting...';
        try {
            this.ws = new WebSocket(`ws://${this.config.ip}/rpc`);

            this.ws.on('message', data => {
                try {
                    const parsedData = JSON.parse(data);
                    this.onShellyUpdate(parsedData);
                } catch (parseError) {
                    global.system.log(4, `${this.name} : Error parsing WebSocket message: ${parseError.message}`);
                }
            });

            this.ws.on('open', () => {
                global.system.log(2, `${this.name} : Connected to device!`);
                this.data.status = 'Connected';
                this.startUpdates();
            });

            this.ws.on('error', (error) => {
                global.system.log(4, `${this.name} : WebSocket error occurred: ${error.message}`);
                this.data.status = 'Error';
                this.stopUpdates();
            });

            this.ws.on('close', (code, reason) => {
                global.system.log(3, `${this.name} : Disconnected from device. Code: ${code}, Reason: ${reason || 'No reason'}`);
                this.data.status = 'Disconnected';
                this.stopUpdates();

                global.system.log(0, `${this.name} : Attempting to reconnect in ${RECONNECT_DELAY_MS / 1000} seconds...`);
                setTimeout(() => this.build(), RECONNECT_DELAY_MS);
            });

        } catch (initError) {
            global.system.log(4, `${this.name} : Failed to initialize WebSocket: ${initError.message}`);
            this.data.status = 'Initialization Error';
            setTimeout(() => this.build(), RECONNECT_DELAY_MS);
        }

    }
    async run() {

    }
}