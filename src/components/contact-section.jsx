'use client';

import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export function ContactSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 border border-blue-200 shadow-md hover:shadow-lg transition">
            <div className="inline-block p-3 bg-blue-600 rounded-lg mb-4">
              <MapPin className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2 text-lg">Address</h3>
            <p className="text-gray-700 text-sm leading-relaxed">
              Khargone Municipal Col.<br />Khargone
            </p>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-8 border border-green-200 shadow-md hover:shadow-lg transition">
            <div className="inline-block p-3 bg-green-600 rounded-lg mb-4">
              <Phone className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2 text-lg">Phone</h3>
            <p className="text-gray-700 text-sm">
              <a href="tel:+917000056675" className="hover:text-green-600 font-semibold">+91 70000 56675</a>
            </p>
            <p className="text-gray-600 text-xs mt-2">Call for quick inquiries</p>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-8 border border-purple-200 shadow-md hover:shadow-lg transition">
            <div className="inline-block p-3 bg-purple-600 rounded-lg mb-4">
              <Mail className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2 text-lg">Email</h3>
            <p className="text-gray-700 text-sm">
              <a href="mailto:dr.vikas@clinic.com" className="hover:text-purple-600 font-semibold">dr.vikas@clinic.com</a>
            </p>
            <p className="text-gray-600 text-xs mt-2">Response within 24 hours</p>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-8 border border-orange-200 shadow-md hover:shadow-lg transition">
            <div className="inline-block p-3 bg-orange-600 rounded-lg mb-4">
              <Clock className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2 text-lg">Hours</h3>
            <p className="text-gray-700 text-sm">
              <span className="font-semibold">Mon-Sat:</span><br />
              10:00 AM - 01:00 PM<br />
              02:00 PM - 08:00 PM<br />
              <span className="font-semibold mt-2 block">Sunday:</span> Closed
            </p>
          </div>
        </div>

<div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-gray-50 rounded-xl p-8 shadow-md border border-gray-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Send us a Message
            </h3>
            <form className="space-y-5">
              <div>
                <label className="block text-gray-700 font-semibold mb-2 text-sm">
                  Full Name *
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition"
                  placeholder="Enter your full name"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2 text-sm">
                  Email Address *
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition"
                  placeholder="your.email@example.com"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2 text-sm">
                  Phone Number
                </label>
                <input
                  type="tel"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition"
                  placeholder="+91 98765 43210"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2 text-sm">
                  Subject *
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition"
                  placeholder="How can we help?"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2 text-sm">
                  Message *
                </label>
                <textarea
                  rows="5"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition resize-none"
                  placeholder="Please tell us more details..."
                  required
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Map & Info */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Our Location
            </h3>
            <div className="bg-gray-300 rounded-xl w-full h-96 flex items-center justify-center shadow-md mb-6">
              <span className="text-gray-600 text-lg">
                📍 Interactive Map Coming Soon
              </span>
            </div>
            <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-bold text-gray-900 mb-3">Quick Info</h4>
              <ul className="space-y-3 text-gray-700 text-sm">
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold">✓</span>
                  <span><strong>Monday-Saturday:</strong><br />10:00 AM - 01:00 PM<br />02:00 PM - 08:00 PM</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold">✓</span>
                  <span><strong>Sunday:</strong> Closed</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold">✓</span>
                  <span><strong>Call:</strong>  +91 70000 56675</span>
                </li>
              
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
