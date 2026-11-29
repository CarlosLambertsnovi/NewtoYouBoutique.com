import { createContext, useContext, useState } from "react";

const CartContext = createContext();

function CartProvider({ children }) {
    const [cart, setCart] = useState([]);

    function addToCart(item) {
        setCart((previousCart) => {
            const alreadyInCart = previousCart.some(
                (cartItem) => cartItem.id === item.id
            );

            if (alreadyInCart) return previousCart;

            return [...previousCart, item];
        });
    }

    function removeFromCart(itemId) {
        setCart((previousCart) =>
            previousCart.filter((item) => item.id !== itemId)
        );
    }

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    return useContext(CartContext);
}

export default CartProvider;