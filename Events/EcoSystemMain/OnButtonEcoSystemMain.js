const Event = require('../../Event')
module.exports = class OnButtonEcoSystemMain extends Event {
    data = {

    };
    constructor() {
        var name = `OnButtonEcoSystemMain`;
        super(name);
    };
    async onCoreNew() {
        await super.onCoreNew();
        this.finish(true, `Finished`)
        return this;
    };
    async onNodeNew() {
        await super.onNodeNew();
        switch (this.data.buttons[0]) {
            case 0: var buttonName = `right bottom`;
                break;
            case 1: var buttonName = `left bottom`;
                break;
            case 2: var buttonName = `left top`;
                break;
            case 3: var buttonName = `right top`;
                break;
        }
        global.system.log(3, `Button pressed on ${this.data.shelly} in ${buttonName}`)
        switch (this.data.shelly) {
            case `DEVI000000000000000000006`:
                if (this.data.buttons[0] === 0) {
                    global.EcoSystemMain.toggleHeat(`left`)
                }
                if (this.data.buttons[0] === 1) {
                    global.EcoSystemMain.toggleHeat(`right`)
                }
                if (this.data.buttons[0] === 2) {
                    global.EcoSystemMain.toggleAll()
                }
                if (this.data.buttons[0] === 3) {
                    global.EcoSystemMain.toggleHeat(`down`)
                }
                break;
            case `DEVI000000000000000000007`:
                if (this.data.buttons[0] === 0) {
                    global.EcoSystemMain.toggleLED(`down`)
                }
                if (this.data.buttons[0] === 1) {
                    global.EcoSystemMain.toggleLED(`up`)
                }
                if (this.data.buttons[0] === 2) {
                    global.EcoSystemMain.toggleUVB(`up`)
                }
                if (this.data.buttons[0] === 3) {
                    global.EcoSystemMain.toggleUVB(`down`)
                }
                break;
        }
        this.finish(true, `Finished`)
        return this;
    };
    async onCoreReceived() {
        await super.onCoreReceived();
        return this;
    };
    async onNodeReceived() {
        await super.onNodeReceived();
        return this;
    };
};