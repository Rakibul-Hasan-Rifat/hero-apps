import { HiOutlineDownload, HiStar } from "react-icons/hi";
import { useNavigate } from "react-router";

const AppCard = ({ app }) => {

    const navigate = useNavigate();

    const { id, title, image, ratingAvg, downloads } = app;

    const handleClick = (appId) => {
        navigate(`/apps/${appId}`)
    }

    return (
        <div onClick={() => handleClick(id)} className="min-w-68 flex flex-col gap-3 rounded-lg p-4 bg-white cursor-pointer hover:scale-103 duration-300">
            <img src={image} className="rounded-xl object-contain" alt="" />
            <h4 className="text-xl text-center text-black font-semibold">{title}</h4>
            <div className="flex justify-between">
                <span className="flex items-center gap-1 px-2 py-0.5 text-sm text-green-700 bg-gray-400/20 rounded">
                    <HiOutlineDownload size={20} />
                    {downloads / 1000000}M
                </span>
                <span className="flex items-center gap-1 px-2 py-0.5 text-sm text-purple-700 bg-gray-400/20 rounded">
                    <HiStar />
                    {ratingAvg}
                </span>
            </div>
        </div>
    );
};

export default AppCard;