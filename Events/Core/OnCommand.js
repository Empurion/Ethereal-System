const Event = require('../../Event')
module.exports = class OnCommand extends Event {
    data = {
        command: String,
        params: Array
    };
    constructor() {
        var name = `OnCommand`;
        super(name);
    };
    async onCoreNew() {
        await super.onCoreNew();
        var result = {}
        console.log(this.data)
        switch (this.data.command) {
            case `core`: result = await global.system.runEvent(`OnCommandCore`, this.data)
                this.result = result.result
                this.data = result.data
                break;
            case `esm`: result = await global.system.runEvent(`OnCommandEcoSystemMain`, this.data)
                this.result = result.result
                this.data = result.data
                break;
            case `house`: result = await global.system.runEvent(`OnCommandHouse`, this.data)
                this.result = result.result
                this.data = result.data
                break;
            case `debugger`: result = await global.system.runEvent(`OnCommandDebugger`, this.data)
                this.result = result.result
                this.data = result.data
                break;
            default: this.finish(false, `Unable to find command`)
        }
        if (result) {
            if (result.communication) { this.communication = result.communication }
            if (result.status) { this.status = result.status }
            this.data = result.data
            return this;
        } else {
            this.finish(false, `Unable to run ${this.name} event`)
            return this;
        }
    };
    async onNodeNew() {
        await super.onNodeNew();
        var result = await global.system.communicate(`OnCommand`, this.data)
        if (result) {
            if (result.communication) { this.communication = result.communication }
            if (result.status) { this.status = result.status }
            this.result = result.result
            this.data = result.data
            return this;
        } else {
            this.finish(false, `Unable to run ${this.name} event`)
            return this;
        }
    };
    async onCoreReceived() {
        await super.onCoreReceived();
        var result = {}
        console.log(this.data)
        switch (this.data.command) {
            case `core`: result = await global.system.runEvent(`OnCommandCore`, this.data)
                this.result = result.result
                this.data = result.data
                break;
            case `esm`: result = await global.system.runEvent(`OnCommandEcoSystemMain`, this.data)
                this.result = result.result
                this.data = result.data
                break;
            case `house`: result = await global.system.runEvent(`OnCommandHouse`, this.data)
                this.result = result.result
                this.data = result.data
                break;
            case `debugger`: result = await global.system.runEvent(`OnCommandDebugger`, this.data)
                this.result = result.result
                this.data = result.data
                break;
            default: this.finish(false, `Unable to find command`)
        }
        if (result) {
            if (result.communication) { this.communication = result.communication }
            if (result.status) { this.status = result.status }
            this.result = result.result
            this.data = result.data
            return this;
        } else {
            this.finish(false, `Unable to run ${this.name} event`)
            return this;
        }
    };
    async onNodeNew() {
        await super.onNodeNew();
        var result = await global.system.communicate(`OnCommand`, this.data)
        if (result) {
            if (result.communication) { this.communication = result.communication }
            if (result.status) { this.status = result.status }
            this.result = result.result
            this.data = result.data
            return this;
        } else {
            this.finish(false, `Unable to run ${this.name} event`)
            return this;
        }
    };
};