import { Suspense } from "react";
import Loading from "../common/Loading";
import Navbar from "../common/Navbar";
import { Outlet } from "react-router";

const MainLayout = () => {
    return (
        <Suspense fallback={<Loading />}>
            <Navbar />
            <Outlet />
        </Suspense>
    );
};

export default MainLayout;