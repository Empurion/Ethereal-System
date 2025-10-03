import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { UserManager } from 'oidc-client-ts'; // Import UserManager here
import io from 'socket.io-client';


// CONFIGURATION
const ConfigurationContext = createContext();
export const useConfig = () => useContext(ConfigurationContext);

// SYSTEM
const SystemContext = createContext();
export const useSystem = () => useContext(SystemContext);

// USER
const UserContext = createContext();
export const useUser = () => useContext(UserContext);

// PAGE
const PageContext = createContext();
export const usePage = () => useContext(PageContext);

// THEME
const ThemeContext = createContext();
export const useTheme = () => useContext(ThemeContext);

export const session = {
    state: {
        type: `ReactApp`,
        loading: false,
        authenticated: false,
        sync: {
            finished: false,
            session: false,
            user: false,
            page: false,
            widgets: false,
            window: false,
        },
        socket: null,
    },
    data: {
        user: {

        },
        page: {

        },
        widgets: [
            {

            },
            {

            }
        ]
    },
    config: {
        id: ``,
        name: ``,
        type: ``,
        version: ``,
        page_type: ``,
        log_level: 0,
        core: {
            url: ``,
            port: 443,
        },
        logo: {

        },
        theme: {
            primary_color: ``,
            secondary_color: ``,
            background_color: ``,
        }
    }
}

export const defaultSystem = {
    name: 'Empurion.net',
    version: 'v1.0.0.0',
    status: 'idle',
    view_mode: 'badge',
    menu_buttons: false,
    login_required: false,
    filters: {},
    page_history: new Map(),
    page_history_index: 0,
    isLoading: false,
    isLoadingConfig: true,
    isLoadingCallback: false,
    entity_button: 'statistics',
    current_page: 'homepage',
    socketLoaded: false,
    modal: {},
    states: {

    }
};

export const defaultConfiguration = {
    name: import.meta.env.VITE_NAME,
    code: import.meta.env.VITE_CODE,
    log_level: import.meta.env.VITE_SOCKET_PORT,
    core: {
        url: import.meta.env.VITE_SOCKET_URL,
        port: import.meta.env.VITE_SOCKET_PORT,
    },
    id: `WEB000000001`,
    user: {},
    apiEndpoint: 'http://10.13.37.251',
};

export const defaultTheme = {
    name: 'Default',
    primaryColor: '#DCDCDCFF',
    secondaryColor: '#8B8B8BFF',
    backgroundColor: '#1d1d1d',
    logo: {
        core: {
            inner: '#C0C0C0',
            center: '#A0A0A0',
            middle: '#808080',
            outer: 'transparent',
        },
        wing: {
            inner: '#B5B5B5FF',
            middle1: '#949494FF',
            middle2: '#707070',
            outer: '#505050'
        },
        section: {
            inner: "#505050",
            middle1: "#707070",
            middle2: "#707070",
            outer: "#A0A0A0",
        },
        background: {
            inner: "transparent",
            middle: "transparent",
            outer: "#303030",
            background: "#303030",
        },
        hover: {
            main: "#FFFFFF"
        }
    },
    style: {
        '--primary-color': '#4c657a',
        '--secondary-color': '#555',
        '--background-color': '#1d1d1d66',
        '--text-color': '',
        '--logo-color-1': '#65b9ff',
        '--logo-color-2': '',
        '--logo-color-3': '#4c657a',
    },
};

export const defaultUser = {
    username: 'guest',
    isAuthenticated: false,
    roles: ['guest']
};


export const defaultPage = {
    open: false,
    current: 'Home'
};
function formatTitle(name) {
    if (typeof name !== 'string') {
        return '';
    }
    return name
        .replace(/([a-z])([A-Z])/g, '$1 $2')
        .replace(/[_-]/g, ' ')
        .replace(/\b\w/g, (char) => char.toUpperCase());
}

