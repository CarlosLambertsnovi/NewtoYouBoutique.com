import "./addressPopup.css";

function AddressPopup({ addresses, addressType, onClose }) {

    console.log("Alle ontvangen adressen:", addresses);
    console.log("Geselecteerd type:", addressType);


    const filteredAddresses = addresses.filter(
        (address) => address.addressType === addressType
    );

    console.log("Gefilterde adressen:", filteredAddresses);

    return (
        <div className="address-popup-container">

            <button
                className="address-popup-close-button"
                type="button" onClick={onClose}>
                SLUITEN ×
            </button>

            {filteredAddresses.map((address) => (
                <div key={address.id} className="address-popup-item">

                    <p>
                        {address.firstName} {address.lastName}
                    </p>

                    <p>
                        {address.street} {address.houseNumber}
                    </p>

                    <p>
                        {address.postalCode} {address.city}
                    </p>

                </div>
            ))}

        </div>
    );
}

export default AddressPopup;