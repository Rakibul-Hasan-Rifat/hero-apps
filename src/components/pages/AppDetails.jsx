import { FaStar } from "react-icons/fa";
import { IoDownload } from "react-icons/io5";
import { useLoaderData, useNavigate } from "react-router";
import RatingBarChart from "../modules/RatingBarChart";
import { BsFillChatLeftTextFill } from "react-icons/bs";
import { getAppsFromStorage, setAppToStorage } from "../../utils/localStorage";
import toast, { Toaster } from "react-hot-toast";

const AppDetails = () => {

    const app = useLoaderData();
    const navigate = useNavigate();

    const { id, image, title, companyName, size, downloads, ratingAvg, reviews, ratings, description } = app;

    const installedAppIds = getAppsFromStorage();

    const handleInstall = (appId) => {
        const result = setAppToStorage(appId)
        if (result) {
            navigate("/installs")
            toast.success("The app is installed successfully!")
        } else {
            toast.error("The app is already installed in the system.")
        }
    }

    return (
        <>
            <Toaster />
            <section className="max-w-6xl mx-auto py-16">
                <div className="p-2 flex flex-col md:flex-row gap-8 items-center justify-between text-gray-700">
                    <img src={image} alt="" className="w-full rounded-lg object-cover" />
                    <div className="flex flex-col gap-2 w-full md:w-auto">
                        <h1 className="w-full flex gap-2 text-4xl font-bold text-gray-700">{title}</h1>
                        <p>Developed By <span className=" font-semibold text-purple-500">{companyName}</span></p>
                        <div className="divider divider-primary"></div>
                        <div className="stats stats-vertical lg:stats-horizontal w-full md:w-auto shadow mx-auto">
                            <div className="stat">
                                <div className="stat-figure">
                                    <IoDownload size={36} className="text-purple-600" />
                                </div>
                                <div className="stat-title text-lg text-gray-500">Total Downloads</div>
                                <div className="stat-value">{downloads / 1000000}M</div>
                            </div>

                            <div className="stat">
                                <div className="stat-figure">
                                    <FaStar size={36} className="text-purple-600" />
                                </div>
                                <div className="stat-title text-lg text-gray-500">Average Rating</div>
                                <div className="stat-value">{ratingAvg}</div>
                            </div>

                            <div className="stat">
                                <div className="stat-figure">
                                    <BsFillChatLeftTextFill size={36} className="text-purple-600" />
                                </div>
                                <div className="stat-title text-lg text-gray-600">Total Reviews</div>
                                <div className="stat-value">{reviews / 1000}K</div>
                            </div>
                        </div>
                        <div>
                            <button
                                onClick={() => handleInstall(id)}
                                disabled={installedAppIds.includes(id)}
                                className="btn btn-lg w-full md:w-auto bg-green-400 border-0 text-white"
                            >
                                {installedAppIds.includes(id) ? 'Installed' : `Install Now (${size}MB)`}
                            </button>
                        </div>
                    </div>
                </div>
                <div className="divider"></div>
                <div className="flex flex-col gap-4 p-2">
                    <h1 className="flex items-center gap-2 text-4xl font-bold text-right text-gray-700">Ratings</h1>
                    <RatingBarChart ratings={ratings} />
                </div>
                <div className="divider"></div>
                <div className="flex flex-col gap-4 p-2">
                    <h1 className="flex items-center gap-2 text-4xl font-bold text-right text-gray-700">Description</h1>
                    {
                        description.split("\n\n").map(para => (
                            <p className="text-gray-500 font-light text-lg text-justify">{para}</p>
                        ))
                    }
                </div>
            </section>
        </>
    );
};

export default AppDetails;