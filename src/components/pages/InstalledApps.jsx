import { SlSocialDropbox } from "react-icons/sl";
import { getAppsFromStorage } from "../../utils/localStorage";
import { use } from "react";
import { MdOutlineFileDownload } from "react-icons/md";
import { FaStar } from "react-icons/fa";

const allAppsPromise = fetch("data.json").then(res => res.json())

const InstalledApps = () => {

    const allApps = use(allAppsPromise)
    console.log(allApps);

    const intalledAppIds = getAppsFromStorage();
    console.log(intalledAppIds);

    let installedAppsDetails = [];
    allApps.forEach(app => intalledAppIds.forEach(intalledAppId => {
        if (app.id === intalledAppId) {
            console.log(app.id, intalledAppId);
            installedAppsDetails.push(app)
            console.log(installedAppsDetails);
        }
    }));
    console.log(installedAppsDetails);

    const handleSortBySize = (e) => {
        console.log(e.target.value);
    }

    return (
        <section className="max-w-6xl mx-auto flex flex-col items-center justify-center gap-5 py-8">
            <div className="flex flex-col items-center gap-3">
                <h1 className="flex items-center gap-2 text-4xl font-bold text-right text-gray-700">Our All Applications
                    <SlSocialDropbox className="text-purple-600" size={48} />
                </h1>
                <p className="text-gray-400 text-center">Explore All Apps on the Market developed by us. We code for Millions</p>
            </div>

            <div className="w-full mt-12 flex flex-col items-center gap-5">
                <div className="w-full flex justify-between items-center text-gray-600 font-semibold">
                    <h4 className="font-bold underline">({intalledAppIds.length}) Installed Apps Found</h4>
                    <select defaultValue="Sort By Size" onChange={handleSortBySize} className="select w-auto bg-white">
                        <option selected disabled={true}>Sort By Size</option>
                        <option>Low-High</option>
                        <option>High-Low</option>
                    </select>
                </div>
                <div className="divider"></div>
                <div className="w-full flex flex-col items-center gap-3">
                    {
                        installedAppsDetails?.map(appDetails => (
                            <div className="w-full flex justify-between items-center p-3.5 bg-white rounded-lg">
                                <div className="flex items-center gap-4">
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
                                <button className="btn btn-success text-white">Uninstall</button>
                            </div>
                        ))
                    }
                </div>
            </div>
        </section>
    );
};

export default InstalledApps;