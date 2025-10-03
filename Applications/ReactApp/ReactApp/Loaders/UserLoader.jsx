import React, { useState, useEffect } from "react";
import { useSystem, useConfig, useUser, useTheme, usePage, useNotification } from '../Context.jsx';
import { getUser } from '../Components/Authentication.jsx'

const UserLoader = () => {
    const {
        system,

        syslog,
        setSystem,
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


    useEffect(() => {
        const updateUser = async () => {
            const retrievedUser = await getUser();
            if (retrievedUser) {
                try {
                    syslog(`USER_LOADER: Retrieved user: ${retrievedUser.profile.nickname}`)
                    setSystem((prev) => ({
                        ...prev,
                        authenticated: true,
                    }));
                    setUser((prev) => ({
                        ...prev,
                        ...retrievedUser,
                        username: retrievedUser.profile.nickname,
                        isAuthenticated: true
                    }));
                } catch (error) {
                    syslog(`USER_LOADER: Retrieced error: ${error}`)
                }
            }
        };
        updateUser();
    }, [system.authenticated]);


    useEffect(() => {
        let refreshIntervalId;
        let syncIntervalId;
        if (system?.authenticated && system?.synced) {
            const refreshUser = async () => {
                try {
                    const retrievedUser = await getUser();
                    if (retrievedUser) {
                        syslog(`USER_LOADER: Refreshed user: ${retrievedUser.profile.nickname}`)
                        setUser((prev) => ({
                            ...prev,
                            ...retrievedUser,
                            username: retrievedUser.profile.nickname,
                        }));
                    } else {
                    }
                } catch (error) {
                    console.error('Error in user retrieval:', error);
                }
            };
            const syncUser = async () => {
                try {
                    const response = await onSyncUser(user)
                    if (response && response.data.user) {
                        syslog(`USER_LOADER: Syncing user: ${user.username}`)
                        setUser((prev) => ({
                            ...prev,
                            ...response.data.user,
                            synced: true,
                        }));
                    } else {
                    }
                } catch (error) {
                    console.error('Error in user sync:', error);
                }
            };
            refreshUser();
            syncUser();

            refreshIntervalId = setInterval(refreshUser, 1 * 60 * 1000);
            syncIntervalId = setInterval(syncUser, 1 * 60 * 1000);
        }
        return () => {
            if (refreshIntervalId) {
                clearInterval(refreshIntervalId);
            }
            if (syncIntervalId) {
                clearInterval(syncIntervalId);
            }
        };
    }, [system.authenticated, system.synced])

    const onSyncUser = async (user) => {
        return await communicate({ name: `Web`, action: `Sync-User`, user: user });
    }

    return (
        <>
        </>
    );
};

export default UserLoader