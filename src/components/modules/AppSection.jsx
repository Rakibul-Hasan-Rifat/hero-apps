import { Suspense, use } from "react";
import { FaArrowTrendUp } from "react-icons/fa6";
import Loading from "../common/Loading";
import AppCard from "../common/AppCard";

const appsPromise = fetch("data.json").then(res => res.json())

const AppSection = () => {

    const apps = use(appsPromise)

    console.log(apps);


    return (
        <Suspense fallback={<Loading />}>
            <section className="max-w-6xl mx-auto py-12 flex flex-col items-center gap-5">
                <h1 className="flex items-center gap-2 text-3xl font-bold text-center text-gray-900">Trending Apps
                    <FaArrowTrendUp className="text-purple-800" size={24} />
                </h1>
                <p className="text-gray-600">Explore All Trending Apps on the Market developed by us</p>
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {
                        apps.slice(0, 8).map(app => (
                            <AppCard key={app.id} app={app} />
                        ))
                    }
                </div>
            </section>
        </Suspense>
    );
};

export default AppSection;