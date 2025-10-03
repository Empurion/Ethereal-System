module.exports = {
    name: "Button 01 - Living room - ShellyI4",
    state: {
        socket: null,
        status: `Offline`,
        pending: new Set(),
        multipress_timer: null,
        history: {
            'input:0': false,
            'input:1': false,
            'input:2': false,
            'input:3': false,
        }
    },
    data: {
        _id: "",
        id: "",
        location: "",
        name: "",
        type: "ShellyPM2",
        inputs: {
            'input:0': false,
            'input:1': false,
            'input:2': false,
            'input:3': false,
        }
    },
    config: {
        ip: "",
        update_interval: 5000,
        reconnect_interval: 5000,
        multipress_timer: 100
    }
}