import React, { useEffect } from 'react';
import {
    createBrowserRouter,
    Route,
    createRoutesFromElements,
    RouterProvider,
    Outlet,
} from 'react-router-dom';
import { useSystem, useConfig, useUser, useTheme, usePage } from './ReactApp/Context';
import AppContext from './ReactApp/Context'
import { handleCallback } from './ReactApp/Components/Authentication';
import PageLoader from './ReactApp/Loaders/PageLoader'
import LoadingPanel from './ReactApp/Components/LoadingPanel.jsx';
import SystemLoader from './ReactApp/Loaders/SystemLoader.jsx';
import UserLoader from './ReactApp/Loaders/UserLoader.jsx';
import Background from './ReactApp/Components/Background.jsx';

const RootLayout = () => {
    return (
        <>
            <Outlet />
            <Background />
        </>
    )
}
const Callback = () => {
    const { syslog } = useSystem();
    useEffect(() => {
        syslog('Retrieving authentication');
        handleCallback().then(() => {
            syslog('Finished authentication');
            window.location.href = '/';
        }).catch(error => {
            syslog('Authentication failed');
        });
    });

    return (
        <>
            <div className="page">
                <LoadingPanel />
            </div >
        </>)
};
const router = createBrowserRouter(
    createRoutesFromElements(
        <>
            <Route path="/" element={<RootLayout />}>
                <Route index element={
                    <>
                        <SystemLoader />
                        <UserLoader />
                        <PageLoader />
                    </>
                } />
                <Route path="callback" element={<Callback />} />
            </Route>
        </>
    )
);


const ReactApp = () => {
    return (
        <AppContext>
            <RouterProvider router={router} />
        </AppContext>
    );
};

export default ReactApp


