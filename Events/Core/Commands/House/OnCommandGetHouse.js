const Event = require('../../../../Event')
module.exports = class OnCommandGetHouse extends Event {
    data = {

    }
    constructor() {
        var name = `OnCommandGetHouse`
        super(name)
    }
    async onCoreNew() {
        await super.onCoreNew()
        var result = await global.system.runEvent(`OnGetHouse`, {})
        if (result) {
            if (result.communication) { this.communication = result.communication }
            if (result.status) { this.status = result.status }
            this.result = result.result
            this.data = result.data
            return this;
        } else {
            this.finish(false, `Unable to run OnGetHouse event`)
            return this;
        }
    }
    async onNodeNew() {
        await super.onNodeNew()
        this.finish(false, `Disabled for NodeNew`)
        return this
    }
    async onCoreReceived() {
        await super.onCoreReceived()
        var result = await global.system.runEvent(`OnGetHouse`, {})
        if (result) {
            if (result.communication) { this.communication = result.communication }
            if (result.status) { this.status = result.status }
            this.finish(true, `Finished`)
            return this;
        } else {
            this.finish(false, `Unable to run OnGetHouse event`)
            return this;
        }
    }
    async onNodeReceived() {
        await super.onNodeReceived()
        this.finish(false, `Disabled for NodeReceived`)
        return this
    }
}