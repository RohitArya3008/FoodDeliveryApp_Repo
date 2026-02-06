
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './OrderPage.css';

function OrderPage() {
    const [menuItems, setMenuItems] = useState([]);
    const [cart, setCart] = useState([]);
    const API_BASE_URL = 'http://localhost:3001';

    useEffect(() => {
        fetchMenuItems();
        fetchCart();
    }, []);

    const fetchMenuItems = async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/menu`);
            setMenuItems(response.data);
        } catch (error) {
            console.error('Error fetching menu:', error);
        }
    };

    const fetchCart = async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/cart`);
            if (Array.isArray(response.data)) {
                setCart(response.data);
            } else {
                console.error('Error: Cart data from server is not an array:', response.data);
                setCart([]);
            }
        } catch (error) {
            console.error('Error fetching cart:', error);
            setCart([]);
        }
    };

    // const addToCart = async (itemId) => {
    //     const selectedItem = menuItems.find(item => item.id === itemId);
    //     if (selectedItem && selectedItem.spiceLevels && selectedItem.spiceLevels.length > 0) {
    //         const spiceLevel = prompt(`Select spice level for ${selectedItem.name}: ${selectedItem.spiceLevels.join(', ')}`);
    //         if (spiceLevel) {
    //             try {
    //                 const response = await axios.post(`${API_BASE_URL}/cart`, { itemId, quantity: 1, spiceLevel });
    //                 if (Array.isArray(response.data)) {
    //                     setCart(response.data);
    //                 } else {
    //                     console.error('Error: Updated cart data from server is not an array:', response.data);
    //                     fetchCart();
    //                 }
    //             } catch (error) {
    //                 console.error('Error adding to cart:', error);
    //             }
    //         }
    //     } else {
    //         try {
    //             const response = await axios.post(`${API_BASE_URL}/cart`, { itemId, quantity: 1 });
    //             if (Array.isArray(response.data)) {
    //                 setCart(response.data);
    //             } else {
    //                 console.error('Error: Updated cart data from server is not an array:', response.data);
    //                 fetchCart();
    //             }
    //         } catch (error) {
    //             console.error('Error adding to cart:', error);
    //         }
    //     }
    // };
    const addToCart = async (itemId) => {
    const selectedItem = menuItems.find(item => item.id === itemId);
    
   
    const spiceLevel = prompt(
        `Select spice level for ${selectedItem.name}: ${selectedItem.spiceLevels.join(', ')}`, 
        selectedItem.spiceLevels[0]
    );

    if (spiceLevel) {
        try {
            
            const cartItem = { 
                itemId: selectedItem.id, 
                quantity: 1, 
                spiceLevel: spiceLevel 
            };

            
            await axios.post(`${API_BASE_URL}/cart`, cartItem);

          
            fetchCart();
            alert(`${selectedItem.name} added to cart!`);
        } catch (error) {
            console.error('Error adding to cart:', error);
            alert('Could not add item to cart. Is the server running?');
        }
    }
};

    const updateQuantity = async (cartItemId, quantity) => {
        try {
            const response = await axios.patch(`${API_BASE_URL}/cart/${cartItemId}`, { quantity: parseInt(quantity) });
            if (Array.isArray(response.data)) {
                setCart(response.data);
            } else {
                console.error('Error: Updated cart data from server is not an array:', response.data);
                fetchCart();
            }
        } catch (error) {
            console.error('Error updating quantity:', error);
        }
    };

    const updateSpiceLevel = (cartItemId, newSpiceLevel) => {
        const updatedCart = cart.map(item =>
            item.id === cartItemId ? { ...item, spiceLevel: newSpiceLevel } : item
        );
        setCart(updatedCart);
        // In a real application, you would also send this update to the server
        axios.patch(`${API_BASE_URL}/cart/${cartItemId}`, { spiceLevel: newSpiceLevel })
            .catch(error => console.error('Error updating spice level:', error));
    };

    const removeFromCart = async (cartItemId) => {
        try {
            await axios.delete(`${API_BASE_URL}/cart/${cartItemId}`);
            fetchCart();
        } catch (error) {
            console.error('Error removing from cart:', error);
        }
    };

    const calculateTotalPrice = () => {
        return cart.reduce((total, item) => {
            const menuItem = menuItems.find(menuItem => menuItem.id === item.itemId);
            if (menuItem) {
                return total + menuItem.price * item.quantity;
            }
            return total;
        }, 0);
    };

    const handleCheckout = async () => {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Processing your order... 🍕");
    
   
    try {
        for (const item of cart) {
            await axios.delete(`${API_BASE_URL}/cart/${item.id}`);
        }
        setCart([]); // Clear the local state
        alert("Order placed successfully! Your food is on the way.");
    } catch (error) {
        console.error("Checkout failed:", error);
    }
};
    return (
        <div className="order-page">
            <h2>Order Your Delicious Food</h2>
            <div className="menu-items">
                <h3>Menu</h3>
                <ul>
                    {menuItems.map(item => (
                        <li key={item.id}>
                            {item.name} - ₹{item.price}
                            <button onClick={() => addToCart(item.id)}>Add to Cart</button>
                        </li>
                    ))}
                </ul>
            </div>
            <div className="cart">
                <h3>Your Cart</h3>
                {cart.length === 0 ? (
                    <p className="empty-cart">Your cart is empty.</p>
                ) : (
                    <ul>
                        {cart.map(item => {
                            const menuItem = menuItems.find(menuItem => menuItem.id === item.itemId);
                            return menuItem ? (
                                <li key={item.id}>
    {menuItem.name} ({item.spiceLevel || 'No Spice Selected'}) - ₹{menuItem.price} x {item.quantity} = ₹{menuItem.price * item.quantity}
                                    <input
                                        type="number"
                                        value={item.quantity}
                                        min="1"
                                        onChange={(e) => updateQuantity(item.id, e.target.value)}
                                    />
                                    {menuItem.spiceLevels && menuItem.spiceLevels.length > 0 && (
                                        <select
                                            value={item.spiceLevel || ''}
                                            onChange={(e) => updateSpiceLevel(item.id, e.target.value)}
                                        >
                                            <option value="">Select Spice</option>
                                            {menuItem.spiceLevels.map(level => (
                                                <option key={level} value={level}>{level}</option>
                                            ))}
                                        </select>
                                    )}
                                    <button onClick={() => removeFromCart(item.id)}>Remove</button>
                                </li>
                            ) : null;
                        })}
                        <p className="cart-total">Total: ₹{calculateTotalPrice()}</p>
                        {/* <button class="checkout">Checkout</button> */}
                        <button className="checkout" onClick={handleCheckout}>Checkout</button>
                    </ul>
                )}
            </div>
        </div>
    );
}

export default OrderPage;