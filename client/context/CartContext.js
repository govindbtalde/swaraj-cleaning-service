'use client';
import { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
    const [cart, setCart] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isBookModalOpen, setIsBookModalOpen] = useState(false);

    const addToCart = (item) => {
        setCart((prev) => {
            const existing = prev.find((i) => i.key === item.key);
            if (existing) {
                return prev.map((i) => (i.key === item.key ? { ...i, qty: i.qty + 1 } : i));
            }
            return [...prev, { ...item, qty: 1 }];
        });
        setIsCartOpen(true);
    };

    const updateQty = (key, delta) => {
        setCart((prev) =>
            prev
                .map((item) => (item.key === key ? { ...item, qty: item.qty + delta } : item))
                .filter((item) => item.qty > 0)
        );
    };

    const clearCart = () => setCart([]);

    const totalAmount = cart.reduce((sum, item) => sum + Number(item.price) * item.qty, 0);
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);

    return (
        <CartContext.Provider
            value={{
                cart,
                addToCart,
                updateQty,
                clearCart,
                totalAmount,
                totalCount,
                isCartOpen,
                setIsCartOpen,
                isBookModalOpen,
                setIsBookModalOpen,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export const useCart = () => useContext(CartContext);
