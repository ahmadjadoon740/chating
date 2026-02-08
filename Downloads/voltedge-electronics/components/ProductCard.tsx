
import React from 'react';
import { Star, ShoppingCart, BarChart3, Eye, Heart } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  isComparing: boolean;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onCompare: (product: Product) => void;
  onToggleWishlist: (id: string) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ 
  product, 
  isWishlisted, 
  isComparing,
  onAddToCart, 
  onQuickView, 
  onCompare,
  onToggleWishlist 
}) => {
  return (
    <div className="group bg-white rounded-2xl border border-gray-100 p-4 transition-all duration-500 hover:shadow-2xl hover:shadow-gray-200/50 flex flex-col h-full relative">
      {/* Top Actions */}
      <div className="absolute top-6 right-6 z-10 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-300">
        <button 
          onClick={() => onToggleWishlist(product.id)}
          className={`p-2 rounded-full shadow-lg transition-colors border ${isWishlisted ? 'bg-red-50 border-red-100 text-red-500' : 'bg-white border-gray-100 text-gray-400 hover:text-red-500'}`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>
        <button 
          onClick={() => onCompare(product)}
          className={`p-2 rounded-full shadow-lg transition-colors border ${isComparing ? 'bg-blue-50 border-blue-100 text-blue-600' : 'bg-white border-gray-100 text-gray-400 hover:text-blue-600'}`}
        >
          <BarChart3 className="w-4 h-4" />
        </button>
        <button 
          onClick={() => onQuickView(product)}
          className="p-2 bg-white border border-gray-100 rounded-full text-gray-400 hover:text-gray-900 shadow-lg transition-colors"
        >
          <Eye className="w-4 h-4" />
        </button>
      </div>

      <div className="relative aspect-[4/3] mb-5 overflow-hidden rounded-xl bg-gray-50 flex items-center justify-center">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        {product.isNew && (
          <span className="absolute top-2 left-2 bg-blue-600 text-white text-[10px] uppercase tracking-widest font-bold px-2.5 py-1 rounded-md shadow-sm">
            NEW 2026
          </span>
        )}
      </div>

      <div className="flex-1 flex flex-col">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-2 py-0.5 rounded">
            {product.category}
          </span>
          <div className="flex items-center space-x-1">
            <Star className="w-3 h-3 text-yellow-400 fill-current" />
            <span className="text-xs font-bold text-gray-900">{product.rating}</span>
            <span className="text-[10px] text-gray-400">({product.reviewCount})</span>
          </div>
        </div>

        <h3 className="font-bold text-gray-900 text-base leading-snug group-hover:text-blue-600 transition-colors cursor-pointer" onClick={() => onQuickView(product)}>
          {product.name}
        </h3>
        
        <div className="mt-2 space-y-1">
          {Object.entries(product.specifications).slice(0, 2).map(([key, val]) => (
            <div key={key} className="flex justify-between text-[11px]">
              <span className="text-gray-400">{key}:</span>
              <span className="text-gray-600 font-medium">{val}</span>
            </div>
          ))}
        </div>

        <div className="mt-4 pt-4 border-t border-gray-50 flex items-center justify-between">
          <div>
            <div className="text-xl font-black text-gray-900">
              ${product.price.toLocaleString()}
            </div>
            <div className={`text-[10px] font-bold mt-0.5 ${product.stockStatus === 'Low Stock' ? 'text-amber-500' : 'text-green-600'}`}>
              • {product.stockStatus}
            </div>
          </div>
          <button
            onClick={() => onAddToCart(product)}
            className="bg-gray-900 text-white px-4 py-2.5 rounded-xl hover:bg-blue-600 transition-all shadow-md active:scale-95 flex items-center space-x-2"
          >
            <ShoppingCart className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-wider">Buy</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
