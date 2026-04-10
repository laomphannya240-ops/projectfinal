import React from "react";

const Contact = () => {
  return (
    <div className="w-[95%] md:w-[90%] m-auto py-10">

      {/* Title */}
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold">Contact Us</h1>
        <p className="text-gray-500 mt-2">
          Send message directly to our email 📩
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

        {/* LEFT */}
        <div className="space-y-6">
          <div className="bg-gray-100 p-6 rounded-xl">
            <h2 className="font-semibold">📍 Address</h2>
            <p className="text-gray-600">Phnom Penh, Cambodia</p>
          </div>

          <div className="bg-gray-100 p-6 rounded-xl">
            <h2 className="font-semibold">📧 Email</h2>
            <p className="text-gray-600">laomphannya240@gmail.com</p>
          </div>

          <div className="bg-gray-100 p-6 rounded-xl">
            <h2 className="font-semibold">📞 Phone</h2>
            <p className="text-gray-600">+855 972292792</p>
          </div>
        </div>

        {/* RIGHT FORM */}
        <form
          action="https://formspree.io/f/mqegowrw"
          method="POST"
          className="bg-gray-100 p-6 rounded-xl space-y-4"
        >
          <h2 className="text-xl font-semibold">Send Message</h2>

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className="w-full p-3 border rounded"
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            className="w-full p-3 border rounded"
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            className="w-full p-3 border rounded"
          />

          <textarea
            name="message"
            placeholder="Message"
            rows="5"
            required
            className="w-full p-3 border rounded"
          ></textarea>

          <button
            type="submit"
            className="bg-black text-white w-full py-3 rounded hover:bg-gray-800"
          >
            Send Message
          </button>
        </form>
      </div>

      {/* Bottom */}
      <div className="mt-12 bg-black text-white p-8 rounded-xl text-center">
        <h2 className="text-2xl font-semibold">👟 Shoes Shop</h2>
        <p className="text-gray-300 mt-2">
          Thank you for contacting us!
        </p>
      </div>

    </div>
  );
};

export default Contact;