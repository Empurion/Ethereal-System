module.exports = class Device {
    name = 'GRID'
    ready = false
    data = {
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