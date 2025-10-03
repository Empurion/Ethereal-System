module.exports = class Inventory {
    state = {
        type: String,
        slots: Array,
    }
    data = {
        wallet: {
            gold_coins: Number,
        },
        bank: {

        }
    }
    config = {
        size: Number,
    }
    constructor(object) {
        this.state = object.state
        this.data = object.data
        this.config = object.config
    }
}
