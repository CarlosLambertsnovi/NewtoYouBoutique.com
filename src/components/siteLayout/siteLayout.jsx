import { Outlet } from "react-router-dom";
import "./siteLayout.css";

import SiteHeader from "../siteHeader/siteHeader.jsx";
import SiteFooter from "../siteFooter/siteFooter.jsx";
import BackgroundLines from "../backgroundLines/backgroundLines.jsx";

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