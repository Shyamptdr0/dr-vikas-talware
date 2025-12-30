'use client';

import { Facebook, Instagram, Linkedin, Twitter, MapPin, Phone, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-gray-300">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand & About */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">Dr</span>
              </div>
              <span className="text-white font-bold text-xl">Dr. Vikas Talware</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Pediatrician specializing in allergy and pediatric care. Dr. Vikas Talware Clinic provides comprehensive diagnosis, immunotherapy, and personalized treatment for children and adults at Khargone.
            </p>
            <div className="flex space-x-3">
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors duration-300 hover:scale-110 transform">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-pink-600 transition-colors duration-300 hover:scale-110 transform">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-500 transition-colors duration-300 hover:scale-110 transform">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-400 transition-colors duration-300 hover:scale-110 transform">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-5 text-lg">Navigation</h4>
            <ul className="space-y-3">
              <li>
                <a href="/" className="text-gray-400 hover:text-blue-400 transition-colors text-sm font-medium">
                  Home
                </a>
              </li>
              <li>
                <a href="/about" className="text-gray-400 hover:text-blue-400 transition-colors text-sm font-medium">
                  About Us
                </a>
              </li>
              <li>
                <a href="/services" className="text-gray-400 hover:text-blue-400 transition-colors text-sm font-medium">
                  Services
                </a>
              </li>
              <li>
                <a href="/conditions" className="text-gray-400 hover:text-blue-400 transition-colors text-sm font-medium">
                  Conditions
                </a>
              </li>
              <li>
                <a href="/contact" className="text-gray-400 hover:text-blue-400 transition-colors text-sm font-medium">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold mb-5 text-lg">Services</h4>
            <ul className="space-y-3">
              <li>
                <a href="/services" className="text-gray-400 hover:text-blue-400 transition-colors text-sm font-medium">
                  Skin Prick Testing
                </a>
              </li>
              <li>
                <a href="/services" className="text-gray-400 hover:text-blue-400 transition-colors text-sm font-medium">
                  Immunotherapy
                </a>
              </li>
              <li>
                <a href="/services" className="text-gray-400 hover:text-blue-400 transition-colors text-sm font-medium">
                  Spirometry
                </a>
              </li>
              <li>
                <a href="/services" className="text-gray-400 hover:text-blue-400 transition-colors text-sm font-medium">
                  CRD Testing
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold mb-5 text-lg">Contact</h4>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <Phone className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
                <a href="tel:+917000056675" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">
                  +91 70000 56675
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
                <a href="mailto:dr.vikas@clinic.com" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">
                  dr.vikas@clinic.com
                </a>
              </li>
              <li className="flex gap-3">
                <MapPin className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm">
                  Khargone Municipal Col.<br />Khargone
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 my-8"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-sm font-medium">
            &copy; 2025 Dr. Vikas Talware Medical Clinic. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-6 md:gap-8 text-sm">
            <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors font-medium">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors font-medium">
              Terms of Service
            </a>
            <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors font-medium">
              Disclaimer
            </a>
          </div>
        </div>
      </div>

      {/* Top Border Accent */}
      <div className="h-1 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600"></div>
    </footer>
  );
}
