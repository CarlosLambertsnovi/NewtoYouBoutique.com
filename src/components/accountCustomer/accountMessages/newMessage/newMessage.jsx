import "./newMessage.css";
import { X } from "lucide-react";
import { useContext, useState, useEffect } from "react";

import { UserContext } from "../../../../context/userContext.jsx";
import { getCustomerByUserId } from "../../../../connections/noviCustomers.js";
import { createConversation } from "../../../../connections/noviConversations.js";
import { createMessage } from "../../../../connections/noviMessages.js";
import { getOrdersByCustomerId } from "../../../../services/customer/ordersByCustomer.js";

function NewMessage({ onClose, onCreated }) {

    const { user, token } = useContext(UserContext);

    const [errorMessage, setErrorMessage] = useState("");
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        async function fetchOrders() {
            try {
                const customer = await getCustomerByUserId(
                    user.id,
                    token
                );

                const customerOrders = await getOrdersByCustomerId(
                    customer.id,
                    token
                );

                setOrders(customerOrders);

            } catch (error) {
                console.error("Bestellingen ophalen mislukt:", error);
            }
        }

        if (user?.id && token) {
            fetchOrders();
        }

    }, [user?.id, token]);


    async function handleSubmit(event) {
        event.preventDefault();

        const form = event.currentTarget;
        const formData = new FormData(form);

        const subject = formData.get("subject");
        const orderId = formData.get("orderId");
        const messageText = formData.get("message").trim();

        if (!messageText) return;

        try {
            const customer = await getCustomerByUserId(
                user.id,
                token
            );

            const conversationData = {
                customerId: String(customer.id),
                orderId: orderId || null,
                category: subject,
                subject: subject,
                status: "open",
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };

            const createdConversation = await createConversation(
                conversationData,
                token
            );

            const messageData = {
                conversationId: String(createdConversation.id),
                customerId: String(customer.id),
                senderRole: "customer",
                senderId: String(user.id),
                messageText: messageText,
                isRead: false,
                createdAt: new Date().toISOString()
            };

            await createMessage(messageData, token);

            form.reset();

            onCreated(createdConversation);

        } catch (error) {
            setErrorMessage("Bericht versturen mislukt.");
            console.error(error);
        }
    }

    return (
        <div className="new-message-container">

            <div className="new-message-header">

                <p className="new-message-title">
                    NIEUW BERICHT
                </p>

                <button
                    type="button"
                    className="new-message-close-button"
                    onClick={onClose}
                >
                    <X size={20} />
                </button>

            </div>

            <p className="new-message-description">
                WAAR KUNNEN WE JE MEE HELPEN?
            </p>

            <hr className="account-message-container-divider" />

            {errorMessage && <p>{errorMessage}</p>}

            <form
                className="new-message-form"
                onSubmit={handleSubmit}
            >

                <div className="new-message-field">

                    <label htmlFor="subject">
                        ONDERWERP
                    </label>

                    <select
                        id="subject"
                        name="subject"
                        defaultValue=""
                        required
                    >
                        <option value="" disabled>
                            Selecteer een onderwerp
                        </option>

                        <option value="order">
                            Vraag over een bestelling
                        </option>

                        <option value="subscription">
                            Vraag over een inschrijving
                        </option>

                        <option value="return">
                            Retourneren
                        </option>

                        <option value="payment">
                            Betaling
                        </option>

                        <option value="other">
                            Overige vraag
                        </option>

                    </select>

                </div>

                <div className="new-message-field">

                    <label htmlFor="orderId">
                        BESTELLING (OPTIONEEL)
                    </label>

                    <select
                        id="orderId"
                        name="orderId"
                        defaultValue=""
                    >

                        <option value="">
                            Selecteer een bestelling
                        </option>

                        {orders.map((order) => (
                            <option
                                key={order.id}
                                value={order.id}
                            >
                                {order.orderNumber ?? `NTY-${order.id}`}
                            </option>
                        ))}

                    </select>

                </div>

                <div className="new-message-field">

                    <label htmlFor="new-message">
                        JOUW BERICHT
                    </label>

                    <textarea
                        id="new-message"
                        name="message"
                        placeholder="Vertel ons waarmee we je kunnen helpen..."
                        required
                    />

                </div>

                <div className="account-message-reply-bottom">

                    <label
                        className="account-message-reply-attachment"
                        htmlFor="new-message-attachment"
                    >
                        BIJLAGE TOEVOEGEN +
                    </label>

                    <input
                        type="file"
                        id="new-message-attachment"
                        name="attachment"
                        hidden
                        disabled
                    />

                    <button
                        type="submit"
                        className="account-message-reply-submit"
                    >
                        VERSTUUR →
                    </button>

                </div>

            </form>

        </div>
    );
}

export default NewMessage;