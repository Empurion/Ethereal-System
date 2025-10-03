module.exports = {
    name: "ShellyPM2",
    state: {
        socket: null,
        status: `Offline`,
        circuits: [
            {
                enabled: false,
                wh: 0,
                kwh: 0,
                total: 0,
                voltage: 0,
                current: 0,
            },
            {
                enabled: false,
                wh: 0,
                kwh: 0,
                total: 0,
                voltage: 0,
                current: 0,
            }
        ]
    },
    data: {
        _id: "",
        id: "",
        location: "",
        name: "ShellyPM2",
        type: "ShellyPM2",
        circuits: [
            {
                enabled: false,
                wh: 0,
                kwh: 0,
                total: 0,
                voltage: 0,
                current: 0,
            },
            {
                enabled: false,
                wh: 0,
                kwh: 0,
                total: 0,
                voltage: 0,
                current: 0,
            }
        ]
    },
    config: {
        ip: "",
        update_interval: 5000,
        reconnect_interval: 5000
    }
}