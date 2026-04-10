import React, { useState, useEffect } from 'react';
import Detail from './Detail';

const Addcard = () => {
  const [cart, setCart] = useState([]);

  // Load cart from localStorage
  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart") || "[]");
    setCart(storedCart);
  }, []);

  // Update localStorage when cart changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const handleRemove = (id, size) => {
    const newCart = cart.filter(item => !(item.id === id && item.size === size));
    setCart(newCart);
  }

  const handleQtyChange = (id, size, delta) => {
    const newCart = cart.map(item => {
      if (item.id === id && item.size === size) {
        return { ...item, qty: Math.max(item.qty + delta, 1) };
      }
      return item;
    });
    setCart(newCart);
  }

  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  const handleBuyNow = () => {
    alert(`Total: $${totalPrice}\nProceed to payment!`);
  }

  return (
    <div className="w-[95%] md:w-[85%] m-auto py-10">
      <h1 className="text-3xl font-bold text-center mb-8">Your Cart</h1>

      {cart.length === 0 && <p className="text-center text-gray-500">Cart is empty</p>}

      {cart.map(item => (
        <div key={item.id + item.size} className="flex justify-between items-center bg-gray-100 p-4 rounded mb-4">
          <div>
            <p className="font-semibold">{item.name}</p>
            <p>Size: {item.size}</p>
            <p className="mt-1">Price: ${item.price}</p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => handleQtyChange(item.id, item.size, -1)}
              className="bg-gray-300 w-8 h-8 rounded"
            >-</button>

            <span>{item.qty}</span>

            <button
              onClick={() => handleQtyChange(item.id, item.size, 1)}
              className="bg-gray-300 w-8 h-8 rounded"
            >+</button>

            <button
              onClick={() => handleRemove(item.id, item.size)}
              className="bg-red-500 text-white px-3 py-1 rounded ml-2"
            >
              Remove
            </button>
          </div>

          <p className="font-semibold">${item.price * item.qty}</p>
        </div>
      ))}

      {cart.length > 0 && (
        <div className="mt-6">
          <div className="flex justify-between font-bold text-xl mb-4">
            <span>Total:</span>
            <span>${totalPrice}</span>
          </div>
          <button
            onClick={handleBuyNow}
            className="bg-blue-600 text-white w-full py-3 rounded hover:bg-blue-500"
          >
            Buy Now
          </button>
        </div>
      )}
    </div>
  )
}

export default Addcard;