// unifi_network_client.js
const Application = require('../../Application');
const axios = require('axios');
const WebSocket = require('ws');
const https = require('https');

// The class is now a module export
module.exports = class Unifi extends Application {
    name = String;
    state = {
        enabled: Boolean,
        ready: Boolean,
        running: Boolean,
        status: String,
        loops: Array,
        client: Object,
        networkWs: Object,
        wsReconnectAttempts: Number,
        maxReconnectAttempts: Number,
    };
    data = {};
    config = {
        host: String,
        port: Number,
        ssl: Boolean,
        username: String,
        password: String,
        loops: Array
    };
    isUniFiOS = null;
    session = null;

    constructor(name = 'Unifi') {
        super(name, true);
        this.name = name;
        this.state.networkWs = null;
        this.state.wsReconnectAttempts = 0;
        this.state.maxReconnectAttempts = 5;
        const DATA_OBJECTS = require(`../../Data/${this.name}/Application`)

        if (DATA_OBJECTS) {
            this.state = DATA_OBJECTS.state
            this.data = DATA_OBJECTS.data
            this.config = DATA_OBJECTS.config
        } else {
        }
    }

    async build() {
        await super.build();
        this.validate(this.state, this.data, this.config);
        await this.is_unifi_os();
        this.state.ready = true;
    }
    async start() {
        this.state.status = 'Starting';
        try {
            await this._login();
            this.loop1();
            this.state.running = true;
            this.state.status = 'Running';
            global.system.log(1, 'UnifiNetwork client started.');
        } catch (error) {
            global.system.log(4, `Failed to start UnifiNetwork client: ${error.message}`);
            this.state.status = 'Error';
            this.state.running = false;
            this.loop1();
        }
    }
    async is_unifi_os() {
        try {
            const agent = new https.Agent({ rejectUnauthorized: this.config.ssl });
            const response = await axios.head(`https://${this.config.host}:${this.config.port}`, { httpsAgent: agent, timeout: 5000 });
            this.isUniFiOS = response.status === 200;
            global.system.log(2, `UniFi OS controller detected: ${this.isUniFiOS}`);
        } catch (error) {
            global.system.log(3, 'Unable to determine controller type - assuming standard.');
            this.isUniFiOS = false;
        }
    }

    async _login() {
        const loginUrl = this.isUniFiOS ? `https://${this.config.host}/api/auth/login` : `https://${this.config.host}:${this.config.port}/api/login`;
        const agent = new https.Agent({ rejectUnauthorized: this.config.ssl });
        this.session = axios.create({ httpsAgent: agent });

        const payload = { username: this.config.username, password: this.config.password, strict: true };

        const response = await this.session.post(loginUrl, payload, {
            headers: { 'Content-Type': 'application/json' }
        });

        const cookies = response.headers['set-cookie'];
        if (!cookies) {
            throw new Error('No cookies received after login.');
        }
        this.cookie = cookies.map(cookie => cookie.split(';')[0]).join('; ');
        global.system.log(2, 'Login successful. Session cookie obtained.');
    }

    async loop1() {
        this.state.loops[0] = setInterval(async () => {
            if (this.state.enabled) {
                if (!this.state.networkWs || (this.state.networkWs.readyState !== WebSocket.OPEN && this.state.networkWs.readyState !== WebSocket.CONNECTING)) {
                    await this.connectWebSocket();
                }
            }
        }, 15000);
    }

    async connectWebSocket() {
        if (this.state.networkWs && typeof this.state.networkWs.close === 'function') {
            this.state.networkWs.close();
        }

        const wsUrl = this.isUniFiOS ? `wss://${this.config.host}/proxy/network/wss/s/default/events` : `wss://${this.config.host}:${this.config.port}/wss/s/default/events`;
        const agent = new https.Agent({ rejectUnauthorized: this.config.ssl });


        this.state.networkWs = new WebSocket(wsUrl, {
            agent: agent,
            headers: { 'Cookie': this.cookie }
        });

        this.state.networkWs.on('open', () => {
            global.system.log(1, 'UniFi Network WebSocket connected.');
            this.state.wsReconnectAttempts = 0;
            this.state.status = 'Running';
        });

        this.state.networkWs.on('message', data => this._handleWsMessage(data));

        this.state.networkWs.on('error', (err) => {
            global.system.log(4, `WebSocket error: ${err.message}`);
            this.state.status = 'Error';
        });

        this.state.networkWs.on('close', (code, reason) => {
            global.system.log(3, `WebSocket disconnected. Code: ${code}, Reason: ${reason}`);
            this.state.status = 'Disconnected';
        });
    }
    _handleWsMessage(data) {
        try {
            const message = JSON.parse(data.toString());
            const messageType = message.meta.message;
            global.system.log(1, `Received UniFi Network message: ${messageType}`);

            switch (messageType) {
                case 'events':
                    console.log(message.data)
                    break;
                case 'device:sync':
                    console.log(message.data[0].ip)
                    break;
                case 'device:update':
                    console.log(message.data)
                    break;
                case 'sta:sync':
                    console.log(message.data.length)
                    break;
                case 'user:sync':
                    console.log(message.data.length)
                    break;
                default:
                    global.system.log(2, `Received unknown message type: ${messageType}`);
                    break;
            }
        } catch (error) {
            global.system.log(4, `Failed to parse WebSocket message: ${error.message}`);
        }
    }
};