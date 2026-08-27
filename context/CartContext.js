"use client";

import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
    const [cart, setCart] = useState([]);

    useEffect(() => {
        const savedCart = localStorage.getItem("lune-cart");

        if (savedCart) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setCart(JSON.parse(savedCart));
        }
    }, []);

    useEffect(() => {
        localStorage.setItem("lune-cart", JSON.stringify(cart));
    }, [cart]);

    function addToCart(product, size, color, quantity = 1) {
        setCart((currentCart) => {
            const existingItem = currentCart.find(
                (item) =>
                    item.product.id === product.id &&
                    item.size === size &&
                    item.color === color
            );

            if (existingItem) {
                return currentCart.map((item) =>
                    item.product.id === product.id &&
                        item.size === size &&
                        item.color === color
                        ? {
                            ...item,
                            quantity: item.quantity + quantity,
                        }
                        : item
                );
            }

            return [
                ...currentCart,
                {
                    id: `${product.id}-${size}-${color}`,
                    product,
                    size,
                    color,
                    quantity,
                },
            ];
        });
    }

    function removeFromCart(itemId) {
        setCart((currentCart) =>
            currentCart.filter((item) => item.id !== itemId)
        );
    }

    function updateQuantity(itemId, quantity) {
        if (quantity < 1) {
            removeFromCart(itemId);
            return;
        }

        setCart((currentCart) =>
            currentCart.map((item) =>
                item.id === itemId
                    ? {
                        ...item,
                        quantity,
                    }
                    : item
            )
        );
    }

    function clearCart() {
        setCart([]);
    }

    const cartCount = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const cartTotal = cart.reduce(
        (total, item) =>
            total + item.product.price * item.quantity,
        0
    );

    return (
        <CartContext.Provider
            value={{
                cart,
                addToCart,
                removeFromCart,
                updateQuantity,
                clearCart,
                cartCount,
                cartTotal,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    return useContext(CartContext);
}