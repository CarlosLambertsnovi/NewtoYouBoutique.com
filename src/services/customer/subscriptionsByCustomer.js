import { getSubscriptions } from "../../connections/noviSubscriptions.js";
import { getSubscriptionItems } from "../../connections/noviSubscriptionItems.js";

export async function getSubscriptionsByCustomerId(customerId, token) {
    const subscriptions = await getSubscriptions(token);

    const customerSubscriptions = subscriptions.filter(
        (subscription) => String(subscription.customerId) === String(customerId)
    );

    if (customerSubscriptions.length === 0) {
        return [];
    }

    const subscriptionItems = await getSubscriptionItems(token);

    return customerSubscriptions.map((subscription) => ({
        ...subscription,
        items: subscriptionItems.filter(
            (item) => String(item.subscriptionId) === String(subscription.id)
        ),
    }));
}