import React from 'react';
import { FaAppStore, FaAppStoreIos, FaGooglePlay } from 'react-icons/fa';

const Header = () => {
    return (
        <header>
            <div className="flex flex-col gap-7 items-center mt-12">
                <h1 className="text-6xl text-center text-black font-bold">We Build
                    <br />
                    <span className="text-fuchsia-500">Productive </span>
                    <span className="text-[#392f5a]">Apps</span>
                </h1>
                <p className='max-w-5xl mx-auto text-center text-black italic'><i>At <strong>HERO.IO</strong> , we craft innovative apps designed to make everyday life simpler, smarter, and more exciting. Our goal is to turn your ideas into digital experiences that truly make an impact</i></p>
                <div className='flex gap-4 justify-center'>
                    <button className="btn font-xl bg-white shadow hover:bg-gray-300 text-xl text-black border-0">
                        <FaGooglePlay className="text-cyan-800" size={30} /> Google Play
                    </button>
                    <button className="btn font-xl bg-white shadow hover:bg-gray-300 text-xl text-black border-0">
                        <FaAppStoreIos className="text-blue-400" size={30} /> App Store
                    </button>
                </div>
                <div>
                    <img src="/public/media/images/hero.png" alt="" />
                </div>
            </div>
        </header>
    );
};

export default Header;