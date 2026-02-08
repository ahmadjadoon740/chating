
import React, { useState } from 'react';
import { X, Minus, Plus, ShoppingBag, ArrowRight, ShieldCheck, Tag } from 'lucide-react';
import { CartItem } from '../types';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
}

const Cart: React.FC<CartProps> = ({ isOpen, onClose, items, onUpdateQuantity, onRemove }) => {
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);

  const subtotal = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + tax - discount;

  const handleApplyPromo = () => {
    if (promoCode.toUpperCase() === 'TECH2026') {
      setDiscount(subtotal * 0.1); // 10% off
    } else {
      alert("Invalid Promo Code");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div 
        className="absolute inset-0 bg-gray-900/60 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />
      
      <div className="relative w-full max-w-lg bg-white shadow-2xl h-full flex flex-col transform transition-transform animate-slide-in">
        <div className="p-8 border-b border-gray-100 flex items-center justify-between bg-white sticky top-0 z-10">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-50 p-2 rounded-lg">
              <ShoppingBag className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h2 className="text-xl font-black text-gray-900 uppercase tracking-tighter">Review Order</h2>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{items.length} Premium Items</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-gray-400" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 space-y-8">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-20">
              <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                <ShoppingBag className="w-12 h-12 text-gray-300" />
              </div>
              <h3 className="text-2xl font-black text-gray-900 uppercase tracking-tight">Cart Empty</h3>
              <p className="text-gray-500 mt-2 max-w-[240px] text-sm leading-relaxed">Your professional suite is currently empty. Explore our 2026 lineup.</p>
              <button 
                onClick={onClose}
                className="mt-8 bg-blue-600 text-white px-10 py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-blue-700 transition-all shadow-xl shadow-blue-200"
              >
                Browse Collection
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {items.map((item) => (
                <div key={item.product.id} className="flex space-x-6 p-4 rounded-2xl bg-gray-50/50 border border-gray-100 group">
                  <div className="w-24 h-24 bg-white rounded-xl overflow-hidden flex-shrink-0 border border-gray-200 shadow-sm">
                    <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div className="flex-1 flex flex-col">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold text-gray-900 text-sm leading-tight mb-1">{item.product.name}</h4>
                        <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">{item.product.category}</p>
                      </div>
                      <button onClick={() => onRemove(item.product.id)} className="p-1.5 hover:bg-white rounded-lg text-gray-300 hover:text-red-500 transition-colors">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-4">
                      <div className="flex items-center space-x-1 border border-gray-200 rounded-lg p-1 bg-white">
                        <button 
                          onClick={() => onUpdateQuantity(item.product.id, -1)}
                          className="w-7 h-7 flex items-center justify-center hover:bg-gray-50 rounded transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center font-black text-xs text-gray-900">{item.quantity}</span>
                        <button 
                          onClick={() => onUpdateQuantity(item.product.id, 1)}
                          className="w-7 h-7 flex items-center justify-center hover:bg-gray-50 rounded transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="font-black text-gray-900 text-sm">${(item.product.price * item.quantity).toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="p-8 border-t border-gray-100 bg-white shadow-[0_-20px_40px_-15px_rgba(0,0,0,0.05)]">
            {/* Promo Code */}
            <div className="mb-8 flex space-x-2">
              <div className="relative flex-1">
                <Tag className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="PROMO CODE" 
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-11 pr-4 text-[10px] font-bold tracking-widest uppercase outline-none focus:ring-2 focus:ring-blue-600 transition-all" 
                />
              </div>
              <button 
                onClick={handleApplyPromo}
                className="bg-gray-900 text-white px-6 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-600 transition-colors"
              >
                Apply
              </button>
            </div>

            <div className="space-y-3 mb-8">
              <div className="flex justify-between text-gray-500 text-xs font-medium">
                <span>SUBTOTAL</span>
                <span className="text-gray-900">${subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-500 text-xs font-medium">
                <span>ESTIMATED TAX (8%)</span>
                <span className="text-gray-900">${tax.toLocaleString()}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-green-600 text-xs font-bold uppercase tracking-widest">
                  <span>DISCOUNT (10% OFF)</span>
                  <span>-${discount.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between text-gray-500 text-xs font-medium">
                <span>SHIPPING</span>
                <span className="text-blue-600 font-bold tracking-widest uppercase">EXPRESS FREE</span>
              </div>
              <div className="flex justify-between text-2xl font-black text-gray-900 pt-6 border-t border-gray-100 mt-4 tracking-tighter">
                <span>TOTAL</span>
                <span>${total.toLocaleString()}</span>
              </div>
            </div>

            <button className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center space-x-3 hover:bg-blue-700 transition-all shadow-2xl shadow-blue-200 active:scale-95 mb-4">
              <ShieldCheck className="w-5 h-5" />
              <span>Secure Checkout</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <p className="text-[9px] text-center text-gray-400 font-medium uppercase tracking-widest">
              Secured with 256-bit SSL encryption
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
