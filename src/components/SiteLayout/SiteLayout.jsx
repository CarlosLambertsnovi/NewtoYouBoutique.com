import { Outlet } from "react-router-dom";
import "./SiteLayout.css";

import SiteHeader from "../SiteHeader/SiteHeader.jsx";
import SiteFooter from "../SiteFooter/SiteFooter.jsx";
import BackgroundLines from "../BackgroundLines/BackgroundLines.jsx";

function SiteLayout() {
    return (
        <div className="site-layout">
            <BackgroundLines />
            <SiteHeader />

            <main className="site-main">
                <Outlet />
            </main>

            <SiteFooter />
        </div>
    );
}

export default SiteLayout;