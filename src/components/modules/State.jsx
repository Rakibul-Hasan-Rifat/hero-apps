import { FaGooglePlay, FaStar } from "react-icons/fa";
import { IoDownload } from "react-icons/io5";

const State = () => {
    return (
        <div className="flex flex-col items-center gap-6 py-8 bg-linear-to-br from-[#632EE3] to-[#9F62F2] text-white">
            <h1 className="p-2 text-3xl font-bold text-center">Trusted by Millions, Built for You</h1>
            <div className="stats stats-vertical md:stats-horizontal shadow mx-auto">
                <div className="stat">
                    <div className="stat-figure">
                        <IoDownload size={36} />
                    </div>
                    <div className="stat-title text-lg">Total Downloads</div>
                    <div className="stat-value">29.6M</div>
                    <div className="stat-desc">21% More Than Last Month</div>
                </div>

                <div className="stat">
                    <div className="stat-figure">
                        <FaStar size={36} />
                    </div>
                    <div className="stat-title text-lg">Total Reviews</div>
                    <div className="stat-value">906K</div>
                    <div className="stat-desc">46% More Than Last Month</div>
                </div>

                <div className="stat">
                    <div className="stat-figure">
                        <FaGooglePlay size={36} />
                    </div>
                    <div className="stat-title text-lg">Active Apps</div>
                    <div className="stat-value">132</div>
                    <div className="stat-desc">31 More Apps Will Be Launched</div>
                </div>
            </div>
        </div>
    );
};

export default State;