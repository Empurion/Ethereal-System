module.exports = class User {
    state = {
        name: String,
        location: String,
        rank: String,
    }
    data = {
        _id: String,
        id: String,
        username: String,
        ranks: Array,
        inventory: Object,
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
