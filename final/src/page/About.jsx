
import React, { useState } from "react";
import { Cardshoes } from "../Data/Card";
import Card from "../components/Card";
import { Link, useNavigate,NavLink} from "react-router-dom";
import Banner from "../components/Banner";
const About = () => {

  return (
   <main className="min-h-screen bg-gray-50">
      <section className="w-[90%] md:w-[80%] m-auto py-16">
        {/* Title */}
        <h1 className="text-4xl font-bold text-center mb-6">About Our Shoes</h1>
        
        {/* Description */}
        <p className="text-center text-gray-700 mb-10">
          Welcome to our shoe store! We provide the latest and most comfortable shoes for all your needs. 
          Whether you are looking for running shoes, casual sneakers, or sports shoes, we have something 
          perfect for you. Quality, comfort, and style are our top priorities.
        </p>

        {/* Image + text section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center mb-10">
          <img 
            src="https://i.pinimg.com/1200x/c1/59/88/c15988ebca1148383adef4a2e174b10e.jpg" 
            alt="Shoes Collection"
            className="w-full h-100 object-cover rounded-xl shadow-lg"
          />
          <div>
            <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
            <p className="text-gray-700">
              We aim to bring high-quality, stylish shoes to every customer. Our collection is carefully 
              selected to combine comfort, durability, and modern design. We believe shoes are not just 
              accessories—they are a part of your lifestyle.
            </p>
          </div>
        </div>

        {/* Features section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-bold mb-2">Quality Materials</h3>
            <p className="text-gray-600">We use premium materials for maximum comfort and durability.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-bold mb-2">Modern Designs</h3>
            <p className="text-gray-600">Our shoes follow the latest trends and timeless styles.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-bold mb-2">Customer Satisfaction</h3>
            <p className="text-gray-600">We prioritize our customers and offer excellent support.</p>
          </div>
        </div>
      </section>
    </main>
  )
}

export default About
