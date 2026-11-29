import "./partnerPortal.css"

import { Outlet } from "react-router-dom";

import PartnerHeader from "../../components/accountPartner/partnerHeader/partnerHeader.jsx";
import PartnerFooter from "../../components/accountPartner/partnerFooter/partnerFooter.jsx";
import PartnerNavigation from "../../components/accountPartner/partnerNavigation/partnerNavigation.jsx";

function PartnerPortal() {
    return (
        <div className="partner-page">

            <PartnerHeader />

            <div className="partner-page-body">

                <PartnerNavigation />

                <main className="partner-page-content">
                    <Outlet />
                </main>

            </div>

            <PartnerFooter />

        </div>
    );
}

export default PartnerPortal;