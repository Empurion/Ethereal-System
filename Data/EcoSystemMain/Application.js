module.exports = {
    name: String,
    state: {
        enabled: true,
        ready: false,
        running: false,
        status: `Offline`,
        loops: [],
        mode: `Default`,
        power: {
            Heat: true,
            UVB: true,
        },
        atmosphere: {
            temperature: 25,
            humidity: 70
        }
    },
    data: {
    },
    config: {
        version: `1.0.0`,
        loops: [
            {
                name: `short`,
                enabled: false,
                interval: 10,
            },
            {
                name: `medium`,
                enabled: false,
                interval: 10000,
            },
            {
                name: `long`,
                enabled: false,
                interval: 10000,
            },
        ]
    }
};
