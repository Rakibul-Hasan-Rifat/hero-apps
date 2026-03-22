import { SlSocialDropbox } from "react-icons/sl";
import { getAppsFromStorage, removeAppFromStorage } from "../../utils/localStorage";
import { use, useEffect, useState } from "react";
import { MdOutlineFileDownload } from "react-icons/md";
import { FaStar } from "react-icons/fa";
import toast, { Toaster } from "react-hot-toast";

const allAppsPromise = fetch("data.json").then(res => res.json())

const InstalledApps = () => {

    const [installedAppsDetails, setInstalledAppsDetails] = useState([])

    const allApps = use(allAppsPromise)
    console.log(allApps);

    let installedAppIds = getAppsFromStorage();
    console.log(installedAppIds);

    useEffect(() => {
        (async () => {
            setInstalledAppsDetails(allApps.filter(app => installedAppIds.includes(app.id)))
        })()
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [allApps])

    console.log(installedAppsDetails);

    const handleSortBySize = (e) => {
        if(e.target.value === "High-Low") setInstalledAppsDetails([...installedAppsDetails].sort((prev, next) => (next.size - prev.size)));
        else if (e.target.value === "Low-High") setInstalledAppsDetails([...installedAppsDetails].sort((prev, next) => prev.size - next.size));
    }

    const handleUninstall = (id) => {
        const res = removeAppFromStorage(id);
        if (res) {
            toast.success("The item is removed successfully!")
            setInstalledAppsDetails(installedAppsDetails.filter(appDetails => appDetails.id !== id))
        }
    }

    return (
        <>
            <Toaster />
            <section className="max-w-6xl mx-auto flex flex-col items-center justify-center gap-5 px-4 py-8">
                <div className="flex flex-col items-center gap-3">
                    <h1 className="flex items-center gap-2 text-4xl font-bold text-left text-gray-700">Our All Applications
                        <SlSocialDropbox className="text-purple-600" size={48} />
                    </h1>
                    <p className="text-gray-400 text-center">Explore All Apps on the Market developed by us. We code for Millions</p>
                </div>

                <div className="w-full mt-12 flex flex-col items-center gap-5">
                    <div className="w-full flex justify-center sm:justify-between gap-3 flex-wrap items-center text-gray-600 font-semibold">
                        <h4 className="font-bold underline">({installedAppIds.length}) Installed Apps Found</h4>
                        <select defaultValue="Sort By Size" onChange={handleSortBySize} className="select w-auto bg-white">
                            <option disabled={true}>Sort By Size</option>
                            <option>High-Low</option>
                            <option>Low-High</option>
                        </select>
                    </div>
                    <div className="divider"></div>
                    <div className="w-full flex flex-col items-center gap-3">
                        {
                            installedAppsDetails.length > 0 ? installedAppsDetails?.map(appDetails => (
                                <div key={appDetails.id} className="w-full flex flex-wrap justify-center sm:justify-between items-center gap-3 p-3.5 bg-white rounded-lg">
                                    <div className="w-full sm:w-auto flex items-center gap-4">
                                        <img src={appDetails.image} alt={appDetails.title} className="w-12 rounded-xl object-contain" />
                                        <div className="flex flex-col gap-1">
                                            <h5 className="text-md font-semibold text-gray-800">{appDetails.title}</h5>
                                            <div className="flex items-center gap-4">
                                                <span className="flex items-center gap-0.5 text-sm text-green-500">
                                                    <MdOutlineFileDownload className="" />
                                                    {appDetails.downloads / 1000000}M
                                                </span>
                                                <span className="flex items-center gap-0.5 text-sm text-purple-500">
                                                    <FaStar className="" />
                                                    {appDetails.ratingAvg}
                                                </span>
                                                <span className="flex items-center gap-0.5 text-sm text-gray-500">
                                                    {appDetails.size} MB
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <button onClick={() => handleUninstall(appDetails.id)} className="w-full sm:w-auto btn btn-success text-white">Uninstall</button>
                                </div>
                            )) : (
                                <h1 className="text-4xl text-gray-400 font-semibold">No app is installed yet! 😒</h1>
                            )
                        }
                    </div>
                </div>
            </section>
        </>
    );
};

export default InstalledApps;