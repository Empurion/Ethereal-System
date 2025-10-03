import { UserManager } from 'oidc-client-ts';


const oidcConfig = {
    authority: import.meta.env.VITE_OIDC_AUTHORITY,
    client_id: import.meta.env.VITE_OIDC_CLIENT_ID,
    redirect_uri: import.meta.env.VITE_OIDC_REDIRECT_URI,
    response_type: import.meta.env.VITE_OIDC_RESPONSE_TYPE,
    scope: import.meta.env.VITE_OIDC_SCOPE,
    post_logout_redirect_uri: import.meta.env.VITE_OIDC_POST_LOGOUT_REDIRECT_URI,
    silent_redirect_uri: import.meta.env.VITE_OIDC_SILENT_REDIRECT_URI,
    automaticSilentRenew: true,
    monitorSession: true,
    checkSessionInterval: 2000,
    metadata: {
        issuer: import.meta.env.VITE_OIDC_METADATA_ISSUER,
        authorization_endpoint: import.meta.env.VITE_OIDC_METADATA_AUTHORIZATION_ENDPOINT,
        token_endpoint: import.meta.env.VITE_OIDC_METADATA_TOKEN_ENDPOINT,
        userinfo_endpoint: import.meta.env.VITE_OIDC_METADATA_USERINFO_ENDPOINT,
        end_session_endpoint: import.meta.env.VITE_OIDC_METADATA_END_SESSION_ENDPOINT,
        jwks_uri: import.meta.env.VITE_OIDC_METADATA_JWKS_URI
    },
};
const userManager = new UserManager(oidcConfig);

export function login() {
    userManager.signinRedirect();
}
export function handleCallback() {
    return userManager.signinRedirectCallback();
}
export function logout() {
    userManager.signoutRedirect();
}
export function getUser() {
    return userManager.getUser();
}
export async function getAccessToken() {
    try {
        const user = await userManager.getUser();
        return user ? user.access_token : null;
    } catch (error) {
        console.error("Error getting access token:", error);
        return null;
    }
}

export function refreshAccessToken() {
    return userManager.signinSilent();
}

export async function isAuthenticated() {
    try {
        const user = await userManager.getUser();
        return user && !user.expired;
    } catch (error) {
        console.error("Error checking authentication status:", error);
        return false;
    }
}

export async function removeUser() {
    try {
        await userManager.removeUser();
        console.log("User session data removed from client-side storage.");
    } catch (error) {
        console.error("Error removing user:", error);
    }
}

export function querySessionStatus() {
    return userManager.querySessionStatus();
}
export function setupUserManagerEventListeners(
    onUserLoadedCallback,
    onAccessTokenExpiredCallback,
    onAccessTokenExpiringCallback,
    onUserSignedOutCallback
) {
    userManager.events.addUserLoaded(onUserLoadedCallback);
    userManager.events.addAccessTokenExpired(onAccessTokenExpiredCallback);
    userManager.events.addAccessTokenExpiring(onAccessTokenExpiringCallback);
    userManager.events.addUserSignedOut(onUserSignedOutCallback);
}
export function cleanupUserManagerEventListeners(
    onUserLoadedCallback,
    onAccessTokenExpiredCallback,
    onAccessTokenExpiringCallback,
    onUserSignedOutCallback
) {
    userManager.events.removeUserLoaded(onUserLoadedCallback);
    userManager.events.removeAccessTokenExpired(onAccessTokenExpiredCallback);
    userManager.events.removeAccessTokenExpiring(onAccessTokenExpiringCallback);
    userManager.events.removeUserSignedOut(onUserSignedOutCallback);
}
