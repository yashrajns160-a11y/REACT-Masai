import { Link } from 'react-router-dom';
import { House } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-950 border-t border-gray-800 text-gray-400 mt-16">
      <div className="container mx-auto px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Link to="/" className="flex items-center space-x-2 text-white">
          <House className="w-5 h-5 text-orange-400" />
          <span className="text-lg font-extrabold tracking-widest uppercase">
            WDM<span className="text-orange-400">STORE</span>
          </span>
        </Link>

        <div className="flex items-center gap-6 text-sm">
          <Link to="/" className="hover:text-orange-400 transition">
            Products
          </Link>
          <Link to="/cart" className="hover:text-orange-400 transition">
            Cart
          </Link>
          <Link to="/checkout" className="hover:text-orange-400 transition">
            Checkout
          </Link>
        </div>

        <p className="text-xs text-gray-500">
          &copy; {new Date().getFullYear()} WDM STORE. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;