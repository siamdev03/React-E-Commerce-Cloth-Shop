import { Facebook, Instagram, Twitter, Youtube, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-20">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <h2 className="text-2xl font-black tracking-tighter text-black">THREAD & CO.</h2>
            <p className="text-gray-500 text-sm leading-relaxed">
              Redefining modern essentials with a focus on quality, sustainability, and timeless design. Join our journey toward a more conscious wardrobe.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-white rounded-full shadow-sm hover:bg-black hover:text-white transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="p-2 bg-white rounded-full shadow-sm hover:bg-black hover:text-white transition-all">
                <Facebook size={18} />
              </a>
              <a href="#" className="p-2 bg-white rounded-full shadow-sm hover:bg-black hover:text-white transition-all">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-6">Shop</h4>
            <ul className="space-y-4 text-sm text-gray-600">
              <li><a href="#" className="hover:text-black transition-colors">All Collections</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Summer Essentials</a></li>
              <li><a href="#" className="hover:text-black transition-colors">New Arrivals</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Sustainability</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-6">Support</h4>
            <ul className="space-y-4 text-sm text-gray-600">
              <li><a href="#" className="hover:text-black transition-colors">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Returns & Exchanges</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Size Guide</a></li>
              <li><a href="#" className="hover:text-black transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="space-y-6">
            <h4 className="font-bold text-sm uppercase tracking-widest">Newsletter</h4>
            <p className="text-sm text-gray-500">Subscribe to receive updates, access to exclusive deals, and more.</p>
            <div className="flex flex-col space-y-3">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-white border-none rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-black shadow-sm"
              />
              <button className="bg-black text-white py-3 rounded-xl font-bold text-sm hover:bg-gray-800 transition-all">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 mt-16 pt-8 flex flex-col md:row justify-between items-center gap-4">
          <p className="text-xs text-gray-400">
            © {currentYear} Thread & Co. Designed by Creative Studio. All rights reserved.
          </p>
          <div className="flex items-center space-x-6 text-xs text-gray-400">
            <a href="#" className="hover:text-black">Privacy Policy</a>
            <a href="#" className="hover:text-black">Terms of Service</a>
            <div className="flex items-center gap-2 ml-4">
              <div className="w-8 h-5 bg-gray-200 rounded-sm" title="Visa"></div>
              <div className="w-8 h-5 bg-gray-200 rounded-sm" title="Mastercard"></div>
              <div className="w-8 h-5 bg-gray-200 rounded-sm" title="Apple Pay"></div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;