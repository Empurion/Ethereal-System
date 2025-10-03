import React, { useState, useEffect } from "react";
import { useSystem, useConfig, useUser, useTheme, usePage, useNotification } from '../Context.jsx'; // Add useNotification
import io from 'socket.io-client';

const SystemLoader = () => {
    const {
        system,

        setSystem,
        syslog,
        communicate,
        toggleMenuButtons,
        onButtonClick,
        setCurrentModal,
        setCurrentModalParent,
        openModal
    } = useSystem();

    const {
        theme,

        setTheme
    } = useTheme();

    const {
        page,

        setPage
    } = usePage();

    const {
        user,

        setUser
    } = useUser();

    const {
        config,

        setConfig
    } = useConfig();
    const [spaceIsPressed, setSpaceIsPressed] = useState(false);
    const [eIsPressed, setEIsPressed] = useState(false);
    //System logging
    useEffect(() => {
        console.log(system)
        console.log(`${system.name}: ${system.status}`)
    }, [system.status]);
    // Socket
    useEffect(() => {
        createSocket();
        return () => {
            if (system.socket) {
                system.socket.off('connect');
                system.socket.off('connect_error');
                system.socket.off('disconnect');
                system.socket.disconnect();
            }
        };
    }, [config.apiEndpoint]);
    const createSocket = () => {
        syslog(`Connecting to server  ${config.apiEndpoint}..`)
        const newSocket = io(`${config.apiEndpoint}:42024`, {
            query: { token: import.meta.env.VITE_SOCKET_TOKEN, signature: import.meta.env.VITE_SOCKET_SIGNATURE },
            reconnection: true
        });
        newSocket.on('connect', () => {
            syslog(`Connection succesfull.`)
            newSocket.emit('loadSocket', { name: 'React' });
            setSystem((prev) => ({
                ...prev,
                socket: newSocket,
                socketLoaded: true
            }));
        });
        newSocket.on('connect_error', (error) => {
            syslog(`Connection error: ${error.message}`)
        });
        newSocket.on('disconnect', (reason) => {
            syslog(`Disconnected from WebSocket. Reason: ${reason}.`)
            setSystem((prev) => ({
                ...prev,
                socket: null,
                socketLoaded: false
            }));
        });
        newSocket.on('reconnect_attempt', (attemptNumber) => {
            syslog(`Attempting reconnect. try: ${attemptNumber}.`)
        });
        newSocket.on('reconnect', (attemptNumber) => {
            syslog(`Succesfully reconnected after ${attemptNumber} attempts.`)
            newSocket.emit('loadSocket', { name: 'React' });
        });
        newSocket.on('reconnect_error', (error) => {
            syslog(`Error reconnecting: ${error.message}`)
        });
        newSocket.on('reconnect_failed', () => {
            syslog(`Unable to reconnect.`)
        });
        newSocket.on('error', (err) => {
            syslog(`Socket error: ${err.message}`)
        });
    };
    // QuickSync
    useEffect(() => {
        if (system?.socket && !system?.synced) {
            const onQuickSync = async () => {
                try {
                    const response = await communicate({ name: `OnReactAppQuickSync`, action: `Quick-Sync` });
                    if (response) {
                        syslog(`SYSTEM_LOADER: Sync successful `)
                        setSystem((prev) => ({
                            ...prev,
                            synced: true,
                            data: {
                                ...prev.data,
                                ...response.data,
                            },
                        }));
                    }
                } catch (error) {
                    syslog(`SYSTEM_LOADER: 'Error in sync: ${error}`)
                }
            };
            onQuickSync();
        }
    }, [system.socket, system.synced, system.authenticated]);

    useEffect(() => {
        const handleKeyDown = async (event) => {
            if (system.authenticated) {
                console.log(`E: ${eIsPressed}, ' ': ${spaceIsPressed} ${event.key === 'a' ? true : false}`)
            }
            if (event.key === 'e') {
                setEIsPressed(true);
            }
            if (event.key === ' ') {
                setSpaceIsPressed(true);
            }
            if (event.key === 'a' && eIsPressed && spaceIsPressed) {
                setSystem((prev) => ({
                    ...prev,
                    status: `Received admin command, requesting admin menu`,
                }));
                const response = await communicate({ name: `Web`, action: `Open-Admin` });
                if (response) {
                    setCurrentModalParent({})
                    setCurrentModal(response.data.modal)
                    openModal('Admin')
                }
            }
        };

        const handleKeyUp = (event) => {
            if (event.key === 'e') {
                setEIsPressed(false);
            }
            if (event.key === ' ') {
                setSpaceIsPressed(false);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('keyup', handleKeyUp);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('keyup', handleKeyUp);
        };
    }, [eIsPressed, spaceIsPressed, system.authenticated, setSystem, communicate, setCurrentModalParent, setCurrentModal, openModal]); // Added dependencies

    return (
        <>
        </>
    );
};


export default SystemLoader