const AppContext = ({ children }) => {
    const [system, setSystem] = useState(defaultSystem);
    const [theme, setTheme] = useState(defaultTheme);
    const [config, setConfig] = useState(defaultConfiguration);
    const [user, setUser] = useState(defaultUser);
    const [page, setPage] = useState(defaultPage);
    const [state, setState] = useState(session.state);
    const [data, setData] = useState(session.data);
    const [configuration, setConfiguration] = useState(defaultPage);

    const [userManager, setUserManager] = useState(null);

    const syslog = (string) => {
        setSystem((prev) => ({
            ...prev,
            status: string,
        }));
    }

    const communicate = (data) => {
        return new Promise((resolve, reject) => {
            if (system.socket && system.socketLoaded) { // Ensure socket is ready
                system.socket.emit(
                    'communicate',
                    {
                        name: 'OnReactApp',
                        status: 'NEW',
                        origin: {
                            type: import.meta.env.VITE_SOCKET_TYPE,
                            name: import.meta.env.VITE_NAME
                        },
                        dest: {
                            type: import.meta.env.VITE_SOCKET_TYPE,
                            name: `Core`,
                            url: import.meta.env.VITE_SOCKET_URL,
                            port: import.meta.env.VITE_SOCKET_PORT,
                        },
                        communication: {
                            direction: 'OUTGOING',
                            status: 'NEW',
                        },
                        secrets: {
                            token: import.meta.env.VITE_SOCKET_TOKEN,
                            signature: import.meta.env.VITE_SOCKET_SIGNATURE,
                        },
                        data: data,
                        user: system.authenticated ? user : null,
                        result: {
                            status: 'SENDING',
                        },
                    },
                    (response) => {
                        if (response) {
                            console.log(response)
                            if (response.data && response.data.login) {
                                setSystem(prev => ({
                                    ...prev, login_required: true,
                                    status: `Login required.`,
                                }));
                            }
                            resolve(response);
                        } else {
                            reject(new Error("No response received from socket.emit."));
                        }
                    }
                );
            } else {
                reject(new Error("Socket is not available or not loaded yet."));
            }
        });
    };


    const setCurrentEntity = (entity) => {
        setSystem(prev => ({ ...prev, entity: entity, status: `Selected current entity ${entity.name ? entity.title : entity.id ? entity.id : `Unkown entity identifier.`}` }));
    }
    // CURRENT STRINGS
    const setHistoryIndex = (index) => {
        setSystem(prev => ({ ...prev, page_history_index: index }));
    }
    const getNextPageFromHistory = () => {
        var page_id = system.page_history.get(system.page_history_index)
        setHistoryIndex(system.page_history_index - 1)
        console.log(`Retrieving page from history: ${system.page_history_index} ${page_id}`)
        return page_id
    };
    const getLastPageFromHistory = () => {
        var page_id = system.page_history.get(system.page_history_index)
        if (system.page_history_index < system.page_history.size) { // Check against map size
            setHistoryIndex(system.page_history_index + 1)
        }
        console.log(`Retrieving page from history: ${system.page_history_index} ${page_id}`)
        return page_id
    };
    const addPageHistory = (id) => {
        console.log(`adding to page history: ${id}`)
        setSystem(prev => ({
            ...prev,
            page_history: new Map(prev.page_history.set(prev.page_history.size, id))
        }));
        console.log(system.page_history)
    };
    const setCurrentPageName = (page_name) => {
        setSystem(prev => ({ ...prev, current_page: page_name, status: `Changing page ${page_name}` }));
    }
    const onButtonClick = (button, type) => {
        if (system.authenticated) {
            console.log(`button click: ${button} ${type}`)
            console.log(button)
        }
        if (type === `link`) {
            window.open(button.link, '_blank');
        }
        if (type === `modal`) {
            button.modal.title = button.title
            setCurrentModalParent(button)
            setCurrentModal(button.modal)
            openModal(button.title)
        }
        if (type === `badge`) {
            const list = Object.entries(button.details).map(
                ([key, value]) => `${formatTitle(key)}: ${value}\n`
            );
            var text = []

            text = [...button.text, ...list];

            setPage(prev => ({
                ...prev,
                title: button.title,
                description: button.title,
                text: text
            }));
        }
        if (type === `page`) {
            if (page.id) { addPageHistory(page.id) }
            setHistoryIndex(0)

            setPage((prev) => ({
                ...prev,
                banner: ``,
                name: button.name,
                current: button.name,
                current_tab: 'Overview'
            }));
            const getPage = async () => {
                try {
                    const response = await communicate({ name: `Web`, action: `Get-Page`, page: button.id });
                    if (response) {
                        console.log(response.data.view)
                        if (response.data.view && response.data.view !== system.view_mode) {
                            setViewmode(response.data.view)
                        }
                        setSystem(prev => ({ ...prev, isLoading: false, status: `Retrieving page` }));
                        setPage((prev) => ({
                            ...prev,
                            synced: true,
                            ...response.data,
                            status: `Sync successful `,
                        }));
                    }
                } catch (error) {
                    console.error('Error retrieving page:', error);
                    setSystem(prev => ({ ...prev, isLoading: false, status: `Error retrieving page.` }));
                }
            };
            getPage();
        }
        if (type === 'tab') {
        }
        if (type === 'action') {
            const runAction = async (button) => {
                setSystem(prev => ({ ...prev, isLoading: true, status: `Awaiting action response` }));
                var object = button.action
                delete button.action
                const response = await communicate({ name: `Web`, action: `${button.function}`, action_type: button.payload, object: object });
                if (response) {
                    setSystem(prev => ({ ...prev, isLoading: false, status: `Action response received` }));
                    console.log(response)
                    if (response.data.object) {
                        if (system.authenticated) {
                            console.log(`Received object response:`)
                            console.log(response.data.object)
                        }
                        setCurrentModalParent(response.data)
                        setCurrentModal(response.data.object)
                    }
                    if (response.data.JSONBuilder) {
                        if (system.authenticated) {
                            console.log(`Received JSONBuilder response:`)
                            console.log(response.data.JSONBuilder)
                        }
                        setCurrentModalParent({ ...response.data, JSONBuilder: true })
                        setCurrentModal(response.data.JSONBuilder)
                    }
                    openModal(`Response`)
                }
            }
            runAction(button)
        }
        if (type === 'JSONBuilder') {
            if (system.authenticated) {
                console.log(`Running JSON Builder`)
                console.log(button)
                console.log(button.JSONBuilder)
                console.log(button.title)
            }
            setCurrentModalParent(button)
            setCurrentModal(button.JSONBuilder)
            openModal(button.title)
        }
    }
    // FILTERS & SEARCH
    const setViewmode = (mode) => {
        setSystem(prev => ({ ...prev, view_mode: mode, status: `Changing viewmode: ${prev.view_mode} => ${mode}` }));
    }
    const setActiveFilters = (filters) => {
        setSystem(prev => ({ ...prev, filters: filters, status: `Changing filters: ${JSON.stringify(prev.filters)} => ${JSON.stringify(filters)}` }));
    }
    const openFilterModal = () => {
        setSystem(prev => ({ ...prev, modal_filter_open: true, status: `Opening filter modal` }));
    }
    const closeFilterModal = () => {
        setSystem(prev => ({ ...prev, modal_filter_open: false, status: `Closing filter modal` }));
    }
    // MODALS
    const modalSubmit = () => {
        // Implement modal submission logic here
    }
    const setCurrentModalParent = (parent) => {
        setSystem(prev => ({ ...prev, modal_parent: parent }));
    }
    const setCurrentModal = (modal) => {
        setSystem(prev => ({ ...prev, modal: modal }));
    }
    const openModal = (modal_name) => {
        setSystem(prev => ({ ...prev, modal_open: modal_name }));
    }
    const closeModal = () => {
        setSystem(prev => ({ ...prev, modal_open: false }));
    }
    // BUTTONS
    const toggleMenuButtons = () => {
        setSystem(prev => ({ ...prev, menu_buttons: !prev.menu_buttons }));
    }

    return (
        <SystemContext.Provider value={{
            system,
            setSystem,


            syslog,

            communicate,


            addPageHistory,
            getLastPageFromHistory,
            getNextPageFromHistory,
            // FILTERS
            setActiveFilters,
            openFilterModal,
            closeFilterModal,
            // ENTITY
            setCurrentEntity,
            // BUTTONS
            toggleMenuButtons,
            onButtonClick,
            // MODALS
            setCurrentModal,
            setCurrentModalParent,
            openModal,
            closeModal
        }}>
            <ThemeContext.Provider value={{ theme, setTheme }}>
                <PageContext.Provider value={{
                    page,
                    setPage,
                    setViewmode
                }}>
                    <ConfigurationContext.Provider value={{ config, setConfig }}>
                        <UserContext.Provider value={{ user, setUser }}>
                            {children}
                        </UserContext.Provider>
                    </ConfigurationContext.Provider>
                </PageContext.Provider>
            </ThemeContext.Provider>
        </SystemContext.Provider>
    );
};

export default AppContext;