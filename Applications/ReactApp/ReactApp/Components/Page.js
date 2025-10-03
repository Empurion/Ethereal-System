
const Badge = require('./Badge')
const Form = require('./Form')
const Logo = require('./Logo')
const MenuBar = require('./MenuSlot')
const Popover = require('./Popover')
const Slot = require('./Slot')
const Theme = require('../Contexts/Theme')
const GeneralCard = require('../Cards/GeneralCard')
const BasicCard = require('../Cards/BasicCard')

module.exports = class Page {
    name = String
    data = {
        _id: String,
        id: String,
        title: String,
        description: String,
        field: String,
        view: String,
        type: String,
        login: Boolean,
        banner: String,
        icon: String,
        text: Array,
        more: Array,
        entities: Array
    }
    constructor(pageName) {
        this.data.name = pageName
    }
    async build() {

    }
    async generate(siteName, pageName) {
        if (siteName === `Web`) {
            switch (pageName) {
                case "Portfolio": await this.EmpurionPortfolioPage(); break;
                case "Explore": await this.EmpurionAppsPage(); break;
                case "System": await this.EmpurionSystemPage(); break;
                case "About": await this.EmpurionInfoPage(); break;
                case "Contact": await this.EmpurionContactPage(); break;
            }
        }
        if (siteName === `Admin`) {
            switch (pageName) {
                case "House": await this.EmpurionHousePage(); break;
                case "Config": await this.EmpurionAppsPage(); break;
                case "Assets": await this.EmpurionAssetsPage(); break;
                case "Applications": await this.EmpurionApplicationPage(); break;
                case "Edith": await this.EmpurionHousePage(); break;
                case "Dylan": await this.EmpurionUserPage(); break;
            }
        }
    }
    async generatePage(id) {
        var page = await global.Database.getById(id)
        this.data = page
        for (const tab in page.tabs) {
            await this.addData(`${page.tabs[tab].field}`,
                new GeneralCard().add(
                    `title`, `${page.tabs[tab].title}`
                ).add(
                    `description`, `${page.tabs[tab].description}`
                ).add(
                    `banner`, `${page.tabs[tab].banner}`
                ).add(
                    `avatar`, `${page.tabs[tab].avatar}`
                ).add(
                    `icon`, await global.Database.getById(`${page.tabs[tab].icon}`)
                ).add(
                    `text`, page.tabs[tab].text
                ).add(
                    `more`, page.tabs[tab].more
                ).getData(),
                []
            )
        }
    }
    async generatePublicPage(id) {
        var page = await global.Database.getById(id)
        this.data = page
        for (const tab in page.tabs) {
            await this.addData(`${page.tabs[tab].field}`,
                new GeneralCard().add(
                    `title`, `${page.tabs[tab].title}`
                ).add(
                    `description`, `${page.tabs[tab].description}`
                ).add(
                    `banner`, `${page.tabs[tab].banner}`
                ).add(
                    `avatar`, `${page.tabs[tab].avatar}`
                ).add(
                    `icon`, await global.Database.getById(`${page.tabs[tab].icon}`)
                ).add(
                    `text`, page.tabs[tab].text
                ).add(
                    `more`, page.tabs[tab].more
                ).getData(),
                []
            )
        }
        // Application Page
        if (id === `P-PAGE000000000000000000001`) {
            this.data.general[1] = [
                new BasicCard().add(`title`, `Chat`
                ).add(`description`, `Chat`
                ).add(`icon`, await global.Database.getById(`ICON000000000000000000024`)
                ).add(`text`, [
                    '',
                ]
                ).add(`link`,
                    `https://chat.empurion.net`,
                ).getData(),
                new BasicCard().add(`title`, `Admin`
                ).add(`description`, `Management`
                ).add(`icon`, await global.Database.getById(`ICON000000000000000000035`)
                ).add(`text`, [
                    '',
                ]
                ).add(`link`,
                    `https://admin.empurion.net`,
                ).getData(),
                new BasicCard().add(`title`, `Wiki`
                ).add(`description`, `Wiki`
                ).add(`icon`, await global.Database.getById(`ICON000000000000000000033`)
                ).add(`text`, [
                    '',
                ]
                ).add(`link`,
                    `https://wiki.empurion.net`,
                ).getData(),
                new BasicCard().add(`title`, `Authentik`
                ).add(`description`, `Authentikcation`
                ).add(`icon`, await global.Database.getById(`ICON000000000000000000008`)
                ).add(`text`, [
                    '',
                ]
                ).add(`link`,
                    `https://auth.empurion.net`,
                ).getData(),
            ]
            this.data.tools[1] = [
            ]
            this.data.ai[1] = [
                new BasicCard().add(`title`, `Empurion.net`
                ).add(`description`, `General house AI`
                ).add(`icon`, await global.Database.getById(`ICON000000000000000000001`)
                ).add(`text`, [
                    'General house AI.',
                ]
                ).add(`modal`,
                    {
                        description: 'General house AI',
                        message: ' ',
                        actions: [
                            {
                                "text": "Send",
                                "type": "primary",
                                "function": "confirmAction", // Optional: a string to identify the action
                                "payload": { "operation": "proceed" }, // Optional: data to pass with the action
                                "closeModal": true // Optional: close modal after click
                            }

                        ]
                    },
                ).getData(),
                new BasicCard().add(`title`, `Thorne Brightblade`
                ).add(`description`, `Bot tailored to a pixel discord theme.`
                ).add(`icon`, await global.Database.getById(`ICON000000000000000000035`)
                ).add(`text`, [
                    'Fanatasy Knight AI.',
                ]
                ).add(`modal`,
                    {
                        description: 'Fanatasy Knight AI.',
                        message: ' ',
                        actions: [
                            {
                                "text": "Send",
                                "type": "primary",
                                "function": "confirmAction", // Optional: a string to identify the action
                                "payload": { "operation": "proceed" }, // Optional: data to pass with the action
                                "closeModal": true // Optional: close modal after click
                            }

                        ]
                    },
                ).getData(),
            ]
        }
        // Portfolio Page
        if (id === `P-PAGE000000000000000000002`) {

        }
        // System Page
        if (id === `P-PAGE000000000000000000003`) {

        }
        // Information Page
        if (id === `P-PAGE000000000000000000004`) {

        }
        // Contact Page
        if (id === `P-PAGE000000000000000000005`) {

        }
    }
    async generateAdminPage(id) {
    }
    async addData(field, generalCard, list) {
        this.data[field] = [generalCard, list]
    }
    async generateEmpurionUI() {
        this.data.theme = new Theme().generateEmpurion()
        this.data.user_status = [
            new Badge(`status_authentication`, await global.Database.getById(`ICON000000000000000000001`), [`Menu`]).setStatus('online'),
            new Badge(`status_1`, await global.Database.getById(`ICON000000000000000000001`), [`Databases`, `Collections`]).setStatus('disabled'),
            new Badge(`status_2`, await global.Database.getById(`ICON000000000000000000001`), [`Databases`]).setStatus('disabled'),
            new Badge(`status_3`, await global.Database.getById(`ICON000000000000000000001`), [`Users`]).setStatus('disabled'),
            new Badge(`status_4`, await global.Database.getById(`ICON000000000000000000001`), [`Houses`]).setStatus('disabled'),
            new Badge(`status_5`, await global.Database.getById(`ICON000000000000000000001`), [`Devices`]).setStatus('disabled'),
            new Badge(`status_6`, await global.Database.getById(`ICON000000000000000000001`), [`Stats`]).setStatus('disabled'),
            new Badge(`status_house`, await global.Database.getById(`ICON000000000000000000005`), [`House`]).setStatus('disabled'),
            new Badge(`status_notification`, await global.Database.getById(`ICON000000000000000000013`), [`Notification`]).setStatus('disabled'),
            new Badge(`status_9`, await global.Database.getById(`ICON000000000000000000013`), [`Notification`]).setStatus('disabled')
        ]
        this.data.system_status = [
            new Badge(`status_core`, await global.Database.getById(`ICON000000000000000000001`), [`Devices`]).setStatus(`${true ? `online` : `offline`}`),
            new Badge(`status_database`, await global.Database.getById(`ICON000000000000000000004`), [`Menu`]).setStatus(`${true ? `online` : `offline`}`),
            new Badge(`status_unifi`, await global.Database.getById(`ICON000000000000000000007`), [`Databases`, `Collections`]).setStatus('disabled'),
            new Badge(`status_authentik`, await global.Database.getById(`ICON000000000000000000008`), [`Databases`, `Collections`]).setStatus('disabled'),
            new Badge(`status_proxy`, await global.Database.getById(`ICON000000000000000000009`), [`Users`]).setStatus('disabled'),
            new Badge(`status_discord`, await global.Database.getById(`ICON000000000000000000010`), [`Houses`]).setStatus('disabled'),
            new Badge(`status_12`, await global.Database.getById(`ICON000000000000000000001`), [`Stats`]).setStatus('disabled'),
            new Badge(`status_13`, await global.Database.getById(`ICON000000000000000000001`), [`Colors`]).setStatus('disabled'),
            new Badge(`status_14`, await global.Database.getById(`ICON000000000000000000001`), [`Settings`]).setStatus('disabled'),
            new Badge(`status_15`, await global.Database.getById(`ICON000000000000000000001`), [`Setting`]).setStatus('disabled')
        ]
        this.data.buttons = [
            new Slot('system', await global.Database.getById(`ICON000000000000000000001`), ['Menu']).smallDefault(),
            new Slot('database', await global.Database.getById(`ICON000000000000000000004`), ['Databases', 'Collections']).smallDefault(),
            new Slot('identity', await global.Database.getById(`ICON000000000000000000008`), ['Users']).smallDefault(),
            new Slot('proxy', await global.Database.getById(`ICON000000000000000000009`), ['Houses']).smallDefault(),
            new Slot('discord', await global.Database.getById(`ICON000000000000000000010`), ['Devices']).smallDefault(),
            new Slot('apple', await global.Database.getById(`ICON000000000000000000011`), ['Stats']).smallDefault(),
            new Slot('system1', await global.Database.getById(`ICON000000000000000000001`), ['Colors']).smallDefault(),
            new Slot('system2', await global.Database.getById(`ICON000000000000000000001`), ['Settings']).smallDefault(),
            new Slot('system3', await global.Database.getById(`ICON000000000000000000001`), ['Menu']).smallDefault(),
            new Slot('system4', await global.Database.getById(`ICON000000000000000000001`), ['Menu']).smallDefault()
        ]

    }
    async homepageEmpernet() {
        this.data.theme = new Theme().generateEmpernet()
        this.data.user_status = [
            new Badge().setStatus('disabled'),
            new Badge().setStatus('disabled'),
            new Badge().setStatus('disabled'),
            new Badge().setStatus('disabled'),
            new Badge().setStatus('disabled'),
            new Badge().setStatus('disabled'),
            new Badge().setStatus('disabled'),
            new Badge().setStatus('disabled'),
            new Badge().setStatus('disabled'),
            new Badge().setStatus('disabled')
        ]
        this.data.system_status = [
            new Badge().setStatus(`${true ? `online` : `offline`}`),
            new Badge().setStatus(`${true ? `online` : `offline`}`),
            new Badge().setStatus('disabled'),
            new Badge().setStatus('disabled'),
            new Badge().setStatus('disabled'),
            new Badge().setStatus('disabled'),
            new Badge().setStatus('disabled'),
            new Badge().setStatus('disabled'),
            new Badge().setStatus('disabled'),
            new Badge().setStatus('disabled')
        ]
        this.data.buttons = [
            new Slot(),
            new Slot(),
            new Slot(),
            new Slot(),
            new Slot(),
            new Slot(),
            new Slot(),
            new Slot(),
            new Slot(),
            new Slot()
        ]
    }
    async homepageEtherealNetwork() {
        this.data.theme = new Theme().generateEtherealNetwork()
        this.data.user_status = [
            new Badge().setStatus('disabled'),
            new Badge().setStatus('disabled'),
            new Badge().setStatus('disabled'),
            new Badge().setStatus('disabled'),
            new Badge().setStatus('disabled'),
            new Badge().setStatus('disabled'),
            new Badge().setStatus('disabled'),
            new Badge().setStatus('disabled'),
            new Badge().setStatus('disabled'),
            new Badge().setStatus('disabled')
        ]
        this.data.system_status = [
            new Badge().setStatus('disabled'),
            new Badge().setStatus('disabled'),
            new Badge().setStatus('disabled'),
            new Badge().setStatus('disabled'),
            new Badge().setStatus('disabled'),
            new Badge().setStatus('disabled'),
            new Badge().setStatus('disabled'),
            new Badge().setStatus('disabled'),
            new Badge().setStatus('disabled'),
            new Badge().setStatus('disabled')
        ]
        this.data.buttons = [
            new Slot(),
            new Slot(),
            new Slot(),
            new Slot(),
            new Slot(),
            new Slot(),
            new Slot(),
            new Slot(),
            new Slot(),
            new Slot()
        ]
    }
    async generateEmpurionAdmin() {
        this.data.buttons = [
            new Slot('House', await global.Database.getById(`ICON000000000000000000005`), ['Users']).smallDefault(),
            new Slot('System', await global.Database.getById(`ICON000000000000000000051`), ['Houses']).smallDefault(),
            new Slot('Assets', await global.Database.getById(`ICON000000000000000000054`), ['Databases']).smallDefault(),
            new Slot('Applications', await global.Database.getById(`ICON000000000000000000026`), ['Devices']).smallDefault(),
            new Slot('Edith', await global.Database.getById(`ICON000000000000000000025`), ['Stats']).smallDefault(),
            new Slot('Dylan', await global.Database.getById(`ICON000000000000000000001`), ['Menu']).smallDefault(),
        ]
    }
    async generateEmpurionPublic() {
        this.data.theme = new Theme().generateEmpurion()
        this.data.buttons = [
            new Slot('Profile', await global.Database.getById(`ICON000000000000000000025`), ['Users']).smallDefault(),
            new Slot('System', await global.Database.getById(`ICON000000000000000000061`), ['Houses']).smallDefault(),
            new Slot('Contact', await global.Database.getById(`ICON000000000000000000024`), ['Databases']).smallDefault(),
            new Slot('About', await global.Database.getById(`ICON000000000000000000021`), ['Devices']).smallDefault(),
            new Slot('Portfolio', await global.Database.getById(`ICON000000000000000000023`), ['Stats']).smallDefault(),
            new Slot('Explore', await global.Database.getById(`ICON000000000000000000003`), ['Menu']).smallDefault(),
        ]
    }
    async EmpurionPortfolioPage() {
        var page = await global.Database.getById(`P-PAGE000000000000000000002`)
        this.data = page
        for (const tab in page.tabs) {
            await this.addData(`${page.tabs[tab].field}`,
                new GeneralCard().add(
                    `title`, `${page.tabs[tab].title}`
                ).add(
                    `description`, `${page.tabs[tab].description}`
                ).add(
                    `banner`, `${page.tabs[tab].banner}`
                ).add(
                    `avatar`, `${page.tabs[tab].avatar}`
                ).add(
                    `icon`, await global.Database.getById(`${page.tabs[tab].icon}`)
                ).add(
                    `text`, page.tabs[tab].text
                ).add(
                    `more`, page.tabs[tab].more
                ).getData(),
                []
            )
        }

    }
    async EmpurionAppsPage() {
        var page = await global.Database.getById(`P-PAGE000000000000000000001`)
        this.data = page
        for (const tab in page.tabs) {
            await this.addData(`${page.tabs[tab].field}`,
                new GeneralCard().add(
                    `title`, `${page.tabs[tab].title}`
                ).add(
                    `description`, `${page.tabs[tab].description}`
                ).add(
                    `banner`, `${page.tabs[tab].banner}`
                ).add(
                    `avatar`, `${page.tabs[tab].avatar}`
                ).add(
                    `icon`, await global.Database.getById(`${page.tabs[tab].icon}`)
                ).add(
                    `text`, page.tabs[tab].text
                ).add(
                    `more`, page.tabs[tab].more
                ).getData(),
                []
            )
        }

    }
    async EmpurionSystemPage() {
        var page = await global.Database.getById(`P-PAGE000000000000000000003`)
        console.log(page)
        this.data = page
        for (const tab in page.tabs) {
            await this.addData(`${page.tabs[tab].field}`,
                new GeneralCard().add(
                    `title`, `${page.tabs[tab].title}`
                ).add(
                    `description`, `${page.tabs[tab].description}`
                ).add(
                    `banner`, `${page.tabs[tab].banner}`
                ).add(
                    `avatar`, `${page.tabs[tab].avatar}`
                ).add(
                    `icon`, await global.Database.getById(`${page.tabs[tab].icon}`)
                ).add(
                    `text`, page.tabs[tab].text
                ).add(
                    `more`, page.tabs[tab].more
                ).getData(),
                []
            )
        }

        console.log(page)
        console.log(this)
    }
    async EmpurionInfoPage() {
        var page = await global.Database.getById(`P-PAGE000000000000000000004`)
        this.data = page
        console.log(page)
        for (const tab in page.tabs) {
            await this.addData(`${page.tabs[tab].field}`,
                new GeneralCard().add(
                    `title`, `${page.tabs[tab].title}`
                ).add(
                    `description`, `${page.tabs[tab].description}`
                ).add(
                    `banner`, `${page.tabs[tab].banner}`
                ).add(
                    `avatar`, `${page.tabs[tab].avatar}`
                ).add(
                    `icon`, await global.Database.getById(`${page.tabs[tab].icon}`)
                ).add(
                    `text`, page.tabs[tab].text
                ).add(
                    `more`, page.tabs[tab].more
                ).getData(),
                []
            )
        }
        this.data.info[1] = [
            {
                title: 'Applications',
                description: 'The system loads applications on the fly.',
                text: [`I've created this system to tackle a common problem I had:`, `Too many notifications and too many applications.`, `I would get lost between managing the various messaging, government, banking, music and video apps.`],
                actions: [
                    {
                        name: 'Wiki',
                        icon: await global.Database.getById(`ICON000000000000000000033`),
                        type: 'link',
                        url: 'https://wiki.empurion.net'
                    }
                ],
                icon: await global.Database.getById(`ICON000000000000000000003`),
            },
            {
                title: 'Events',
                description: 'The system loads applications on the fly.',
                text: [`I've created this system to tackle a common problem I had:`, `Too many notifications and too many applications.`, `I would get lost between managing the various messaging, government, banking, music and video apps.`],
                actions: [
                    {
                        name: 'Wiki',
                        icon: await global.Database.getById(`ICON000000000000000000033`),
                        type: 'link',
                        url: 'https://wiki.empurion.net'
                    }
                ],
                icon: await global.Database.getById(`ICON000000000000000000003`),
            },
            {
                title: 'Authentication',
                description: 'Single point of authentication/authorization with Authentik',
                text: [`I've created this system to tackle a common problem I had:`, `Too many notifications and too many applications.`, `I would get lost between managing the various messaging, government, banking, music and video apps.`],
                actions: [
                    {
                        name: 'Wiki',
                        icon: await global.Database.getById(`ICON000000000000000000033`),
                        type: 'link',
                        url: 'https://wiki.empurion.net'
                    }
                ],
                icon: await global.Database.getById(`ICON000000000000000000008`),
            },
            {
                title: 'Logging',
                description: 'Complete logging for all applications.',
                text: [`I've created this system to tackle a common problem I had:`, `Too many notifications and too many applications.`, `I would get lost between managing the various messaging, government, banking, music and video apps.`],
                actions: [
                    {
                        name: 'Wiki',
                        icon: await global.Database.getById(`ICON000000000000000000033`),
                        type: 'link',
                        url: 'https://wiki.empurion.net'
                    }
                ],
                icon: await global.Database.getById(`ICON000000000000000000003`),
            },
            {
                title: 'Metrics',
                description: 'Advanced system metrics and dashboards with Prometheus',
                text: [`I've created this system to tackle a common problem I had:`, `Too many notifications and too many applications.`, `I would get lost between managing the various messaging, government, banking, music and video apps.`],
                actions: [
                    {
                        name: 'Wiki',
                        icon: await global.Database.getById(`ICON000000000000000000061`),
                        type: 'link',
                        url: 'https://wiki.empurion.net'
                    }
                ],
                icon: await global.Database.getById(`ICON000000000000000000003`),
            },
            {
                title: 'VPN',
                description: 'Equipped with a WireGuard VPN setup.',
                text: [`I've created this system to tackle a common problem I had:`, `Too many notifications and too many applications.`, `I would get lost between managing the various messaging, government, banking, music and video apps.`],
                actions: [
                    {
                        name: 'Wiki',
                        icon: await global.Database.getById(`ICON000000000000000000033`),
                        type: 'link',
                        url: 'https://wiki.empurion.net'
                    }
                ],
                icon: await global.Database.getById(`ICON000000000000000000003`),
            },
            {
                title: 'Proxy',
                description: 'Fully scalable proxy with Traefik.',
                text: [`I've created this system to tackle a common problem I had:`, `Too many notifications and too many applications.`, `I would get lost between managing the various messaging, government, banking, music and video apps.`],
                actions: [
                    {
                        name: 'Wiki',
                        icon: await global.Database.getById(`ICON000000000000000000033`),
                        type: 'link',
                        url: 'https://wiki.empurion.net'
                    }
                ],
                icon: await global.Database.getById(`ICON000000000000000000009`),
            },
            {
                title: 'Database',
                description: 'Fully dynamical storage using MongoDB.',
                text: [`I've created this system to tackle a common problem I had:`, `Too many notifications and too many applications.`, `I would get lost between managing the various messaging, government, banking, music and video apps.`],
                actions: [
                    {
                        name: 'Wiki',
                        icon: await global.Database.getById(`ICON000000000000000000033`),
                        type: 'link',
                        url: 'https://wiki.empurion.net'
                    }
                ],
                icon: await global.Database.getById(`ICON000000000000000000004`),
            }
        ]

        this.data.system[1] = [
            {
                title: 'Dynamic',
                description: '',
                text: [
                    `Fast Growth`,
                    `Easy reusability`,
                    `Multi-purpose.`
                ],
                actions: [
                    {
                        name: 'Wiki',
                        icon: await global.Database.getById(`ICON000000000000000000033`),
                        type: 'link',
                        url: 'https://wiki.empurion.net'
                    }
                ],
                icon: await global.Database.getById(`ICON000000000000000000003`),
            },
            {
                title: 'Deployment',
                description: '',
                text: [
                    `Class objects.`,
                    `Dynamic.`,
                    `Multi-purpose.`
                ],
                actions: [
                    {
                        name: 'Wiki',
                        icon: await global.Database.getById(`ICON000000000000000000033`),
                        type: 'link',
                        url: 'https://wiki.empurion.net'
                    }
                ],
                icon: await global.Database.getById(`ICON000000000000000000003`),
            },
            {
                title: 'Authentication',
                description: '',
                text: [
                    `Class objects.`,
                    `Dynamic.`,
                    `Multi-purpose.`
                ],
                actions: [
                    {
                        name: 'Wiki',
                        icon: await global.Database.getById(`ICON000000000000000000033`),
                        type: 'link',
                        url: 'https://wiki.empurion.net'
                    }
                ],
                icon: await global.Database.getById(`ICON000000000000000000008`),
            },
            {
                title: 'Logging',
                description: 'Complete logging for all applications.',
                text: [`I've created this system to tackle a common problem I had:`, `Too many notifications and too many applications.`, `I would get lost between managing the various messaging, government, banking, music and video apps.`],
                actions: [
                    {
                        name: 'Wiki',
                        icon: await global.Database.getById(`ICON000000000000000000033`),
                        type: 'link',
                        url: 'https://wiki.empurion.net'
                    }
                ],
                icon: await global.Database.getById(`ICON000000000000000000003`),
            },
            {
                title: 'Metrics',
                description: 'Advanced system metrics and dashboards with Prometheus',
                text: [
                    `Class objects.`,
                    `Dynamic.`,
                    `Multi-purpose.`
                ],
                actions: [
                    {
                        name: 'Wiki',
                        icon: await global.Database.getById(`ICON000000000000000000033`),
                        type: 'link',
                        url: 'https://wiki.empurion.net'
                    }
                ],
                icon: await global.Database.getById(`ICON000000000000000000003`),
            },
            {
                title: 'VPN',
                description: 'Equipped with a WireGuard VPN setup.',
                text: [`I've created this system to tackle a common problem I had:`, `Too many notifications and too many applications.`, `I would get lost between managing the various messaging, government, banking, music and video apps.`],
                actions: [
                    {
                        name: 'Wiki',
                        icon: await global.Database.getById(`ICON000000000000000000033`),
                        type: 'link',
                        url: 'https://wiki.empurion.net'
                    }
                ],
                icon: await global.Database.getById(`ICON000000000000000000003`),
            },
            {
                title: 'Proxy',
                description: 'Fully scalable proxy with Traefik.',
                text: [
                    `Class objects.`,
                    `Dynamic.`,
                    `Multi-purpose.`
                ],
                actions: [
                    {
                        name: 'Wiki',
                        icon: await global.Database.getById(`ICON000000000000000000033`),
                        type: 'link',
                        url: 'https://wiki.empurion.net'
                    }
                ],
                icon: await global.Database.getById(`ICON000000000000000000009`),
            },
            {
                title: 'Database',
                description: 'Fully dynamical storage using MongoDB.',
                text: [`I've created this system to tackle a common problem I had:`, `Too many notifications and too many applications.`, `I would get lost between managing the various messaging, government, banking, music and video apps.`],
                actions: [
                    {
                        name: 'Wiki',
                        icon: await global.Database.getById(`ICON000000000000000000033`),
                        type: 'link',
                        url: 'https://wiki.empurion.net'
                    }
                ],
                icon: await global.Database.getById(`ICON000000000000000000004`),
            }
        ]

        this.data.developer[1] = [
            {
                title: 'Self-Developed',
                description: '1 system for everything.',
                text: [`I've created this system to tackle a common problem I had:`, `Too many notifications and too many applications.`, `I would get lost between managing the various messaging, government, banking, music and video apps.`],
                actions: [
                    {
                        name: 'Wiki',
                        icon: await global.Database.getById(`ICON000000000000000000033`),
                        type: 'link',
                        url: 'https://wiki.empurion.net'
                    }
                ],
                icon: await global.Database.getById(`ICON000000000000000000003`),
            }

        ]
        console.log(page)
        console.log(this)
    }
    async EmpurionUserPage() {
        var page = await global.Database.getById(`A-PAGE000000000000000000003`)
        this.data = page
        for (const tab in page.tabs) {
            await this.addData(`${page.tabs[tab].field}`,
                new GeneralCard().add(
                    `title`, `${page.tabs[tab].title}`
                ).add(
                    `description`, `${page.tabs[tab].description}`
                ).add(
                    `banner`, `${page.tabs[tab].banner}`
                ).add(
                    `avatar`, `${page.tabs[tab].avatar}`
                ).add(
                    `icon`, await global.Database.getById(`${page.tabs[tab].icon}`)
                ).add(
                    `text`, page.tabs[tab].text
                ).add(
                    `more`, page.tabs[tab].more
                ).getData(),
                []
            )
        }
        this.data.users[1] = [
            new BasicCard().add(`title`, `Overview`
            ).add(`description`, `Overview`
            ).add(`icon`, await global.Database.getById(`ICON000000000000000000039`)
            ).add(`text`, [
                'Overview',
            ]
            ).getData()
        ]
        this.data.dylan[1] = [
            new BasicCard().add(`title`, `Dylan`
            ).add(`description`, ``
            ).add(`icon`, await global.Database.getById(`ICON000000000000000000039`)
            ).add(`text`, [
                'Overview',
            ]
            ).getData(),
            new BasicCard().add(`title`, `Create`
            ).add(`description`, ``
            ).add(`icon`, await global.Database.getById(`ICON000000000000000000052`)
            ).add(`text`, [
                'Create',
            ]
            ).add(`JSONBuilder`,
                {
                    _id: `PROJ000000000000000000052`,
                    title: ``,
                    description: 'Create object',
                    details: {
                        name: 'test',
                        field: 'yes'
                    }
                },
            ).getData(),

        ]
        this.data.edith[1] = [
            new BasicCard().add(`title`, `Edith`
            ).add(`description`, ``
            ).add(`icon`, await global.Database.getById(`ICON000000000000000000039`)
            ).add(`text`, [
                'Overview',
            ]
            ).getData()
        ]
    }
    async EmpurionApplicationPage() {
        var page = await global.Database.getById(`A-PAGE000000000000000000004`)
        this.data = page
        for (const tab in page.tabs) {
            await this.addData(`${page.tabs[tab].field}`,
                new GeneralCard().add(
                    `title`, `${page.tabs[tab].title}`
                ).add(
                    `description`, `${page.tabs[tab].description}`
                ).add(
                    `banner`, `${page.tabs[tab].banner}`
                ).add(
                    `avatar`, `${page.tabs[tab].avatar}`
                ).add(
                    `icon`, await global.Database.getById(`${page.tabs[tab].icon}`)
                ).add(
                    `text`, page.tabs[tab].text
                ).add(
                    `more`, page.tabs[tab].more
                ).getData(),
                []
            )
        }
        this.data.applications[1] = [
            new BasicCard().add(`title`, `Chat`
            ).add(`description`, `Chat`
            ).add(`icon`, await global.Database.getById(`ICON000000000000000000024`)
            ).add(`text`, [
                '',
            ]
            ).add(`link`,
                `https://chat.empurion.net`,
            ).getData(),
            new BasicCard().add(`title`, `Admin`
            ).add(`description`, `Management`
            ).add(`icon`, await global.Database.getById(`ICON000000000000000000035`)
            ).add(`text`, [
                '',
            ]
            ).add(`link`,
                `https://admin.empurion.net`,
            ).getData(),
            new BasicCard().add(`title`, `Wiki`
            ).add(`description`, `Wiki`
            ).add(`icon`, await global.Database.getById(`ICON000000000000000000033`)
            ).add(`text`, [
                '',
            ]
            ).add(`link`,
                `https://wiki.empurion.net`,
            ).getData(),
            new BasicCard().add(`title`, `Authentik`
            ).add(`description`, `Authentikcation`
            ).add(`icon`, await global.Database.getById(`ICON000000000000000000008`)
            ).add(`text`, [
                '',
            ]
            ).add(`link`,
                `https://auth.empurion.net`,
            ).getData(),
        ]
    }
    async EmpurionHousePage() {
        var page = await global.Database.getById(`A-PAGE000000000000000000001`)
        this.data = page
        for (const tab in page.tabs) {
            await this.addData(`${page.tabs[tab].field}`,
                new GeneralCard().add(
                    `title`, `${page.tabs[tab].title}`
                ).add(
                    `description`, `${page.tabs[tab].description}`
                ).add(
                    `banner`, `${page.tabs[tab].banner}`
                ).add(
                    `avatar`, `${page.tabs[tab].avatar}`
                ).add(
                    `icon`, await global.Database.getById(`${page.tabs[tab].icon}`)
                ).add(
                    `text`, page.tabs[tab].text
                ).add(
                    `more`, page.tabs[tab].more
                ).getData(),
                []
            )
        }

    }
    async EmpurionAssetsPage() {
        var page = await global.Database.getById(`A-PAGE000000000000000000002`)
        this.data = page
        for (const tab in page.tabs) {
            await this.addData(`${page.tabs[tab].field}`,
                new GeneralCard().add(
                    `title`, `${page.tabs[tab].title}`
                ).add(
                    `description`, `${page.tabs[tab].description}`
                ).add(
                    `banner`, `${page.tabs[tab].banner}`
                ).add(
                    `avatar`, `${page.tabs[tab].avatar}`
                ).add(
                    `icon`, await global.Database.getById(`${page.tabs[tab].icon}`)
                ).add(
                    `text`, page.tabs[tab].text
                ).add(
                    `more`, page.tabs[tab].more
                ).getData(),
                []
            )
        }
        this.data.assets[1] = [
            new BasicCard().add(`title`, `Create`
            ).add(`description`, ``
            ).add(`icon`, await global.Database.getById(`ICON000000000000000000084`)
            ).add(`text`, [
                'Create',
            ]
            ).add(
                `action_code`, `Insert-Object`
            ).add(`JSONBuilder`,
                {
                    _id: `${await global.Database.generateNewId(`ICON`)}`,
                    id: `${await global.Database.generateNewId(`ICON`)}`,
                    name: ``,
                    viewbox: '',
                    xmins: 'http://www.w3.org/2000/svg',
                    paths: ["", ""]
                },
            ).getData(),
            new BasicCard().add(`title`, `Create`
            ).add(`description`, ``
            ).add(`icon`, await global.Database.getById(`ICON000000000000000000084`)
            ).add(`text`, [
                'Create',
            ]
            ).add(
                `action_code`, `Insert-Object`
            ).add(`JSONBuilder`,
                {
                    _id: `${await global.Database.generateNewId(`ROOM`)}`,
                    id: `${await global.Database.generateNewId(`ROOM`)}`,
                    name: ``,
                    viewbox: '',
                    xmins: 'http://www.w3.org/2000/svg',
                    paths: ["", ""]
                },
            ).getData(),
        ]
        var skills = await global.Database.getAllById(`SKIL000000000000000000001`)
        for (let skill in skills) {
            skills[skill].icon = await global.Database.getById(skills[skill].icon)
        }
        this.data.skills[1] = skills
        var icons = await global.Database.getAllById(`ICON000000000000000000001`)
        for (let icon in icons) {
            var entry = {
                title: `${icons[icon].name}`,
                description: `${icons[icon].name}`,
                icon: icons[icon],
                text: [
                    `${icons[icon].id}`
                ],
            }
            this.data.icons[1].push(entry)
        }
    }
    async EmpurionContactPage() {
        var page = await global.Database.getById(`P-PAGE000000000000000000005`)
        this.data = page
        for (const tab in page.tabs) {
            await this.addData(`${page.tabs[tab].field}`,
                new GeneralCard().add(
                    `title`, `${page.tabs[tab].title}`
                ).add(
                    `description`, `${page.tabs[tab].description}`
                ).add(
                    `banner`, `${page.tabs[tab].banner}`
                ).add(
                    `avatar`, `${page.tabs[tab].avatar}`
                ).add(
                    `icon`, await global.Database.getById(`${page.tabs[tab].icon}`)
                ).add(
                    `text`, page.tabs[tab].text
                ).add(
                    `more`, page.tabs[tab].more
                ).getData(),
                []
            )
        }
    }
}


