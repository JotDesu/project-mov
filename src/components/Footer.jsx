import React from "react";
import { Facebook, Instagram, Twitter } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-neutral-900 text-neutral-400 border-t border-neutral-800">
      <div className="container mx-auto px-6 py-12">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">
              Andi<span className="text-yellow-500">Move</span>
            </h2>
            <p className="text-sm">
              Where every movie tells a story and every story finds its
              audience. Experience cinema like never before.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-white font-semibold mb-4">Navigation</h3>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-yellow-500 cursor-pointer transition">
                Home
              </li>
              <li className="hover:text-yellow-500 cursor-pointer transition">
                Trending
              </li>
              <li className="hover:text-yellow-500 cursor-pointer transition">
                Popular
              </li>
              <li className="hover:text-yellow-500 cursor-pointer transition">
                Top Rated
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-yellow-500 cursor-pointer transition">
                Help Center
              </li>
              <li className="hover:text-yellow-500 cursor-pointer transition">
                Terms of Service
              </li>
              <li className="hover:text-yellow-500 cursor-pointer transition">
                Privacy Policy
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-white font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a
                href="#"
                className="bg-gray-800 p-3 rounded-full hover:bg-yellow-500 hover:text-black transition"
              >
                <Facebook size={18} />
              </a>

              <a
                href="#"
                className="bg-gray-800 p-3 rounded-full hover:bg-yellow-500 hover:text-black transition"
              >
                <Instagram size={18} />
              </a>

              <a
                href="#"
                className="bg-gray-800 p-3 rounded-full hover:bg-yellow-500 hover:text-black transition"
              >
                <Twitter size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-sm">
          © {new Date().getFullYear()} AndiMov. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
