module.exports = class Slot {
    name = 'SLOT'
    data = {
        name: '',
        text: ``,
        icon: {
            viewbox: ``,
            xmins: ``,
            paths: []
        },
        img: '',
        type: 'icon',
        size: `small`,
        link: `page`,
        action: {
            type: ``,
            content: []
        },
        colors: {
            icon: `white`,
            text: `white`,
            textBorder: `white`,
            border: `white`
        },
        medium: {

        },
        large: {

        },
        all: {

        }
    }
    constructor(name, icon, content) {
        this.data.name = name
        this.data.text = name
        this.data.icon = icon
        this.data.action.content = content
    }
    smallDefault() {
        this.data.size = 'small'
        return this.data
    }
    mediumDefault() {
        this.data.size = 'medium'
        return this.data
    }
    largeDefault() {
        this.data.size = 'large'
        return this.data

    }
}