import { FaFacebook, FaLinkedin, FaYoutube } from 'react-icons/fa';
import { Link } from 'react-router';

const Footer = () => {
    return (
        <footer className="footer footer-horizontal footer-center bg-base-300 text-base-content p-10">
            <aside>
                <Link to='/' className="btn text-xl text-fuchsia-500 bg-transparent border-0 shadow-none">
                    <img src="/public/media/icons/logo.png" className="w-12" alt="" />
                    HERO.IO
                </Link>
                <p className="font-semibold">
                    HERO.IO Industries Ltd.
                    <br />
                    Providing reliable apps since 1992
                </p>
                <p>Copyright © {new Date().getFullYear()} - All right reserved</p>
            </aside>
            <nav>
                <div className="grid grid-flow-col gap-4">
                    <a href='https://www.linkedin.com' target='_blank'>
                        <FaLinkedin className='text-blue-400 text-3xl'/>
                    </a>
                    <a href='https://youtube.com' target='_blank'>
                        <FaYoutube className='text-red-400 text-3xl'/>
                    </a>
                    <a href='https://www.facebook.com' target='_blank'>
                        <FaFacebook className='text-blue-400 text-3xl'/>
                    </a>
                </div>
            </nav>
        </footer>
    );
};

export default Footer;