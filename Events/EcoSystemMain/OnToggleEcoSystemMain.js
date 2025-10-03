const Event = require('../../Event')
module.exports = class OnToggleEcoSystemMain extends Event {
    data = {

    };
    constructor() {
        var name = `OnToggleEcoSystemMain`;
        super(name);
    };
    async onCoreNew() {
        await super.onCoreNew();
        var result = await global.system.communicate(`OnToggleEcoSystemMain`, this.data, global.system.state.nodes.get('EcoSystemMain'))
        this.data = result.data
        this.finish(true, `Finished`)
        return this;
    };
    async onNodeNew() {
        await super.onNodeNew();
        console.log(this.data)
        this.finish(true, `Finished`)
        return this;
    };
    async onCoreReceived() {
        await super.onCoreReceived();
        var result = await global.system.communicate(`OnToggleEcoSystemMain`, this.data, global.system.state.nodes.get('EcoSystemMain'))
        this.data = result.data
        this.finish(true, `Finished`)
        return this;
    };
    async onNodeReceived() {
        await super.onNodeReceived();
        global.system.log(3, `Toggling power socket for ${this.data.state} in ${this.data.target}`)
        switch (this.data.state) {
            case `all`: try {
                var success = await global.EcoSystemMain.toggleAll()
                this.finish(true, `Finished, toggled all`)
            } catch (err) {
                this.finish(false, `Finished`)
            }
                break;
            case `uvb`: try {
                var success = await global.EcoSystemMain.toggleUVB(this.data.target)
                if (success) {
                    this.finish(true, `Finished, toggled uvb for ${this.data.target}`)
                } else {
                    this.finish(false, `Failure`)
                }
            } catch (err) {
                this.finish(false, `Finished`)
            }
                break;
            case `heat`: try {
                var success = await global.EcoSystemMain.toggleHeat(this.data.target)
                if (success) {
                    this.finish(true, `Finished, toggled heat for ${this.data.target}`)
                } else {
                    this.finish(false, `Failure`)
                }
            } catch (err) {
                this.finish(false, `Finished`)
            }
                break;
            case `led`: try {
                var success = await global.EcoSystemMain.toggleLED(this.data.target)
                if (success) {
                    this.finish(true, `Finished, toggled LED for ${this.data.target}`)
                } else {
                    this.finish(false, `Failure`)
                }
            } catch (err) {
                this.finish(false, `Failure: ${err}`)
            }
                break;
        }
        return this;
    };
};