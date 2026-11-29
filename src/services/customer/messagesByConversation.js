import { getMessages } from "../../connections/noviMessages.js";

export async function getMessagesByConversationId(conversationId, token) {
    const messages = await getMessages(token);

    return messages.filter(
        (message) =>
            String(message.conversationId) === String(conversationId)
    );
}