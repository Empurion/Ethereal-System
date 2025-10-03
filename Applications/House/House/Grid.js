module.exports = class Grid {
    name = 'GRID'
    ready = false
    data = {
        atmosphere: {
            enabled: Boolean,
            state: String,
        },
        electrical: {
            enabled: Boolean,
            state: String,
        },
        gas: {
            enabled: Boolean,
            state: String,
        },
        network: {
            enabled: Boolean,
            state: String,
        },
    }
    config = {
    }
    constructor(object) {
        this.name = object.name
        this.state = object.state
        this.data = object.data
        this.config = object.config
    }
}