import "./checkOutProgressDivider.css";
import { useLocation } from "react-router-dom";

function CheckOutProgressDivider() {
    const { pathname } = useLocation();

    return (
        <div className="check-out-progress-divider">
            <ul className="check-out-progress-list">
                <li
                    className={`check-out-progress-item ${
                        pathname === "/winkelwagen" ? "active" : ""
                    }`}
                >
                    WINKELWAGEN
                </li>
                <hr className="check-out-progress-divider-stroke" />

                <li
                    className={`check-out-progress-item ${
                        pathname === "/afrekenen" ? "active" : ""
                    }`}
                >
                    GEGEVENS
                </li>

                <hr className="check-out-progress-divider-stroke" />

                <li
                    className={`check-out-progress-item ${
                        pathname === "/checkout/payment" ? "active" : ""
                    }`}
                >
                    BETALING
                </li>

                <hr className="check-out-progress-divider-stroke" />

                <li
                    className={`check-out-progress-item ${
                        pathname === "/besteloverzicht" ? "active" : ""
                    }`}
                >
                    BEVESTIGD
                </li>
            </ul>
        </div>
    );
}

export default CheckOutProgressDivider;