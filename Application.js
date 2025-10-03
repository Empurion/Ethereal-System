module.exports = class Application {
    name = String
    state = {
        enabled: Boolean,
        ready: Boolean,
        running: Boolean,
        status: String,
        loops: Array,
    }
    data = {

    }
    config = {

    }
    ranks = [`𝘐`, '𝘐𝘐', '𝘐𝘐𝘐', '𝘐𝘝', '𝘝', '𝘝𝘐', '𝘝𝘐𝘐', '𝘝𝘐𝘐𝘐', '𝘐𝘟', '𝘟']

    constructor(name, enabled) {
        this.name = name
        this.state.enabled = enabled
        global.system.log(1, `${this.name} : Constructing application class..`)
        if (enabled) { this.enable() }
    }
    async build() {
        while (!global.Core) {
            global.system.log(1, `${this.name} : Awaiting core object..`)
            await global.system.sleep(1000);
        }
        this.state = { ...this.state, name: `${this.name}`, status: `Awaiting` }
        while (this.state.status === `Awaiting`) {
            global.system.log(1, `${this.name} : Status: ${this.state.status}...`);
            await global.system.sleep(1000);
        }
        this.state.ready = true
    }
    async run() {
        while (!this.state.ready) {
            global.system.log(1, `${this.name} : Awaiting ready..`)
            await global.system.sleep(1000);
        }
        this.state.loops = [{}, {}, {}]
        this.loop1()
        this.loop2()
        this.loop3()
    }
    async loop1() {
        if (this.config.loops[0]) {
            this.state.loops[0] = setInterval(async () => {
                if (this.state.enabled && this.config.loops[0].enabled) {
                    if (this.state.status === `Running`) {

                    }
                }
            }, this.config.loops[0].interval);
        }
    }
    async loop2() {
        if (this.config.loops[1]) {
            this.state.loops[1] = setInterval(async () => {
                if (this.state.enabled && this.config.loops[1].enabled) {
                    if (this.state.status === `Running`) {

                    }
                }
            }, this.config.loops[1].interval);

        }
    }
    async loop3() {
        if (this.config.loops[2]) {
            this.state.loops[2] = setInterval(async () => {
                if (this.state.enabled && this.config.loops[1].enabled) {
                    if (this.state.status === `Running`) {

                    }
                }
            }, this.config.loops[2].interval);

        }
    }
    async startLoop() {

    }
    async stopLoop() {

    }
    enable() {
        global.system.log(0, `${this.name} : Enabled application..`)
        this.state.enabled = true
    }
    loadDefaults() {
        global.system.log(0, `${this.name} : Loading defaults..`)
        const DEFAULT_OBJECTS = require('./Data/Application')

        global.system.log(0, `${this.name} : Found state, enabled: ${this.state.enabled}`)
        this.state = DEFAULT_OBJECTS.state

        global.system.log(0, `${this.name} : Found config`)
        this.config = DEFAULT_OBJECTS.config
    }
    loadData() {
        global.system.log(0, `${this.name} : Loading current data..`)
        const DATA_OBJECTS = require(`./Data/${this.name}/Application`)

        if (DATA_OBJECTS) {
            global.system.log(0, `${this.name} : Found state, enabled: ${this.state.enabled}`)
            this.state = DATA_OBJECTS.state

            global.system.log(0, `${this.name} : Found data`)
            this.data = DATA_OBJECTS.data

            global.system.log(0, `${this.name} : Found config`)
            this.config = DATA_OBJECTS.config
        } else {

            global.system.log(4, `${this.name} : Unable to find current data!`)
        }

    }
    queue() {
        this.state.status = 'Queued';
    }
    start() {
        this.state.running = true
    }
    validate(state, data, config) {
        this.validateAgainstSchema(this.buildSchemaFromTemplate(state), this.state)
        this.validateAgainstSchema(this.buildSchemaFromTemplate(data), this.data)
        this.validateAgainstSchema(this.buildSchemaFromTemplate(config), this.config)
    }
    buildSchemaFromTemplate(template) {
        const schema = {};
        for (const key in template) {
            const value = template[key];

            if (value === Boolean || value === String || value === Number || value === Array || value === Object) {
                // Primitive type marker
                schema[key] = value;
            } else if (typeof value === "object" && value !== null && !Array.isArray(value)) {
                // Nested object → recurse
                schema[key] = this.buildSchemaFromTemplate(value);
            } else {
                // Fallback → capture actual constructor
                schema[key] = value?.constructor || Object;
            }
        }
        return schema;
    }
    validateAgainstSchema(schema, obj, path = "") {
        for (const key in schema) {
            const expected = schema[key];
            const actual = obj[key];
            const currentPath = path ? `${path}.${key}` : key;

            if (actual === undefined) {
                throw new Error(`Validation failed: Missing key "${currentPath}"`);
            }

            if (typeof expected === "function") {
                // Handle primitive markers
                if (expected === Boolean && typeof actual !== "boolean") {
                    throw new Error(`"${currentPath}" should be Boolean`);
                }
                if (expected === String && typeof actual !== "string") {
                    throw new Error(`"${currentPath}" should be String`);
                }
                if (expected === Number && typeof actual !== "number") {
                    throw new Error(`"${currentPath}" should be Number`);
                }
                if (expected === Array && !Array.isArray(actual)) {
                    throw new Error(`"${currentPath}" should be Array`);
                }
                if (expected === Object && (typeof actual !== "object" || actual === null || Array.isArray(actual))) {
                    throw new Error(`"${currentPath}" should be Object`);
                }
            } else if (typeof expected === "object") {
                // Nested schema
                this.validateAgainstSchema(expected, actual, currentPath);
            }
        }
    }
}