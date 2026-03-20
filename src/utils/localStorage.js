export const getAppsFromStorage = () => JSON.parse(localStorage.getItem("apps")) || [];

export const setAppToStorage = (appId) => {

    const apps = getAppsFromStorage();

    if (!apps.includes(appId)) {
        const newApps = [...apps, appId];
        localStorage.setItem("apps", JSON.stringify(newApps))

        return true;
    }

    return false;
};