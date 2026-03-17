
const Loading = () => {
    return (
        <div className="w-screen h-screen overflow-hidden flex items-center justify-center">
            <h1 className="flex items-center justify-center text-6xl font-bold text-gray-400 tracking-widest">L
                <img src="/public/media/icons/logo.png" className="w-24 duration-200 animate-spin" alt="" />
                ading
            </h1>
        </div>
    );
};

export default Loading;