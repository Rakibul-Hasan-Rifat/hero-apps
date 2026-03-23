import { Suspense } from "react";
import Loading from "../common/Loading";
import Navbar from "../common/Navbar";
import { Outlet } from "react-router";
import Footer from "../common/Footer";

const MainLayout = () => {
    return (
        <Suspense fallback={<Loading />}>
            <Navbar />
            <Outlet />
            <Footer />
        </Suspense>
    );
};

export default MainLayout;