export const getAppsFromStorage = () => JSON.parse(localStorage.getItem("apps")) || [];

export const setAppToStorage = (appId) => {

    const appIds = getAppsFromStorage();

    if (!appIds.includes(appId)) {
        const newAppIds = [...appIds, appId];
        localStorage.setItem("apps", JSON.stringify(newAppIds))

        return true;
    }

    return false;
};

export const removeAppFromStorage = (id) => {
    const appIds = getAppsFromStorage();
    const newAppIds = appIds.filter(appId => appId !== id);
    localStorage.setItem("apps", JSON.stringify(newAppIds))
    return true;
}