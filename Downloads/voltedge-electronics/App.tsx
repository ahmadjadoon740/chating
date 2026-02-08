
import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import Cart from './components/Cart';
import ShoppingAssistant from './components/ShoppingAssistant';
import { PRODUCTS } from './constants';
import { Product, CartItem, Category } from './types';
// Added ShoppingCart to the lucide-react imports
import { 
  ChevronRight, Zap, ShieldCheck, Truck, Headphones, Search, 
  X, BarChart3, Star, CheckCircle2, Package, Mail, Facebook, 
  Twitter, Instagram, Youtube, Award, ShoppingCart
} from 'lucide-react';

const App: React.FC = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [compareList, setCompareList] = useState<Product[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleAddToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const toggleWishlist = (id: string) => {
    setWishlist(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const toggleCompare = (product: Product) => {
    setCompareList(prev => {
      if (prev.find(p => p.id === product.id)) {
        return prev.filter(p => p.id !== product.id);
      }
      if (prev.length >= 3) {
        alert("You can compare up to 3 products.");
        return prev;
      }
      return [...prev, product];
    });
    if (compareList.length === 0) setIsCompareOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fcfcfd] text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      <Header 
        cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)} 
        wishlistCount={wishlist.length}
        onCartToggle={() => setIsCartOpen(true)}
        onSearchChange={setSearchQuery}
      />

      <main className="flex-1">
        {/* Breadcrumbs */}
        <div className="bg-white border-b border-gray-100 py-3 hidden md:block">
          <div className="container mx-auto px-4 flex items-center space-x-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">
            <span className="hover:text-blue-600 cursor-pointer">Home</span>
            <ChevronRight className="w-3 h-3" />
            <span className="hover:text-blue-600 cursor-pointer">Hardware</span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-gray-900">{selectedCategory}</span>
          </div>
        </div>

        {/* Hero Section - Polished */}
        <section className="relative h-[540px] overflow-hidden bg-gray-900 flex items-center">
          <img 
            src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=1920" 
            alt="Hero Tech" 
            className="absolute inset-0 w-full h-full object-cover opacity-60 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-gray-950/70 to-transparent" />
          
          <div className="container mx-auto px-4 relative z-10 text-white max-w-6xl">
            <div className="flex items-center space-x-3 mb-6">
              <span className="px-3 py-1 bg-blue-600 text-[10px] font-black uppercase tracking-[0.2em] rounded">Enterprise Grade</span>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-400">Launch Series 2026</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black mb-8 leading-[0.9] tracking-tighter">
              BEYOND <br/><span className="text-blue-600">HARDWARE.</span>
            </h1>
            <p className="text-gray-300 text-xl mb-12 max-w-xl leading-relaxed font-medium">
              Precision-engineered electronics for those who define the next generation of professional excellence.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-xs transition-all shadow-2xl shadow-blue-600/30 flex items-center justify-center group">
                Explore The Lineup
                <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="bg-white/5 hover:bg-white/10 backdrop-blur-xl text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-xs transition-all border border-white/20">
                Custom Configurator
              </button>
            </div>
          </div>
        </section>

        {/* Feature Highlights - Refined */}
        <section className="container mx-auto px-4 -mt-16 relative z-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: Truck, title: 'Global Logistics', desc: 'Secure 2-Day Air', color: 'blue' },
              { icon: ShieldCheck, title: 'Elite Shield', desc: '3 Year OEM Warranty', color: 'green' },
              { icon: Award, title: 'Verified Tech', desc: '100% Authentic Gear', color: 'purple' },
              { icon: Zap, title: 'Power Users', desc: 'Trade-in Program', color: 'amber' }
            ].map((f, i) => (
              <div key={i} className="bg-white/80 backdrop-blur-md p-6 rounded-3xl shadow-xl border border-white/50 flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left space-y-4 sm:space-y-0 sm:space-x-4">
                <div className={`p-4 bg-${f.color}-50 rounded-2xl text-${f.color}-600`}>
                  <f.icon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-black text-xs uppercase tracking-widest text-gray-900 mb-1">{f.title}</h4>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Categories & Products */}
        <section className="container mx-auto px-4 py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 space-y-8 md:space-y-0">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-1 bg-blue-600 rounded-full" />
                <span className="text-[10px] font-black text-blue-600 uppercase tracking-[0.3em]">Master Catalog</span>
              </div>
              <h2 className="text-4xl font-black text-gray-900 tracking-tighter uppercase">
                Premier Selections
              </h2>
            </div>
            
            <div className="flex items-center space-x-3 overflow-x-auto pb-4 scrollbar-hide">
              <button 
                onClick={() => setSelectedCategory('All')}
                className={`px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all whitespace-nowrap ${selectedCategory === 'All' ? 'bg-gray-900 text-white shadow-2xl' : 'bg-white text-gray-400 hover:text-gray-900 border border-gray-100'}`}
              >
                All Series
              </button>
              {Object.values(Category).map(cat => (
                <button 
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all whitespace-nowrap ${selectedCategory === cat ? 'bg-gray-900 text-white shadow-2xl' : 'bg-white text-gray-400 hover:text-gray-900 border border-gray-100'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredProducts.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  isWishlisted={wishlist.includes(product.id)}
                  isComparing={!!compareList.find(p => p.id === product.id)}
                  onAddToCart={handleAddToCart}
                  onQuickView={setSelectedProduct}
                  onCompare={toggleCompare}
                  onToggleWishlist={toggleWishlist}
                />
              ))}
            </div>
          ) : (
            <div className="py-32 text-center bg-gray-50 rounded-[40px] border-2 border-dashed border-gray-200">
              <Search className="w-16 h-16 text-gray-200 mx-auto mb-6" />
              <h3 className="text-2xl font-black text-gray-900 uppercase tracking-tight">No Matches Found</h3>
              <p className="text-gray-400 mt-2 max-w-xs mx-auto text-sm leading-relaxed">Adjust your search parameters or explore our different hardware series.</p>
              <button 
                onClick={() => {setSearchQuery(''); setSelectedCategory('All')}}
                className="mt-8 text-blue-600 font-black uppercase tracking-widest text-[10px] hover:underline"
              >
                Reset Filter Context
              </button>
            </div>
          )}
        </section>

        {/* Newsletter - Professional */}
        <section className="bg-gray-950 py-32 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-600/5 -skew-x-12 translate-x-1/2" />
          <div className="container mx-auto px-4 text-center relative z-10">
            <div className="max-w-3xl mx-auto">
              <Mail className="w-12 h-12 text-blue-600 mx-auto mb-8" />
              <h2 className="text-4xl font-black text-white mb-6 uppercase tracking-tight">Join the VoltEdge Network</h2>
              <p className="text-gray-400 text-lg mb-12 font-medium">Be the first to receive exclusive technical briefings, pre-order access, and professional performance benchmarks.</p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-3 max-w-xl mx-auto">
                <input 
                  type="email" 
                  placeholder="BUSINESS EMAIL" 
                  className="flex-1 bg-white/5 border border-white/10 rounded-2xl py-5 px-8 text-white text-[10px] font-bold tracking-[0.2em] uppercase outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white/10 transition-all"
                />
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-[10px] transition-all shadow-2xl shadow-blue-600/20 active:scale-95">
                  Authorize Sync
                </button>
              </div>
              <p className="text-gray-600 text-[10px] font-bold uppercase tracking-widest mt-8">Secure connection verified by VoltEdge Privacy Engine</p>
            </div>
          </div>
        </section>
      </main>

      {/* Professional Footer */}
      <footer className="bg-white border-t border-gray-100 py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-12 mb-20">
            <div className="col-span-2">
              <div className="flex items-center mb-8">
                <Zap className="w-8 h-8 text-blue-600 fill-current" />
                <span className="text-2xl font-black tracking-tighter text-gray-900 ml-2">VOLT<span className="text-blue-600">EDGE</span></span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed max-w-xs mb-8">Providing the architectural backbone for the next generation of creative and professional industries worldwide.</p>
              <div className="flex space-x-4">
                <a href="#" className="p-2 bg-gray-50 rounded-lg text-gray-400 hover:text-blue-600 transition-colors"><Facebook className="w-5 h-5" /></a>
                <a href="#" className="p-2 bg-gray-50 rounded-lg text-gray-400 hover:text-blue-600 transition-colors"><Twitter className="w-5 h-5" /></a>
                <a href="#" className="p-2 bg-gray-50 rounded-lg text-gray-400 hover:text-blue-600 transition-colors"><Instagram className="w-5 h-5" /></a>
                <a href="#" className="p-2 bg-gray-50 rounded-lg text-gray-400 hover:text-blue-600 transition-colors"><Youtube className="w-5 h-5" /></a>
              </div>
            </div>
            <div>
              <h4 className="font-black text-[10px] uppercase tracking-widest text-gray-900 mb-6">Series</h4>
              <ul className="space-y-4 text-sm font-medium text-gray-500">
                <li className="hover:text-blue-600 cursor-pointer transition-colors">Laptops (Z-Series)</li>
                <li className="hover:text-blue-600 cursor-pointer transition-colors">Mobile (N-Series)</li>
                <li className="hover:text-blue-600 cursor-pointer transition-colors">Peripherals</li>
                <li className="hover:text-blue-600 cursor-pointer transition-colors">Workstations</li>
              </ul>
            </div>
            <div>
              <h4 className="font-black text-[10px] uppercase tracking-widest text-gray-900 mb-6">Support</h4>
              <ul className="space-y-4 text-sm font-medium text-gray-500">
                <li className="hover:text-blue-600 cursor-pointer transition-colors">Drivers & BIOS</li>
                <li className="hover:text-blue-600 cursor-pointer transition-colors">Warranty Registry</li>
                <li className="hover:text-blue-600 cursor-pointer transition-colors">Enterprise Portal</li>
                <li className="hover:text-blue-600 cursor-pointer transition-colors">Help Center</li>
              </ul>
            </div>
            <div>
              <h4 className="font-black text-[10px] uppercase tracking-widest text-gray-900 mb-6">Corporate</h4>
              <ul className="space-y-4 text-sm font-medium text-gray-500">
                <li className="hover:text-blue-600 cursor-pointer transition-colors">Global Logistics</li>
                <li className="hover:text-blue-600 cursor-pointer transition-colors">ESG Initiatives</li>
                <li className="hover:text-blue-600 cursor-pointer transition-colors">Investor Relations</li>
                <li className="hover:text-blue-600 cursor-pointer transition-colors">Careers</li>
              </ul>
            </div>
          </div>
          <div className="pt-12 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              © 2026 VoltEdge Global Technologies. All Rights Reserved.
            </p>
            <div className="flex space-x-6 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              <span className="hover:text-blue-600 cursor-pointer">Privacy Matrix</span>
              <span className="hover:text-blue-600 cursor-pointer">Terms of Operation</span>
              <span className="hover:text-blue-600 cursor-pointer">Legal Briefing</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Comparison Drawer */}
      {compareList.length > 0 && isCompareOpen && (
        <div className="fixed bottom-0 left-0 right-0 z-[60] bg-white border-t border-gray-200 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] py-4 px-6 animate-slide-up">
          <div className="container mx-auto flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="flex -space-x-3">
                {compareList.map(p => (
                  <div key={p.id} className="w-12 h-12 rounded-full border-2 border-white bg-white shadow-md overflow-hidden group relative">
                    <img src={p.image} className="w-full h-full object-cover" />
                    <button onClick={() => toggleCompare(p)} className="absolute inset-0 bg-black/60 text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                {Array.from({ length: 3 - compareList.length }).map((_, i) => (
                  <div key={i} className="w-12 h-12 rounded-full border-2 border-dashed border-gray-200 bg-gray-50 flex items-center justify-center">
                    <BarChart3 className="w-4 h-4 text-gray-300" />
                  </div>
                ))}
              </div>
              <div>
                <h4 className="text-xs font-black uppercase tracking-widest text-gray-900">Comparison Engine</h4>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{compareList.length}/3 Items Ready</p>
              </div>
            </div>
            <div className="flex space-x-4">
              <button onClick={() => setCompareList([])} className="text-xs font-bold text-gray-400 uppercase tracking-widest hover:text-gray-900">Clear</button>
              <button className="bg-blue-600 text-white px-8 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all">
                Execute Analysis
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-gray-900/80 backdrop-blur-md" onClick={() => setSelectedProduct(null)} />
          <div className="relative w-full max-w-5xl bg-white rounded-[40px] shadow-2xl overflow-hidden flex flex-col md:flex-row h-full max-h-[90vh] animate-scale-in">
            <button 
              onClick={() => setSelectedProduct(null)}
              className="absolute top-8 right-8 z-10 p-2 bg-gray-50 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-6 h-6 text-gray-400" />
            </button>
            
            <div className="md:w-1/2 bg-gray-50 p-12 flex flex-col justify-center">
              <img src={selectedProduct.image} className="w-full object-contain mix-blend-multiply" />
              <div className="mt-8 grid grid-cols-2 gap-4">
                {selectedProduct.isNew && <div className="bg-blue-600 text-white p-3 rounded-2xl text-center"><p className="text-[10px] font-bold uppercase tracking-widest">Generation</p><p className="font-black text-xs">2026 Series</p></div>}
                <div className="bg-white p-3 rounded-2xl text-center border border-gray-100 shadow-sm"><p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Rating</p><p className="font-black text-xs">{selectedProduct.rating} / 5.0</p></div>
              </div>
            </div>

            <div className="md:w-1/2 p-12 overflow-y-auto">
              <div className="flex items-center space-x-2 mb-4">
                <span className="px-2 py-0.5 bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-widest rounded">{selectedProduct.category}</span>
                <span className={`px-2 py-0.5 text-[10px] font-black uppercase tracking-widest rounded ${selectedProduct.stockStatus === 'In Stock' ? 'bg-green-50 text-green-600' : 'bg-amber-50 text-amber-600'}`}>{selectedProduct.stockStatus}</span>
              </div>
              <h2 className="text-4xl font-black text-gray-900 mb-6 uppercase tracking-tight">{selectedProduct.name}</h2>
              <div className="flex items-center space-x-2 mb-8">
                <div className="flex">
                  {[...Array(5)].map((_, i) => <Star key={i} className={`w-4 h-4 ${i < Math.floor(selectedProduct.rating) ? 'text-yellow-400 fill-current' : 'text-gray-200'}`} />)}
                </div>
                <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">({selectedProduct.reviewCount} Verified Audits)</span>
              </div>
              <p className="text-gray-500 text-lg leading-relaxed mb-10 font-medium">{selectedProduct.description}</p>
              
              <div className="mb-12">
                <h4 className="text-xs font-black uppercase tracking-widest text-gray-900 mb-6 flex items-center">
                  <BarChart3 className="w-4 h-4 mr-2" />
                  Technical Matrix
                </h4>
                <div className="grid grid-cols-1 gap-4">
                  {Object.entries(selectedProduct.specifications).map(([key, val]) => (
                    <div key={key} className="flex justify-between items-center py-3 border-b border-gray-50">
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{key}</span>
                      <span className="text-sm font-black text-gray-900">{val}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="sticky bottom-0 bg-white pt-6 border-t border-gray-100 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Total Unit Price</p>
                  <p className="text-4xl font-black text-gray-900 tracking-tighter">${selectedProduct.price.toLocaleString()}</p>
                </div>
                <button 
                  onClick={() => handleAddToCart(selectedProduct)}
                  className="bg-gray-900 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-2xl shadow-gray-200 hover:bg-blue-600 transition-all flex items-center"
                >
                  <ShoppingCart className="w-5 h-5 mr-3" />
                  Acquire Unit
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Cart 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cartItems} 
        onUpdateQuantity={(id, d) => setCartItems(prev => prev.map(item => item.product.id === id ? {...item, quantity: Math.max(1, item.quantity + d)} : item))}
        onRemove={(id) => setCartItems(prev => prev.filter(i => i.product.id !== id))}
      />
      
      <ShoppingAssistant />
    </div>
  );
};

export default App;
