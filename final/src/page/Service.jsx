import React from "react";

const Services = () => {
  const services = [
    {
      title: "Premium Shoes Collection",
      description: "We provide a wide range of high-quality shoes for men, women, and kids.",
      icon: "👟",
    },
    {
      title: "Free Delivery",
      description: "Free delivery on orders over $30. Fast and reliable shipping.",
      icon: "🚚",
    },
    {
      title: "24/7 Customer Support",
      description: "We are here to help you anytime via chat, email, or phone.",
      icon: "📞",
    },
    {
      title: "Shoe Customization",
      description: "Personalize your shoes with colors, materials, and designs you love.",
      icon: "🎨",
    },
  ];

  return (
    <div className="w-[95%] md:w-[80%] m-auto py-10">
      {/* Page Title */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold">Our Services</h1>
        <p className="text-gray-500 mt-2">Everything you need for the perfect shoes experience.</p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-gray-100 p-6 rounded-xl hover:shadow-lg transition duration-300 text-center"
          >
            <div className="text-5xl mb-4">{service.icon}</div>
            <h2 className="text-xl font-semibold mb-2">{service.title}</h2>
            <p className="text-gray-600">{service.description}</p>
          </div>
        ))}
      </div>

      {/* About Section */}
      <div className="mt-16 text-center">
        <h2 className="text-3xl font-bold mb-4">About Our Shoe Shop</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          At Shoes Shop, we are dedicated to bringing you the best footwear experience. 
          From premium materials to modern designs, our collection is crafted for style, comfort, 
          and durability. Our team is always ready to provide you with support, guidance, and 
          personalized services.
        </p>
      </div>
    </div>
  );
};

export default Services;