import "./partnerMessages.css"

function PartnerMessages() {
    return (
        <>
        <p className="account-description">
            BEHEER KLANTVRAGEN EN PARTNERCOMMUNICATIE VANUIT ÉÉN OVERZICHT
        </p>

            <div className="partner-messages-container">
        <div className="inbox-container">
            <div className="inbox-container-row">
            <p className="inbox-subtitle">INBOX</p>
            <p className="inbox-unread-label">3 ongelezen</p>
            </div>


            <input type={"text"}
                   placeholder="ZOEK OP NAAM, ORDER OF ONDERWERP"
                   className="inbox-input"
                   />

            <div className="inbox-message-item-container">
                <p className="inbox-message-item-initials">CL</p>

                <div className="inbox-message-item-column">
                    <p className="inbox-message-item-name">CLARA LEMMENS</p>
                    <p className="inbox-message-item-details">ORDER #1048 — ADRES WIJZIGEN</p>
                    <p className="inbox-message-item-subject">Kunnen jullie het bezorgadres nog aanpassen?</p>
                    <p className="inbox-message-item-status">NIEUW</p>
                </div>
                    <p className="inbox-message-item-time">10:42</p>



            </div>




        </div>

            <div className="message-container">
                <div className="message-container-row">
                     <p className="message-name">CLARA LEMMENS</p>
                     <p className="message-status">OPEN</p>
                </div>
                <p className="message-details">ORDER #1048  ·  LAATSTE ACTIVITEIT VANDAAG 10:42</p>
                <hr className="message-container-divider" />

                <div className="message-container-customer">
                    <p className="message-container-customer-details">CLARA LEMMENS  ·  10:42</p>
                    <p className="message-container-customer-message">Hoi! Ik zie dat mijn bestelling nog niet verzonden is.
                        Kunnen jullie het bezorgadres nog wijzigen naar de Keizersgracht?</p>
                </div>

                <div className="message-container-partner">
                    <p className="message-container-partner-details">
                        NEW TO YOU · 11:05
                    </p>

                    <p className="message-container-partner-message">
                        {"Hoi Clara! Bedankt voor je bericht.We gaan kijken of we het bezorgadres nog kunnen aanpassen."}
                    </p>
                </div>

                <div className="message-reply-container">

                    <form className="message-reply-form">

                        <label
                            className="message-reply-label"
                            htmlFor="message-reply-textarea"
                        >
                            ANTWOORD
                        </label>

                        <textarea
                            className="message-reply-textarea"
                            id="message-reply-textarea"
                            name="message"
                            placeholder="Schrijf een antwoord aan Clara..."
                        />

                        <div className="message-reply-bottom">

                            <label
                                className="message-reply-attachment"
                                htmlFor="message-reply-file"
                            >
                                BIJLAGE TOEVOEGEN +
                            </label>

                            <input
                                className="message-reply-file"
                                type="file"
                                id="message-reply-file"
                                name="attachment"
                                hidden
                            />

                            <button
                                className="message-reply-submit"
                                type="submit"
                            >
                                VERSTUUR →
                            </button>

                        </div>

                    </form>

                </div>
            </div>

            </div>







        </>
    )
}

export default PartnerMessages