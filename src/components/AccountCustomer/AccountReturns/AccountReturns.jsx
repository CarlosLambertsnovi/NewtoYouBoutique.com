import "./AccountReturns.css"
import { FileCheckCorner } from 'lucide-react';
import { PackageCheck } from 'lucide-react';
import { TruckElectric } from 'lucide-react';
import { Warehouse } from 'lucide-react';
import { CornerDownLeft } from 'lucide-react';

function AccountReturns() {
    return (
        <>

            <p className="account-subtitle">RETOUREN</p>
            <p className="account-description">MELD EEN RETOUR AAN EN VOLG DE VERWERKING</p>



                <div className="return-panel">

                    <div className="return-header">
                        <p className="return-headline">
                            ITEM TERUGSTUREN?
                        </p>

                        <p className="return-description">
                            START BINNEN 30 DAGEN NA ONTVANGST EEN RETOURAANVRAAG.
                        </p>
                    </div>

                    <div className="return-action">
                        <button className="return-button">
                            NIEUWE RETOUR →
                        </button>
                    </div>

                </div>



                <div className="account-section">
                    <div className="account-section-header">
                        <p className="account-section-title">
                        </p>
                    </div>


                <div className="return-row">
                    <div className="return-row-column">
                    <p className="return-row-title">RETOUR  RT–260731–0042</p>
                    <p className="return-row-subtitle">BOSS CONTRAST DETAIL SHIRT · MAAT M</p>
                    </div>
                    <div className="return-process">
                        <div className="return-process-column">
                        <FileCheckCorner />
                            <p>Retourlabel <br />aangemaakt</p>
                        </div>

                        <div className="return-process-column">
                            <PackageCheck />
                            <p>Pakket <br />afgegeven</p>
                        </div>

                        <div className="return-process-column">
                            <TruckElectric />
                            <p>Onderweg</p>
                        </div>

                        <div className="return-process-column">
                            <Warehouse />
                            <p>Magazijn <br />ontvangen</p>
                        </div>

                        <div className="return-process-column">
                            <CornerDownLeft />
                            <p>Terug <br />betaald</p>
                        </div>

                    </div>


                </div>

                    <div className="account-section">


                <div className="return-row">
                    <div className="return-row-column">
                        <p className="return-row-title">RETOUR  RT–260731–0042</p>
                        <p className="return-row-subtitle">BOSS CONTRAST DETAIL SHIRT · MAAT M</p>
                    </div>
                    <div className="return-process">
                        <div className="return-process-column">
                            <FileCheckCorner />
                            <p>Retourlabel <br />aangemaakt</p>
                        </div>

                        <div className="return-process-column">
                            <PackageCheck />
                            <p>Pakket <br />afgegeven</p>
                        </div>

                        <div className="return-process-column">
                            <TruckElectric />
                            <p>Onderweg</p>
                        </div>

                        <div className="return-process-column">
                            <Warehouse />
                            <p>Magazijn <br />ontvangen</p>
                        </div>

                        <div className="return-process-column">
                            <CornerDownLeft />
                            <p>Terug <br />betaald</p>
                        </div>

                    </div>


                </div>
                    </div>

            </div>


        </>
    )
}

export default AccountReturns;