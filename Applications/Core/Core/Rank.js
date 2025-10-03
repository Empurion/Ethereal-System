module.exports = class Rank {
    state = {
    }
    data = {
        name: String,
        desciption: String,
        _id: String,
        id: String,
        tier: Number,
        prefix: String,
    }
    config = {
    }
    constructor(object) {
        this.state = object.state
        this.data = object.data
        this.config = object.config
    }
}
