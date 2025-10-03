module.exports = class House {

    name = String;
    state = {
        enabled: Boolean,
        mode: Boolean,
    }
    data = {
        _id: String,
        id: String,
        name: String,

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
