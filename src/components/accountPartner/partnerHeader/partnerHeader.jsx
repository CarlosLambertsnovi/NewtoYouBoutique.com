import "./partnerHeader.css"

import logo from "../../../assets/logo.png"


function PartnerHeader() {
    return (
        <header className="partner-header">

            <div className="site-header-row">
                <div className="site-header-left">


                </div>

                <div className="brand-banner">
                    <h1>New To You Boutique</h1>
                    <img src={logo} alt="Logo" />
                </div>

                <div className="site-header-right">

                </div>
            </div>

            <div className="brand-slogan-banner">
                <h2> Tried once</h2>
                <span className="dot-purple"></span>
                <h2>Will be loved again forever</h2>
                <span className="dot-orange"></span>
            </div>

            <div className="usp-bar">

            </div>
            </header>
    )
}
export default PartnerHeader