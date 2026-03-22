import { Suspense, use } from "react";
import { DiVisualstudio } from "react-icons/di";
import Loading from "../common/Loading";
import AppCard from "../common/AppCard";

const allAppsPromise = fetch("data.json").then(res => res.json())

const AllApps = () => {
    const allApps = use(allAppsPromise)
    console.log(allApps)
    return (
        <Suspense fallback={<Loading />}>
            <section className="max-w-6xl mx-auto flex flex-col items-center justify-center gap-5 py-8 px-4">
                <div className="flex flex-col items-center gap-3">
                    <h1 className="flex items-center gap-2 text-4xl font-bold text-left md:text-center text-gray-700">Our All Applications
                        <DiVisualstudio className="text-purple-600" size={48} />
                    </h1>
                    <p className="text-gray-400 text-center">Explore All Apps on the Market developed by us. We code for Millions</p>
                </div>

                <div className="w-full mt-12 flex flex-col items-center gap-5">
                    <div className="w-full flex justify-center sm:justify-between flex-wrap items-center gap-3 text-gray-600 font-semibold">
                        <h4 className="font-bold underline">({allApps.length}) Apps Found</h4>
                        <label className="input bg-white border-0 outline-0">
                            <svg className="h-[1.5em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                                <g
                                    strokeLinejoin="round"
                                    strokeLinecap="round"
                                    strokeWidth="2.5"
                                    fill="none"
                                    stroke="currentColor"
                                >
                                    <circle cx="11" cy="11" r="8"></circle>
                                    <path d="m21 21-4.3-4.3"></path>
                                </g>
                            </svg>
                            <input type="search" className="grow bg-white outline-0 border-0" placeholder="Search apps" />
                            <kbd className="kbd kbd-sm">⌘</kbd>
                            <kbd className="kbd kbd-sm">K</kbd>
                        </label>
                    </div>
                    <div className="w-full grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 justify-between">
                        {
                            allApps.map(app => (
                                <AppCard key={app.id} app={app} />
                            ))
                        }
                    </div>
                </div>
            </section>
        </Suspense>
    );
};

export default AllApps;