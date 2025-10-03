// DATA FILE:
// Data files are where the variables of ethereal system classes are stored.
// ALL data is split in 3:
//
// STATE
//
// DATA
//
// CONFIG
//
module.exports = {
    name: String,
    state: {
        enabled: true,
        ready: false,
        running: false,
        status: `Offline`,
        loops: [],
    },
    data: {
        nodes: [],
        networks: [],
        applications: [],
        containers: [],
        users: require('./Users'),
        ranks: require('./Ranks')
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
