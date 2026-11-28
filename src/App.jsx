import { Routes, Route, Navigate } from "react-router-dom";

import SiteLayout from "./components/siteLayout/siteLayout.jsx";

import UserProvider from "./context/userContext.jsx";
import CartProvider from "./context/cartContext.jsx";

import HomePage from "./pages/homePage/homePage.jsx";
import ProductPage from "./pages/productPage/productPage.jsx";
import PartnerPortal from "./pages/partnerPortal/partnerPortal.jsx";
import CustomerPortal from "./pages/customerPortal/customerPortal.jsx";
import CustomerLoginPage from "./pages/customerLoginPage/customerLoginPage.jsx";
import CustomerRegistrationPage from "./pages/customerRegistrationPage/customerRegistrationPage.jsx";
import PartnerLoginPage from "./pages/partnerLoginPage/partnerLoginPage.jsx";
import PartnerRegistrationPage from "./pages/partnerRegistrationPage/partnerRegistrationPage.jsx";
import ShoppingBagPage from "./pages/shoppingBagPage/shoppingBagPage.jsx";
import CheckoutPage from "./pages/checkoutPage/checkoutPage.jsx";
import OrderConfirmationPage from "./pages/orderConfirmationPage/orderConfirmationPage.jsx";

// Customeromgeving
import AccountOverview from "./components/accountCustomer/accountOverview/accountOverview.jsx";
import AccountRegistrations from "./components/accountCustomer/accountRegistrations/accountRegistrations.jsx";
import AccountOrders from "./components/accountCustomer/accountOrders/accountOrders.jsx";
import AccountMessages from "./components/accountCustomer/accountMessages/accountMessages.jsx";
import AccountReturns from "./components/accountCustomer/accountReturns/accountReturns.jsx";
import AccountPersonalDetails from "./components/accountCustomer/accountPersonalDetails/accountPersonalDetails.jsx";
import AccountAddresses from "./components/accountCustomer/accountAddresses/accountAddresses.jsx";
import AccountGiftCards from "./components/accountCustomer/accountGiftCards/accountGiftCards.jsx";
import AccountNewsletters from "./components/accountCustomer/accountNewsletters/accountNewsletters.jsx";

// Partneromgeving
import PartnerCatalog from "./components/accountPartner/partnerCatalog/partnerCatalog.jsx";
import PartnerDashboard from "./components/accountPartner/partnerDashboard/partnerDashboard.jsx";
import PartnerIntegrations from "./components/accountPartner/partnerIntegrations/partnerIntegrations.jsx";
import PartnerMessages from "./components/accountPartner/partnerMessages/partnerMessages.jsx";
import PartnerOrders from "./components/accountPartner/partnerOrders/partnerOrders.jsx";
import PartnerSettings from "./components/accountPartner/partnerSettings/partnerSettings.jsx";


function App() {
    return (

        <UserProvider>
            <CartProvider>
        <Routes>
            {/* Klantomgeving met header en footer */}
            <Route element={<SiteLayout />}>
                <Route path="/home" element={<HomePage />} />

                <Route path="/login" element={<CustomerLoginPage />} />
                <Route path="/register" element={<CustomerRegistrationPage />} />

                {/* Partner login en registratie */}
                <Route path="/partner/login" element={<PartnerLoginPage />} />

                <Route path="/partner/register" element={<PartnerRegistrationPage />} />

                <Route path="/winkelwagen" element={<ShoppingBagPage />} />
                <Route path="/afrekenen" element={<CheckoutPage />} />
                <Route path="/besteloverzicht" element={<OrderConfirmationPage />} />
                <Route path="/products" element={<ProductPage />} />
                <Route path="/products/:gender/:group/:category" element={<ProductPage />}
                />


                <Route path="/account" element={<CustomerPortal />}>
                    <Route index element={<AccountOverview />} />
                    <Route path="registrations" element={<AccountRegistrations />} />
                    <Route path="orders" element={<AccountOrders />} />
                    <Route path="messages" element={<AccountMessages />} />
                    <Route path="returns" element={<AccountReturns />} />
                    <Route path="personal-details" element={<AccountPersonalDetails />} />
                    <Route path="addresses" element={<AccountAddresses />} />
                    <Route path="gift-cards" element={<AccountGiftCards />} />
                    <Route path="newsletters" element={<AccountNewsletters />} />
                </Route>
            </Route>



            {/* Partnerportaal */}
            <Route path="/partner" element={<PartnerPortal />} >
                <Route index element={<Navigate to="dashboard" replace />}/>

                <Route path="dashboard" element={<PartnerDashboard />} />
                <Route path="catalog" element={<PartnerCatalog />} />
                <Route path="integrations" element={<PartnerIntegrations />} />
                <Route path="messages" element={<PartnerMessages />} />
                <Route path="orders" element={<PartnerOrders />} />
                <Route path="settings" element={<PartnerSettings />} />
            </Route>

            {/* Redirects */}
            <Route
                path="/"
                element={<Navigate to="/home" replace />}
            />

            {/* Onbekende URL terugsturen */}
            <Route
                path="*"
                element={<Navigate to="/home" replace />}
            />
        </Routes>
            </CartProvider>
        </UserProvider>

    );
}

export default App;