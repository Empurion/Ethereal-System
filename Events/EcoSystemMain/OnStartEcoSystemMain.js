const Event = require('../../Event')
module.exports = class OnStartEcoSystemMain extends Event {
    data = {

    };
    constructor() {
        var name = `OnStartEcoSystemMain`;
        super(name);
    };
    async onCoreNew() {
        await super.onCoreNew();
        this.finish(true, `Finished`)
        return this;
    };
    async onNodeNew() {
        await super.onNodeNew();
        global.EcoSystemMain.start();
        this.finish(true, `Finished`)
        return this;
    };
    async onCoreReceived() {
        await super.onCoreReceived();
        // LOCAL ONLY
        return this;
    };
    async onNodeReceived() {
        await super.onNodeReceived();
        // LOCAL ONLY
        return this;
    };
};