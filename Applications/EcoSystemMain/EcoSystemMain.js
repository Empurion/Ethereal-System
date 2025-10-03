const WebSocket = require('ws');
const Application = require('../../Application');
const ShellyPM2 = require('./EcoSystem/ShellyPM2');
const ShellyI4 = require('./EcoSystem/ShellyI4');

module.exports = class EcosystemMain extends Application {
    name = String;
    state = {
        enabled: Boolean,
        ready: Boolean,
        running: Boolean,
        status: String,
        loops: Array,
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
        location: {},
        eco_systems: [
            {

            }
        ]
    };
    config = {
    };
    constructor(name = `EcoSystemMain`) {
        super(name, true)
        this.name = name
        const DATA_OBJECTS = require(`../../Data/${this.name}/Application`)

        if (DATA_OBJECTS) {
            global.system.log(0, `${this.name} : Found state, enabled: ${this.state.enabled}`)
            this.state = DATA_OBJECTS.state

            global.system.log(0, `${this.name} : Found data`)
            this.data = DATA_OBJECTS.data

            global.system.log(0, `${this.name} : Found config`)
            this.config = DATA_OBJECTS.config
        } else {

            global.system.log(4, `${this.name} : Unable to find current data!`)
        }
    }
    async build() {
        await super.build()
        await this.validate(this.state, this.data, this.config)
        this.data.status = 'Connecting...';
        this.S10 = new ShellyPM2(require('../../Data/EcoSystemMain/S10'))
        this.S10.build()
        await this.S10.run()
        this.S11 = new ShellyPM2(require('../../Data/EcoSystemMain/S11'))
        this.S11.build()
        await this.S11.run()
        this.S12 = new ShellyPM2(require('../../Data/EcoSystemMain/S12'))
        this.S12.build()
        await this.S12.run()
        this.S13 = new ShellyPM2(require('../../Data/EcoSystemMain/S13'))
        this.S13.build()
        await this.S13.run()
        this.B10 = new ShellyI4(require('../../Data/EcoSystemMain/B10'))
        await this.B10.build()
        await this.B10.run()
        this.B11 = new ShellyI4(require('../../Data/EcoSystemMain/B10'))
        await this.B11.build()
        await this.B11.run()
    }
    async toggleAll() {
        this.S10.toggle(0)
        this.S10.toggle(1)

        this.S11.toggle(0)
        this.S11.toggle(1)

        this.S12.toggle(0)
        this.S12.toggle(1)

        this.S13.toggle(0)
        this.S13.toggle(1)
    }
    async toggleHeat(target) {
        var success = false
        switch (target) {
            case `all`: this.S13.toggle(0), this.S13.toggle(1), this.S10.toggle(1), this.S11.toggle(1),
                global.system.log(3, `Toggled all heat power`),
                success = true
                break;
            case `up`: this.S13.toggle(1),
                global.system.log(3, `Toggled up heat power`),
                success = true
                break;
            case `down`: this.S13.toggle(0),
                global.system.log(3, `Toggled down heat power`),
                success = true
                break;
            case `left`: this.S10.toggle(1),
                global.system.log(3, `Toggled left heat power`),
                success = true
                break;
            case `right`: this.S11.toggle(1),
                global.system.log(3, `Toggled right heat power`),
                success = true
                break;
        }
        return success
    }
    async toggleLED(target) {
        var success = false
        switch (target) {
            case `all`: this.S10.toggle(0), this.S11.toggle(0),
                global.system.log(3, `Toggled all LED power`),
                success = true
                break;
            case `up`: this.S10.toggle(0),
                global.system.log(3, `Toggled up LED power`),
                success = true
                break;
            case `down`: this.S11.toggle(0),
                global.system.log(3, `Toggled down LED power`),
                success = true
                break;
        }
        return success
    }
    async toggleUVB(target) {
        var success = false
        switch (target) {
            case `all`: this.S12.toggle(0),
                this.S12.toggle(1),
                global.system.log(3, `Toggled all UVB power`),
                success = true
                break;
            case `up`: this.S12.toggle(0),
                global.system.log(3, `Toggled up UVB power`),
                success = true
                break;
            case `down`: this.S12.toggle(1),
                global.system.log(3, `Toggled down UVB power`),
                success = true
                break;
        }
        return success
    }
    async run() {

    }
}