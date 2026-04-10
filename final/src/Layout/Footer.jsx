import React from 'react'
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md";
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-[#0b1a2b] text-gray-300 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">

        {/* Logo + Info */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-white p-2 rounded-lg">
             <img className='w-10 h-10' src="https://i.pinimg.com/1200x/93/cf/ee/93cfee647720efbc623d094f069bd991.jpg" alt="" />
            </div>
            <h2 className="text-white text-xl font-semibold">Shoes</h2>
          </div>

          <p className="text-sm mb-4">
            Empowering learners worldwide with high-quality online courses.
            Learn new skills, advance your career, and achieve your goals.
          </p>

          <div className="space-y-2 text-sm">
            <p className="flex items-center gap-2">
              <MdEmail /> phannya11@gmail.com
            </p>
            <p className="flex items-center gap-2">
              <MdPhone /> +(855) 972292792
            </p>
            <p className="flex items-center gap-2">
              <MdLocationOn /><Link> https://www.google.com/ETEC+Center</Link>
            </p>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>About Us</li>
            <li>Courses</li>
            <li>Instructors</li>
            <li>Pricing</li>
            <li>Blog</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h3 className="text-white font-semibold mb-4">Categories</h3>
          <ul className="space-y-2 text-sm">
            <li>Web Development</li>
            <li>Mobile Development</li>
            <li>Data Science</li>
            <li>Design</li>
            <li>Business</li>
            <li>Marketing</li>
          </ul>
        </div>

        {/* Support + Newsletter */}
        <div>
          <h3 className="text-white font-semibold mb-4">Support</h3>
          <ul className="space-y-2 text-sm mb-6">
            <li>Help Center</li>
            <li>Terms of Service</li>
            <li>Privacy Policy</li>
            <li>Refund Policy</li>
            <li>FAQ</li>
            <li>Career</li>
          </ul>

          <h4 className="text-white mb-2">Subscribe to Newsletter</h4>
          <div className="flex">
            <input
              type="email"
              placeholder="Your email"
              className="px-3 py-2 w-full bg-[#1c2b3a] text-sm rounded-l-md outline-none"
            />
            <button className="bg-blue-600 px-4 py-2 rounded-r-md text-white text-sm">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-700 mt-10 pt-6 px-6 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">

        <p className="text-sm mb-4 md:mb-0">
          © 2024 LearnHub. All rights reserved.
        </p>

        {/* Social Icons */}
        <div className="flex gap-4 text-gray-400">
          <FaFacebookF />
          <FaTwitter />
          <FaInstagram />
          <FaLinkedinIn />
          <FaYoutube />
        </div>

        {/* Payment */}
        <div className="flex gap-2 mt-4 md:mt-0 text-sm">
          <span>We Accept:</span>
          <span className="bg-gray-700 px-2 py-1 rounded">VISA</span>
          <span className="bg-gray-700 px-2 py-1 rounded">MC</span>
          <span className="bg-gray-700 px-2 py-1 rounded">AMEX</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
