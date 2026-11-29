import "./accountMessages.css";
import { useContext, useEffect, useState } from "react";
import NewMessage from "./newMessage/newMessage.jsx";

import { UserContext } from "../../../context/userContext.jsx";
import { getCustomerByUserId } from "../../../connections/noviCustomers.js";
import { getConversationsByCustomerId } from "../../../services/customer/conversationsByCustomer.js";
import { getMessagesByConversationId } from "../../../services/customer/messagesByConversation.js";
import { createMessage } from "../../../connections/noviMessages.js";

function AccountMessages() {

    const { user, token } = useContext(UserContext);

    const [conversations, setConversations] = useState([]);
    const [messages, setMessages] = useState([]);
    const [selectedConversation, setSelectedConversation] = useState(null);
    const [isNewMessage, setIsNewMessage] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    useEffect(() => {

        async function fetchConversations() {
            try {
                const customer = await getCustomerByUserId(
                    user.id,
                    token
                );

                const conversationData = await getConversationsByCustomerId(
                    customer.id,
                    token
                );

                setConversations(conversationData);

            } catch (error) {
                setErrorMessage("Gesprekken ophalen mislukt.");
                console.error(error);
            }
        }

        if (user?.id && token) {
            fetchConversations();
        }

    }, [user, token]);

    useEffect(() => {

        let ignore = false;

        async function fetchMessages() {
            try {
                const messageData = await getMessagesByConversationId(
                    selectedConversation.id,
                    token
                );

                if (!ignore) {
                    setMessages(messageData);
                }

            } catch (error) {
                if (!ignore) {
                    setErrorMessage("Berichten ophalen mislukt.");
                }

                console.error(error);
            }
        }

        if (selectedConversation && token) {
            fetchMessages();
        }

        return () => {
            ignore = true;
        };

    }, [selectedConversation, token]);

    function selectConversation(conversation) {
        setMessages([]);
        setErrorMessage("");
        setSelectedConversation(conversation);
        setIsNewMessage(false);
    }

    async function handleReply(event) {
        event.preventDefault();

        const form = event.currentTarget;
        const formData = new FormData(form);
        const messageText = formData.get("message").trim();

        if (!messageText) return;

        const messageData = {
            conversationId: String(selectedConversation.id),
            customerId: String(selectedConversation.customerId),
            partnerId: selectedConversation.partnerId,
            orderId: selectedConversation.orderId,
            subscriptionId: selectedConversation.subscriptionId,
            senderRole: "customer",
            senderId: String(user.id),
            messageText: messageText,
            isRead: false,
            createdAt: new Date().toISOString()
        };

        try {
            await createMessage(messageData, token);

            const updatedMessages = await getMessagesByConversationId(
                selectedConversation.id,
                token
            );

            setMessages(updatedMessages);

            form.reset();

        } catch (error) {
            setErrorMessage("Bericht versturen mislukt.");
            console.error(error);
        }
    }

    return (
        <>
            <p className="account-description">
                BEKIJK JE BERICHTEN EN NEEM CONTACT OP MET NEW TO YOU
            </p>

            {errorMessage && <p>{errorMessage}</p>}

            <div className="account-messages-container">

                <div className="account-inbox-container">

                    <div className="account-inbox-container-row">

                        <p className="account-inbox-subtitle">
                            INBOX
                        </p>

                        <p className="account-inbox-unread-label">
                            {conversations.length} GESPREKKEN
                        </p>

                    </div>

                    <button
                        type="button"
                        className="account-new-message-button"
                        onClick={() => setIsNewMessage(true)}
                    >
                        NIEUW BERICHT +
                    </button>

                    <input
                        type="text"
                        placeholder="ZOEK OP ORDER OF ONDERWERP"
                        className="account-inbox-input"
                        disabled
                    />

                    {conversations.map((conversation) => (

                        <div
                            key={conversation.id}
                            className="account-inbox-message-item-container"
                            onClick={() => selectConversation(conversation)}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(event) => {
                                if (event.key === "Enter" || event.key === " ") {
                                    event.preventDefault();
                                    selectConversation(conversation);
                                }
                            }}
                        >

                            <p className="account-inbox-message-item-initials">
                                NTY
                            </p>

                            <div className="account-inbox-message-item-column">

                                <p className="account-inbox-message-item-name">
                                    NEW TO YOU
                                </p>

                                <p className="account-inbox-message-item-details">
                                    {conversation.orderId &&
                                        `ORDER #${conversation.orderId} — `
                                    }

                                    {conversation.subject}
                                </p>

                                <p className="account-inbox-message-item-subject">
                                    {conversation.category}
                                </p>

                                <p className="account-inbox-message-item-status">
                                    {conversation.status}
                                </p>

                            </div>

                        </div>

                    ))}

                </div>

                <div className="account-message-container">

                    {isNewMessage ? (

                        <NewMessage
                            onClose={() => setIsNewMessage(false)}
                        />

                    ) : selectedConversation ? (

                        <>
                            <div className="account-message-container-row">

                                <p className="account-message-name">
                                    NEW TO YOU
                                </p>

                                <p className="account-message-status">
                                    {selectedConversation.status}
                                </p>

                            </div>

                            <p className="account-message-details">
                                {selectedConversation.subject}
                            </p>

                            <hr className="account-message-container-divider" />

                            {messages.map((message) => (

                                <div
                                    key={message.id}
                                    className={
                                        message.senderRole === "customer"
                                            ? "account-message-container-customer"
                                            : "account-message-container-support"
                                    }
                                >

                                    <p
                                        className={
                                            message.senderRole === "customer"
                                                ? "account-message-container-customer-details"
                                                : "account-message-container-support-details"
                                        }
                                    >

                                        {message.senderRole === "customer"
                                            ? "JIJ"
                                            : "NEW TO YOU"
                                        }

                                        {" · "}

                                        {new Date(message.createdAt)
                                            .toLocaleTimeString("nl-NL", {
                                                hour: "2-digit",
                                                minute: "2-digit"
                                            })
                                        }

                                    </p>

                                    <p
                                        className={
                                            message.senderRole === "customer"
                                                ? "account-message-container-customer-message"
                                                : "account-message-container-support-message"
                                        }
                                    >
                                        {message.messageText}
                                    </p>

                                </div>

                            ))}

                            <div className="account-message-reply-container">

                                <form
                                    className="account-message-reply-form"
                                    onSubmit={handleReply}
                                >

                                    <label
                                        className="account-message-reply-label"
                                        htmlFor="account-message-reply-textarea"
                                    >
                                        JOUW BERICHT
                                    </label>

                                    <textarea
                                        className="account-message-reply-textarea"
                                        id="account-message-reply-textarea"
                                        name="message"
                                        placeholder="Schrijf een bericht aan New To You..."
                                        required
                                    />

                                    <div className="account-message-reply-bottom">

                                        <label
                                            className="account-message-reply-attachment"
                                            htmlFor="account-message-reply-file"
                                        >
                                            BIJLAGE TOEVOEGEN +
                                        </label>

                                        <input
                                            type="file"
                                            id="account-message-reply-file"
                                            name="attachment"
                                            hidden
                                            disabled
                                        />

                                        <button
                                            className="account-message-reply-submit"
                                            type="submit"
                                        >
                                            VERSTUUR →
                                        </button>

                                    </div>

                                </form>

                            </div>
                        </>

                    ) : (

                        <p>Selecteer een gesprek.</p>

                    )}

                </div>

            </div>
        </>
    );
}

export default AccountMessages;