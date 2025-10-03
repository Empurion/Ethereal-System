
const Application = require('../../Application');
const UniFiEventListener = require('./unifi-event-listener');
module.exports = class UniFiApp extends Application {
    //-----------------------------------------Configuration---------------------------------|||
    // Object configuration
    name = String;
    state = {
        enabled: Boolean,
        ready: Boolean,
        running: Boolean,
        status: String,
        loops: Array,
    }
    data = {
    }
    config = {
        version: String,
        loops: [
            {
                name: String,
                enabled: Boolean,
                interval: Number,
            },
        ]
    }

    constructor(name = `UniFi`, enabled = true) {
        super(name, enabled);
        this.name = name;
        this.unifiListener = null;

        // Assuming a directory structure like Data/unifi-app/data.js
        const DATA_OBJECTS = require(`./unifi-app.data`);

        if (DATA_OBJECTS) {
            // Assuming global.system.log exists for logging
            global.system.log(0, `${this.name} : Found state, enabled: ${this.state.enabled}`);
            this.state = DATA_OBJECTS.state;

            global.system.log(0, `${this.name} : Found data`);
            this.data = DATA_OBJECTS.data;

            global.system.log(0, `${this.name} : Found config`);
            this.config = DATA_OBJECTS.config;
        } else {
            global.system.log(4, `${this.name} : Unable to find current data!`);
        }
    }
    async build() {
        while (!global.Core) {
            global.system.log(3, `${this.name} : Awaiting core object..`);
            await global.system.sleep(1000);
        }
        // Assuming a validate method exists in the base class
        this.validate(this.state, this.data, this.config);
        global.system.log(0, `${this.name} : Building application..`);

        // Instantiate the UniFi event listener with config details
        this.unifiListener = new UniFiEventListener(
            this.config.unifi.host,
            this.config.unifi.username,
            this.config.unifi.password,
            this.config.unifi.port
        );

        // Set up event listeners from the UniFi listener
        this.unifiListener.on('connected', () => {
            global.system.log(0, 'App is now connected to UniFi. Listening for events...');
            this.state.ready = true;
            this.state.status = 'Ready';
        });

        this.unifiListener.on('alert.client_connected', (event) => {
            const client = event.data[0].parameters.CLIENT;
            global.system.log(0, `--- NEW CLIENT CONNECTED ---`);
            global.system.log(0, `Client Name: ${client.name}`);
            global.system.log(0, `MAC Address: ${client.mac}`);
            global.system.log(0, `IP Address: ${client.ip}`);
            global.system.log(0, '----------------------------');
            // Here you could update the application's data object
            this.data.connectedClients.push(client);
        });

        this.unifiListener.on('alert.client_disconnected', (event) => {
            const client = event.data[0].parameters.CLIENT;
            global.system.log(0, `--- CLIENT DISCONNECTED ---`);
            global.system.log(0, `Client Name: ${client.name}`);
            global.system.log(0, `MAC Address: ${client.mac}`);
            global.system.log(0, `IP Address: ${client.ip}`);
            global.system.log(0, '----------------------------');
            // Remove from the application's data object
            this.data.connectedClients = this.data.connectedClients.filter(c => c.mac !== client.mac);
        });

        this.unifiListener.on('alerts-update', (alerts) => {
            global.system.log(0, `--- UPDATING ACTIVE ALERTS ---`);
            alerts.forEach(alert => {
                global.system.log(0, `Alert: ${alert.key} | Timestamp: ${new Date(alert.timestamp).toLocaleString()}`);
            });
            global.system.log(0, '------------------------------');
            this.data.activeAlerts = alerts;
        });

        global.system.log(0, `${this.name} : Application built.`);
    }

    //-------------------------------------------Run------------------------------------------|||
    // Asynchronous function to run the object.
    async loop1() {
        await this.unifiListener.connect();

        this.state.running = true;
        this.state.status = 'Running';

        // Set up a periodic loop to check for active alerts, based on the config
        const checkAlertsLoop = this.config.loops.find(loop => loop.name === 'check-alerts');
        if (checkAlertsLoop && checkAlertsLoop.enabled) {
            this.unifiListener.checkActiveAlerts(); // Run once at start
            this.alertLoop = setInterval(() => {
                this.unifiListener.checkActiveAlerts();
            }, checkAlertsLoop.interval);

            // Store the loop in state
            this.state.loops.push({ name: checkAlertsLoop.name, id: this.alertLoop });
        }

        global.system.log(0, `${this.name} : Running.`);
    }
};

























