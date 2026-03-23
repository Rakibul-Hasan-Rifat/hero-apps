import { BiHome } from 'react-icons/bi';
import { FaAppStore, FaGithub } from 'react-icons/fa';
import { MdInstallDesktop } from 'react-icons/md';
import { Link, NavLink } from 'react-router';

const Navbar = () => {

    const links = (
        <>
            <li>
                <NavLink to="/" className="hover:bg-gray-400/40">
                    <BiHome />
                    <span>Home</span>
                </NavLink>
            </li>
            <li>
                <NavLink to="/apps" className="hover:bg-gray-400/40">
                    <FaAppStore />
                    <span>Apps</span>
                </NavLink>
            </li>
            <li>
                <NavLink to="installs" className="hover:bg-gray-400/40">
                    <MdInstallDesktop />
                    <span>Installation</span>
                </NavLink>
            </li>
        </>
    )

    return (
        <nav className="bg-white text-gray-500 font-semibold">
            <div className="navbar max-w-6xl mx-auto py-4">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex="-1"
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow gap-2">
                            {links}
                        </ul>
                    </div>
                    <Link to='/' className="btn text-xl text-fuchsia-500 bg-transparent border-0 shadow-none">
                        <img src="/public/media/icons/logo.png" className="w-12" alt="" />
                        HERO.IO
                    </Link>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1 gap-2">
                        {links}
                    </ul>
                </div>
                <div className="navbar-end">
                    <Link to="https://github.com/Rakibul-Hasan-Rifat" className="btn bg-linear-to-br from-violet-500 to-fuchsia-500 border-0"><FaGithub />Contribute</Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;