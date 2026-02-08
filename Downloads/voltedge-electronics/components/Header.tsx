
import React from 'react';
import { ShoppingCart, Search, User, Zap, Menu, Heart, Globe, ChevronDown } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  wishlistCount: number;
  onCartToggle: () => void;
  onSearchChange: (query: string) => void;
}

const Header: React.FC<HeaderProps> = ({ cartCount, wishlistCount, onCartToggle, onSearchChange }) => {
  return (
    <div className="w-full">
      {/* Top Utility Bar */}
      <div className="bg-gray-900 text-white py-1.5 text-[11px] font-medium hidden sm:block">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex space-x-4">
            <span className="flex items-center hover:text-blue-400 cursor-pointer transition-colors">
              <Globe className="w-3 h-3 mr-1" />
              English (US) <ChevronDown className="w-3 h-3 ml-0.5" />
            </span>
            <span className="hover:text-blue-400 cursor-pointer transition-colors">USD $ <ChevronDown className="w-3 h-3 inline ml-0.5" /></span>
          </div>
          <div className="flex space-x-4">
            <span className="hover:text-blue-400 cursor-pointer transition-colors">Order Tracking</span>
            <span className="hover:text-blue-400 cursor-pointer transition-colors">Store Locator</span>
            <span className="hover:text-blue-400 cursor-pointer transition-colors font-bold text-blue-400">VoltEdge Business</span>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 w-full glass-morphism border-b border-gray-200">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <button className="lg:hidden p-2 hover:bg-gray-100 rounded-full transition-colors">
              <Menu className="w-6 h-6 text-gray-700" />
            </button>
            <div className="flex items-center cursor-pointer group">
              <Zap className="w-9 h-9 text-blue-600 fill-current group-hover:scale-110 transition-transform" />
              <span className="text-2xl font-black tracking-tighter text-gray-900 ml-2">VOLT<span className="text-blue-600">EDGE</span></span>
            </div>
            
            {/* Desktop Nav */}
            <nav className="hidden lg:flex space-x-6 text-sm font-bold text-gray-600">
              <a href="#" className="hover:text-blue-600 border-b-2 border-transparent hover:border-blue-600 pb-1 transition-all">Laptops</a>
              <a href="#" className="hover:text-blue-600 border-b-2 border-transparent hover:border-blue-600 pb-1 transition-all">Mobile</a>
              <a href="#" className="hover:text-blue-600 border-b-2 border-transparent hover:border-blue-600 pb-1 transition-all">Components</a>
              <a href="#" className="hover:text-blue-600 border-b-2 border-transparent hover:border-blue-600 pb-1 transition-all">Support</a>
            </nav>
          </div>

          <div className="hidden md:flex flex-1 max-w-lg mx-12">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search premium hardware..."
                className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2.5 pl-11 pr-4 focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-sm outline-none"
                onChange={(e) => onSearchChange(e.target.value)}
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            </div>
          </div>

          <div className="flex items-center space-x-2 sm:space-x-5">
            <button className="hidden sm:flex p-2 hover:bg-gray-100 rounded-full transition-colors relative">
              <Heart className="w-6 h-6 text-gray-700" />
              {wishlistCount > 0 && (
                <span className="absolute -top-0 -right-0 bg-red-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full border border-white">
                  {wishlistCount}
                </span>
              )}
            </button>
            <button className="hidden sm:flex p-2 hover:bg-gray-100 rounded-full transition-colors">
              <User className="w-6 h-6 text-gray-700" />
            </button>
            <button 
              onClick={onCartToggle}
              className="relative p-2 bg-gray-900 text-white rounded-xl hover:bg-blue-600 transition-all shadow-md flex items-center space-x-2 px-3 sm:px-4"
            >
              <ShoppingCart className="w-5 h-5" />
              <span className="hidden sm:block text-xs font-bold">${cartCount > 0 ? 'Bag' : 'Empty'}</span>
              {cartCount > 0 && (
                <span className="bg-blue-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-md">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>
    </div>
  );
};

export default Header;
