// import React, { useState } from 'react'
// import { useParams, useNavigate } from 'react-router-dom'
// import { RxStarFilled } from "react-icons/rx";
// import { Cardshoes } from '../Data/Card';

// const Detail = () => {
//   const [qty, setqty] = useState(1);
//   const [selectedSize, setSelectedSize] = useState(null);
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const findshoes = Cardshoes.find((c) => c.id == id);
//   if (!findshoes) return <div>Not found</div>;

//   const handleAddToCart = () => {
//     if (!selectedSize) {
//       alert("Please select size!");
//       return;
//     }

//     // save item to localStorage (or use context)
//     const cartItem = {
//       id: findshoes.id,
//       name: findshoes.name,
//       price: findshoes.price,
//       size: selectedSize,
//       qty: qty
//     }

//     // get current cart
//     const currentCart = JSON.parse(localStorage.getItem("cart") || "[]");
//     // check if exists
//     const exists = currentCart.find(item => item.id === cartItem.id && item.size === cartItem.size);
//     if (exists) {
//       exists.qty += qty;
//     } else {
//       currentCart.push(cartItem);
//     }

//     localStorage.setItem("cart", JSON.stringify(currentCart));

//     // navigate to AddToCartPage
//     navigate("/add-to-cart");
//   }

//   return (
//     <div className="w-[95%] md:w-[90%] m-auto py-6 md:py-10 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">
//       {/* LEFT: Image */}
//       <div className="flex justify-center">
//         <div className="w-full max-w- aspect-square bg-gray-100 rounded-xl overflow-hidden">
//           <img src={findshoes.image} alt="shoes" className="w-full h-full object-cover"/>
//         </div>
//       </div>

//       {/* RIGHT: Info */}
//       <div>
//         <p className="text-gray-500 text-sm">NO brand</p>
//         <h1 className="text-xl md:text-2xl font-semibold mt-2">{findshoes.name}</h1>

//         <div className="flex items-center gap-1 mt-2">
//           {[1,2,3,4].map(i=> <RxStarFilled key={i} className="text-yellow-400 text-lg md:text-xl"/>)}
//         </div>

//         <h2 className="text-2xl md:text-3xl font-bold mt-4">{findshoes.price}$</h2>

//         {/* Size */}
//         <div className="mt-5">
//           <p className="text-gray-600 mb-2">Size</p>
//           <div className="flex flex-wrap gap-2">
//             {[40,41,42,43,44,45].map(size => (
//               <button
//                 key={size}
//                 onClick={() => setSelectedSize(size)}
//                 className={`border px-4 py-2 rounded transition
//                   ${selectedSize===size ? "bg-black text-white scale-105" : "hover:bg-black hover:text-white"}`}>
//                 {size}
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* QTY */}
//         <div className="flex items-center gap-4 mt-10">
//           <span className="text-gray-600">Quantity :</span>
//           <div className="flex items-center gap-3">
//             <button onClick={() => setqty(prev => Math.max(prev-1,1))} className="bg-gray-300 w-10 h-10 rounded text-2xl">-</button>
//             <span>{qty}</span>
//             <button onClick={() => setqty(prev => prev+1)} className="bg-gray-300 w-10 h-10 rounded text-2xl">+</button>
//           </div>
//         </div>

//         <div className="mt-10 flex gap-3">
//           <button onClick={handleAddToCart} className="bg-black text-white px-6 py-3 rounded w-full">Add to cart</button>
//         </div>

//         <p className="text-gray-500 text-sm mt-4">Free delivery on orders over $30.0</p>
//       </div>
//     </div>
//   )
// }

// export default Detail;

import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { RxStarFilled } from "react-icons/rx";
import { Cardshoes } from '../Data/Card';

const Detail = () => {
  const [qty, setQty] = useState(1);
  const [selectedSize, setSelectedSize] = useState(null);

  const { id } = useParams();
  const navigate = useNavigate();

  const findshoes = Cardshoes.find((c) => c.id == id);
  if (!findshoes) return <div>Not found</div>;

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert("Please select size!");
      return;
    }

    const cartItem = {
      id: findshoes.id,
      name: findshoes.name,
      price: findshoes.price,
      size: selectedSize,
      qty: qty
    }

    // Get current cart
    const currentCart = JSON.parse(localStorage.getItem("cart") || "[]");

    // Check if same product+size exists
    const existingIndex = currentCart.findIndex(item => item.id === cartItem.id && item.size === cartItem.size);
    if (existingIndex >= 0) {
      currentCart[existingIndex].qty += qty; // update qty
    } else {
      currentCart.push(cartItem); // add new item
    }

    // Save updated cart
    localStorage.setItem("cart", JSON.stringify(currentCart));

    // Navigate after updating storage
    navigate("/addcard");
  }

  return (
    <div className="w-[95%] md:w-[90%] m-auto py-6 md:py-10 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">
      {/* LEFT: Image */}
      <div className="flex justify-center">
        <div className="w-full max-w- aspect-square bg-gray-100 rounded-xl overflow-hidden">
          <img src={findshoes.image} alt="shoes" className="w-full h-full object-cover"/>
        </div>
      </div>

      {/* RIGHT: Info */}
      <div>
        <p className="text-gray-500 text-sm">NO brand</p>
        <h1 className="text-xl md:text-2xl font-semibold mt-2">{findshoes.name}</h1>

        <div className="flex items-center gap-1 mt-2">
          {[1,2,3,4].map(i => <RxStarFilled key={i} className="text-yellow-400 text-lg md:text-xl"/>)}
        </div>

        <h2 className="text-2xl md:text-3xl font-bold mt-4">{findshoes.price}$</h2>

        {/* Size */}
        <div className="mt-5">
          <p className="text-gray-600 mb-2">Size</p>
          <div className="flex flex-wrap gap-2">
            {[40,41,42,43,44,45].map(size => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`border px-4 py-2 rounded transition
                  ${selectedSize===size ? "bg-black text-white scale-105" : "hover:bg-black hover:text-white"}`}>
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* QTY */}
        <div className="flex items-center gap-4 mt-10">
          <span className="text-gray-600">Quantity :</span>
          <div className="flex items-center gap-3">
            <button onClick={() => setQty(prev => Math.max(prev-1,1))} className="bg-gray-300 w-10 h-10 rounded text-2xl">-</button>
            <span>{qty}</span>
            <button onClick={() => setQty(prev => prev+1)} className="bg-gray-300 w-10 h-10 rounded text-2xl">+</button>
          </div>
        </div>

        <div className="mt-10 flex gap-3">
          <button onClick={handleAddToCart} className="bg-black text-white px-6 py-3 rounded w-full">Add to cart</button>
        </div>

        <p className="text-gray-500 text-sm mt-4">Free delivery on orders over $30.0</p>
      </div>
    </div>
  )
}

export default Detail;