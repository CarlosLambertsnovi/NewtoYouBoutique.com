import { Routes, Route, Navigate } from "react-router-dom";

import SiteLayout from "./components/SiteLayout/SiteLayout.jsx";

import HomePage from "./pages/HomePage/HomePage.jsx";
import PartnerPage from "./pages/PartnerPage.jsx";
import AccountPage from "./pages/AccountPage.jsx";

function App() {
    return (
        <Routes>
            {/* Klantomgeving */}
            <Route element={<SiteLayout />}>
                <Route path="/home" element={<HomePage />} />
                <Route path="/account" element={<AccountPage />} />

            </Route>

            {/* Partneromgeving */}
            <Route path="/partner" element={<PartnerPage />} />

            {/* Automatisch van / naar /home */}
            <Route path="/" element={<Navigate to="/home" replace />} />
        </Routes>
    );
}

export default App;