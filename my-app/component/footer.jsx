// components/Footer.js
import {
  FaInstagram,
  FaFacebookF,
  FaXTwitter,
} from 'react-icons/fa6';

export default function Footer() {
  return (
    <footer className="bg-[#0C0C0D] text-white px-6 py-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 text-sm">
        {/* Logo & Description */}
        <div>
          <h2 className="text-xl font-semibold mb-2 text-green-400">Crypgo</h2>
          <p className="text-gray-400 mb-4">
            Transform your crypto business with Crypgo — a Framer template for startups and blockchain services.
          </p>
          <div className="flex gap-4">
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaXTwitter /></a>
          </div>
        </div>

        {/* Links */}
        <div>
          <h3 className="font-medium mb-2">Links</h3>
          <ul className="space-y-1 text-gray-400">
            <li><a href="#">Features</a></li>
            <li><a href="#">Benefits</a></li>
            <li><a href="#">Services</a></li>
            <li><a href="#">Why Crypgo</a></li>
            <li><a href="#">FAQs</a></li>
          </ul>
        </div>

        {/* Other Pages */}
        <div>
          <h3 className="font-medium mb-2">Other Pages</h3>
          <ul className="space-y-1 text-gray-400">
            <li><a href="#">Error 404</a></li>
            <li><a href="#">Terms & Conditions</a></li>
            <li><a href="#">Privacy Policy</a></li>
          </ul>
        </div>

        {/* Download Buttons */}
        <div>
          <h3 className="font-medium mb-3">Download app</h3>
          <div className="space-y-3">
            <a href="#">
              <img src="/google-play-badge.png" alt="Google Play" className="w-32" />
            </a>
            <a href="#">
              <img src="/app-store-badge.png" alt="App Store" className="w-32" />
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-800 mt-10 pt-6 text-center text-xs text-gray-600">
        &copy;2025 Crypgo. All rights reserved.
      </div>
    </footer>
  );
}
