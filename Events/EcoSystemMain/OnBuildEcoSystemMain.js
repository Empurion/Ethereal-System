const Event = require('../../Event')
module.exports = class OnBuildEcoSystemMain extends Event {
    data = {

    };
    constructor() {
        var name = `OnBuildEcoSystemMain`;
        super(name);
    };
    async onCoreNew() {
        await super.onCoreNew();
        this.finish(true, `Finished`)
        return this;
    };
    async onNodeNew() {
        await super.onNodeNew();
        global.EcoSystemMain.queue();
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