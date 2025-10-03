const Event = require('../../Event')
module.exports = class OnCoreStarting extends Event {
    data = {}
    constructor() {
        var name = `OnCoreStarting`
        super(name)
    }
    async onCoreNew() {
        await super.onCoreNew()
        global.system.ready = true
        global.Core.startApplications()
        this.finish(true, `Finished`)
        return this
    }
    async onNodeNew() {
        await super.onNodeNew()
        global.system.ready = true
        global.Core.startApplications()
        this.finish(true, `Finished`)
        return this
    }
    async onCoreReceived() {
        await super.onCoreReceived()
        global.system.ready = true
        this.finish(true, `Finished`)
        return this
    }
    async onNodeReceived() {
        global.system.ready = true
        this.finish(true, `Finished`)
        return this
    }
}
