const Event = require('../../../Event')
module.exports = class OnCommandEcoSystemMain extends Event {
    data = {

    };
    constructor() {
        var name = `OnCommandEcoSystemMain`;
        super(name);
    };
    async onCoreNew() {
        await super.onCoreNew();
        var result = {}
        switch (this.data.params[0]) {
            case `toggle`: result = await global.system.runEvent(`OnCommandToggleEcoSystemMain`, this.data)
                break;
            default: this.finish(false, `Unable to find command`)
        }
        if (result) {
            if (result.communication) { this.communication = result.communication }
            if (result.status) { this.status = result.status }
            this.data = result.data
            this.finish(true, `Finished`)
            return this;
        } else {
            this.finish(false, `Unable to find command`)
            return this;
        }
    };
    async onNodeNew() {
        await super.onNodeNew();
        this.finish(false, `Disabled for NodeNew`)
        return this
    };
    async onCoreReceived() {
        await super.onCoreReceived();
        var result = {}
        switch (this.data.params[0]) {
            case `toggle`: result = await global.system.runEvent(`OnCommandToggleEcoSystemMain`, this.data)
                break;
            default: this.finish(false, `Unable to find command`)
        }
        if (result) {
            if (result.communication) { this.communication = result.communication }
            if (result.status) { this.status = result.status }
            this.data = result.data
            this.finish(true, `Finished`)
            return this;
        } else {
            this.finish(false, `Unable to find command`)
            return this;
        }
    };
    async onNodeReceived() {
        await super.onNodeReceived();
        this.finish(false, `Disabled for NodeReceived`)
        return this
    };
};