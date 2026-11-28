import { getConversations } from "../../connections/noviConversations.js";

export async function getConversationsByCustomerId(customerId, token) {
    const conversations = await getConversations(token);

    return conversations.filter(
        (conversation) =>
            String(conversation.customerId) === String(customerId)
    );
}