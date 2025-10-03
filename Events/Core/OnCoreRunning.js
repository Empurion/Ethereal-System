const Event = require('../../Event')
module.exports = class OnCoreRunning extends Event {
    data = {}
    constructor() {
        var name = `OnCoreRunning`
        super(name)
    }
    async onCoreNew() {
        await super.onCoreNew()
        this.finish(true, `Finished`)
        return this
    }
    async onNodeNew() {
        await super.onNodeNew()
        this.finish(true, `Finished`)
        return this
    }
    async onCoreReceived() {
        await super.onCoreReceived()
        this.finish(true, `Finished`)
        return this
    }
    async onNodeReceived() {
        await super.onNodeReceived()
        this.finish(true, `Finished`)
        return this
    }
}