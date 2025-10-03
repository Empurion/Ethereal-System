const Event = require('../../../../Event')
module.exports = class OnCommandToggleEcoSystemMain extends Event {
    data = {

    }
    constructor() {
        var name = `OnCommandToggleEcoSystemMain`
        super(name)
    }
    async onCoreNew() {
        await super.onCoreNew()
        var result = {}
        switch (this.data.params[1]) {
            case `all`: result = await global.system.runEvent(`OnToggleEcoSystemMain`,
                {
                    state: `all`,
                    target: `all`
                }
            )
                break;
            case `uvb`: result = await global.system.runEvent(`OnToggleEcoSystemMain`,
                {
                    state: this.data.params[1],
                    target: this.data.params[2]
                }
            )
                break;
            case `heat`: result = await global.system.runEvent(`OnToggleEcoSystemMain`,
                {
                    state: this.data.params[1],
                    target: this.data.params[2]
                }
            )
                break;
            case `led`: result = await global.system.runEvent(`OnToggleEcoSystemMain`,
                {
                    state: this.data.params[1],
                    target: this.data.params[2]
                }
            )
                break;
        }
        if (result) {
            if (result.communication) { this.communication = result.communication }
            if (result.status) { this.status = result.status }
            this.data = result.data
            this.finish(true, `Finished`)
            return this;
        } else {
            this.finish(false, `Unable to run OnGetHouse event`)
            return this;
        }
    }
    async onNodeNew() {
        await super.onNodeNew()
        this.finish(true, `Finished`)
        return this
    }
    async onCoreReceived() {
        await super.onCoreReceived()
        var result = {}
        switch (this.data.params[1]) {
            case `all`: result = await global.system.runEvent(`OnToggleEcoSystemMain`,
                {
                    statee: `all`,
                    target: `all`
                }
            )
                break;
            case `uvb`: result = await global.system.runEvent(`OnToggleEcoSystemMain`,
                {
                    state: this.data.params[1],
                    target: this.data.params[2]
                }
            )
                break;
            case `heat`: result = await global.system.runEvent(`OnToggleEcoSystemMain`,
                {
                    state: this.data.params[1],
                    target: this.data.params[2]
                }
            )
                break;
            case `led`: result = await global.system.runEvent(`OnToggleEcoSystemMain`,
                {
                    state: this.data.params[1],
                    target: this.data.params[2]
                }
            )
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
            this.finish(false, `Unable to run OnGetHouse event`)
            return this;
        }
    }
    async onNodeReceived() {
        await super.onNodeReceived()
        this.finish(true, `Finished`)
        return this
    }
}