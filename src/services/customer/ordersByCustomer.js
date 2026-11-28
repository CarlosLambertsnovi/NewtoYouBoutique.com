import { getOrders } from "../../connections/noviOrders.js";
import { getOrderItems } from "../../connections/noviOrderItems.js";

export async function getOrdersByCustomerId(customerId, token) {
    const orders = await getOrders(token);

    const customerOrders = orders.filter(
        (order) => String(order.customerId) === String(customerId)
    );

    if (customerOrders.length === 0) {
        return [];
    }

    const orderItems = await getOrderItems(token);

    return customerOrders.map((order) => ({
        ...order,
        items: orderItems.filter(
            (item) => String(item.orderId) === String(order.id)
        ),
    }));
}