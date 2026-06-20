import React, { useState } from 'react';
import { ShoppingBag, Search, User, Menu, ChevronRight, ChevronDown, Star, ArrowLeft, Plus, Minus, Trash2, X, ShieldCheck, Zap, Lock } from 'lucide-react';

// --- VISUAL CATEGORY DATA ---
const SPORT_CATEGORIES = [
  { name: 'CRICKET', image: 'https://images.unsplash.com/photo-1593787406536-3676a152d9cb?w=500&q=80' },
  { name: 'BADMINTON', image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=500&q=80' },
  { name: 'FOOTBALL', image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=500&q=80' },
  { name: 'VOLLEYBALL', image: 'https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=500&q=80' },
  { name: 'FOOTWEAR', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80' },
  { name: 'ACCESSORIES', image: 'https://images.unsplash.com/photo-1556316918-880f9e893822?w=500&q=80' }
];

// --- SUB CATEGORY MAPPINGS ---
const SUB_CATEGORIES = {
  'CRICKET': ['All', 'Bats', 'Balls', 'Pads', 'Gloves', 'Kit Bags', 'Shoes', 'Accessories'],
  'BADMINTON': ['All', 'Racquets', 'Balls', 'Strings', 'Kit Bags', 'Overgrips', 'Replacement Grips', 'Training', 'Accessories'],
  'FOOTBALL': ['All', 'Balls', 'Boots', 'Jerseys', 'Shin Guards', 'Goalkeeper Gloves', 'Training'],
  'VOLLEYBALL': ['All', 'Balls', 'Shoes', 'Knee Pads', 'Nets', 'Apparel', 'Accessories'],
  'FOOTWEAR': ['All', 'Cricket', 'Badminton', 'Football', 'Running', 'Training'],
  'ACCESSORIES': ['All', 'Bottles', 'Bags', 'Supports', 'Grips', 'Socks']
};

// --- MEGA MENU CONFIGURATION ---
const MEGA_MENU_CONFIG = {
  'CRICKET': {
    'SHOP BY GEAR': ['Bats', 'Balls', 'Pads', 'Gloves'],
    'APPAREL & SHOES': ['Shoes'],
    'ACCESSORIES': ['Kit Bags', 'Accessories']
  },
  'BADMINTON': {
    'SHOP BY GEAR': ['Racquets', 'Balls', 'Strings'],
    'GRIPS & BAGS': ['Kit Bags', 'Overgrips', 'Replacement Grips'],
    'TRAINING & GEAR': ['Training', 'Accessories']
  },
  'FOOTBALL': {
    'SHOP BY GEAR': ['Balls', 'Boots', 'Jerseys'],
    'ACCESSORIES': ['Shin Guards', 'Goalkeeper Gloves', 'Training']
  },
  'VOLLEYBALL': {
    'SHOP BY GEAR': ['Balls', 'Nets', 'Knee Pads'],
    'APPAREL & SHOES': ['Shoes', 'Apparel'],
    'ACCESSORIES': ['Accessories']
  },
  'FOOTWEAR': {
    'SHOP BY SPORT': ['Cricket', 'Badminton', 'Football'],
    'SHOP BY ACTIVITY': ['Running', 'Training']
  },
  'ACCESSORIES': {
    'HYDRATION & BAGS': ['Bottles', 'Bags'],
    'SUPPORTS & GRIPS': ['Supports', 'Grips', 'Socks']
  }
};

// --- REAL SPORTS INVENTORY ---
const PRODUCTS = [
  { id: 1, name: 'DSC Spliit English Willow Attacking Bat', category: 'Cricket', subCategory: 'Bats', price: 10677, rating: 5.0, reviews: 16, image: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&q=80', badge: 'New Launch' },
  { id: 2, name: 'Yonex Astrox 88 Play Graphite Racquet', category: 'Badminton', subCategory: 'Racquets', price: 3368, rating: 4.9, reviews: 98, image: 'https://racquetshop.com.au/cdn/shop/files/3ax88-pl_076_1_02_YONEX_RACQUETSHOP_1200x1200.jpg?v=1737623586', badge: 'Bestseller' },
  { id: 3, name: 'SG Tournament Leather Cricket Ball', category: 'Cricket', subCategory: 'Balls', price: 420, rating: 4.4, reviews: 88, image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=600&q=80', badge: '' },
  { id: 4, name: 'YONEX Mavis 350 Nylon Shuttlecock', category: 'Badminton', subCategory: 'Balls', price: 575, rating: 4.5, reviews: 1420, image: 'https://www.sportsuncle.com/image/cache/catalog/images/yonex/mavis350-blue-2-1200x1200.webp', badge: 'Summer Essential' },
  { id: 5, name: 'Nivia Shining Star Match Football', category: 'Football', subCategory: 'Balls', price: 962, rating: 4.5, reviews: 128, image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=600&q=80', badge: 'New Launch' },
  { id: 6, name: 'Yonex Power Cushion Court Shoes', category: 'Footwear', subCategory: 'Badminton', price: 4290, rating: 4.6, reviews: 114, image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=600&q=80', badge: 'Pro Gear' },
  { id: 7, name: 'Nivia PU 5000 Indoor Volleyball', category: 'Volleyball', subCategory: 'Balls', price: 594, rating: 4.4, reviews: 74, image: 'https://images.unsplash.com/photo-1592656631165-ea9feab20757?w=600&q=80', badge: '' },
  { id: 8, name: 'Yonex BG65 Durability String', category: 'Accessories', subCategory: 'Strings', price: 450, rating: 4.7, reviews: 520, image: 'https://images.unsplash.com/photo-1556316918-880f9e893822?w=600&q=80', badge: 'Restocked' },
  { id: 9, name: 'SS Ton Gold Edition Cricket Bat', category: 'Cricket', subCategory: 'Bats', price: 8499, rating: 4.8, reviews: 67, image: 'https://images.unsplash.com/photo-1624880357913-a8539238245b?w=600&q=80', badge: 'Premium' },
  { id: 10, name: 'Kookaburra Turf Cricket Ball', category: 'Cricket', subCategory: 'Balls', price: 799, rating: 4.7, reviews: 92, image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=600&q=80', badge: 'Match Quality' },
  { id: 11, name: 'Yonex Nanoflare 700 Racquet', category: 'Badminton', subCategory: 'Racquets', price: 6999, rating: 4.9, reviews: 145, image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=600&q=80', badge: 'Top Rated' },
  { id: 12, name: 'Li-Ning Wind Lite Shuttlecock Pack', category: 'Badminton', subCategory: 'Balls', price: 699, rating: 4.6, reviews: 230, image: 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=600&q=80', badge: '' },
  { id: 13, name: 'Adidas UEFA Training Football', category: 'Football', subCategory: 'Balls', price: 1299, rating: 4.8, reviews: 176, image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&q=80', badge: 'Bestseller' },
  { id: 14, name: 'Nike Future Z Football Shoes', category: 'Footwear', subCategory: 'Football', price: 5499, rating: 4.7, reviews: 88, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80', badge: 'Hot Deal' },
  { id: 15, name: 'Nivia Encounter Basketball', category: 'Basketball', subCategory: 'Balls', price: 899, rating: 4.5, reviews: 134, image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&q=80', badge: 'Popular' },
  { id: 16, name: 'Spalding NBA Street Basketball', category: 'Basketball', subCategory: 'Balls', price: 1499, rating: 4.8, reviews: 201, image: 'https://images.unsplash.com/photo-1519861531473-9200262188bf?w=600&q=80', badge: 'Top Seller' },
  { id: 17, name: 'Cosco Club Tennis Racquet', category: 'Tennis', subCategory: 'Racquets', price: 1999, rating: 4.4, reviews: 58, image: 'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=600&q=80', badge: '' },
  { id: 18, name: 'Wilson Championship Tennis Balls', category: 'Tennis', subCategory: 'Balls', price: 499, rating: 4.6, reviews: 112, image: 'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=600&q=80', badge: 'Tournament Grade' },
  { id: 19, name: 'Yonex Sports Backpack', category: 'Accessories', subCategory: 'Bags', price: 1799, rating: 4.7, reviews: 96, image: 'https://images.unsplash.com/photo-1581605405669-fcdf81165afa?w=600&q=80', badge: 'New Arrival' },
  { id: 20, name: 'Nike Training Water Bottle', category: 'Accessories', subCategory: 'Hydration', price: 599, rating: 4.5, reviews: 312, image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&q=80', badge: 'Fitness Essential' }
];

// --- FILTER CATEGORIES ---
const FILTER_CATEGORIES = [
  'Size', 'Shop By Price', 'Brand', 'Discount', 'Product Label',
  'Launched In', 'Sports', 'Colour', 'Pack Size', 'Collections'
];

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('shop'); 
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeSubCategory, setActiveSubCategory] = useState('All');
  const [cart, setCart] = useState([]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Mega Menu State
  const [hoveredNav, setHoveredNav] = useState(null);
  const [activeMegaTab, setActiveMegaTab] = useState('');

  // Login Modal & OTP State
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [authView, setAuthView] = useState('login'); // 'login' or 'register'
  const [otpSent, setOtpSent] = useState(false); // Controls whether to show the form or the OTP input

  // Filter Sidebar State
  const [expandedFilters, setExpandedFilters] = useState({ 'Sports': true });

  const handleNavEnter = (category) => {
    setHoveredNav(category);
    if (MEGA_MENU_CONFIG[category]) {
      setActiveMegaTab(Object.keys(MEGA_MENU_CONFIG[category])[0]);
    }
  };

  const handleNavLeave = () => {
    setHoveredNav(null);
  };

  const handleCategorySelect = (catName) => {
    setActiveCategory(catName);
    setActiveSubCategory('All');
  };

  const toggleFilter = (filter) => {
    setExpandedFilters(prev => ({ ...prev, [filter]: !prev[filter] }));
  };

  // Auth Functions
  const resetAuthModal = () => {
    setIsLoginModalOpen(false);
    setOtpSent(false);
  };

  const switchAuthView = (view) => {
    setAuthView(view);
    setOtpSent(false);
  };

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    if (!otpSent) {
      // Step 1: User submitted their details, trigger OTP view
      setOtpSent(true);
    } else {
      // Step 2: User submitted the OTP, finalize login/registration
      alert(`${authView === 'login' ? 'Successfully Logged In!' : 'Account Created Successfully!'}`);
      resetAuthModal();
    }
  };

  // Cart Functions
  const handleAddToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find(item => item.id === product.id);
      if (existing) {
        return prevCart.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id, amt) => {
    setCart((prev) => prev.map(item => item.id === id ? { ...item, quantity: Math.max(1, item.quantity + amt) } : item));
  };

  const removeFromCart = (id) => setCart((prev) => prev.filter(item => item.id !== id));

  const totalItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  // Filter products based on selected category and sub-category
  const displayProducts = PRODUCTS.filter(p => {
    const mainMatch = activeCategory === 'All' || p.category.toUpperCase() === activeCategory || (activeCategory === 'FOOTWEAR' && p.category === 'Footwear') || (activeCategory === 'ACCESSORIES' && p.category === 'Accessories');
    const subMatch = activeSubCategory === 'All' || p.subCategory === activeSubCategory;
    return mainMatch && subMatch;
  });

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased flex flex-col overflow-x-hidden">
      
      {/* ─── GLOBAL DARK HEADER ─── */}
      <header className="bg-slate-950 text-white sticky top-0 z-50 shadow-md w-full">
        <div className="max-w-7xl mx-auto px-4 xl:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            
            {/* Left: Mobile Menu & Logo */}
            <div className="flex items-center gap-3 sm:gap-4">
              <button className="md:hidden p-1 text-slate-300" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                <Menu size={24} />
              </button>
              <div 
                className="flex items-center gap-2 cursor-pointer" 
                onClick={() => { setCurrentScreen('shop'); handleCategorySelect('All'); }}
              >
                <div className="bg-emerald-500 text-slate-950 px-2 py-1 rounded font-black text-xs sm:text-sm tracking-widest italic">NBSS</div>
                <span className="font-bold text-sm sm:text-lg hidden sm:block tracking-tight">NAMMA BENGALURU</span>
              </div>
            </div>

            {/* Center: Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-4 lg:gap-6 text-[10px] lg:text-[11px] font-bold tracking-widest uppercase">
              <button onClick={() => { setCurrentScreen('shop'); handleCategorySelect('All'); }} className="hover:text-emerald-400 transition">Home</button>
              
              {['CRICKET', 'BADMINTON', 'FOOTBALL', 'VOLLEYBALL', 'FOOTWEAR', 'ACCESSORIES'].map(category => (
                <div 
                  key={category}
                  className="relative h-16 md:h-20 flex items-center" 
                  onMouseEnter={() => handleNavEnter(category)}
                  onMouseLeave={handleNavLeave}
                >
                  <button 
                    onClick={() => { setCurrentScreen('shop'); handleCategorySelect(category); }} 
                    className={`flex items-center gap-1 transition h-full ${hoveredNav === category || activeCategory === category ? 'text-emerald-400' : 'hover:text-emerald-400'}`}
                  >
                    {category} <ChevronDown size={14} className={`transition-transform duration-200 ${hoveredNav === category ? 'rotate-180' : ''}`} />
                  </button>

                  {/* Mega Menu Dropdown */}
                  {hoveredNav === category && MEGA_MENU_CONFIG[category] && (
                    <div className="absolute top-full left-1/2 -translate-x-1/2 w-[380px] lg:w-[420px] bg-white text-slate-900 shadow-2xl rounded-b-xl flex border border-slate-200 overflow-hidden z-50 cursor-default" onClick={(e) => e.stopPropagation()}>
                      
                      {/* Left Pane: Sections */}
                      <div className="w-2/5 bg-slate-50 p-2 flex flex-col gap-1 border-r border-slate-200">
                        {Object.keys(MEGA_MENU_CONFIG[category]).map(tab => (
                          <button 
                            key={tab}
                            onMouseEnter={() => setActiveMegaTab(tab)}
                            className={`text-left px-3 py-3 text-[10px] font-black tracking-widest flex justify-between items-center rounded-lg transition-all ${activeMegaTab === tab ? 'bg-white shadow-sm text-emerald-600 border border-slate-100' : 'text-slate-500 hover:bg-slate-200 hover:text-slate-800'}`}
                          >
                            {tab} {activeMegaTab === tab && <ChevronRight size={14} />}
                          </button>
                        ))}
                      </div>
                      
                      {/* Right Pane: Sub-categories */}
                      <div className="w-3/5 p-6 flex flex-col gap-4 bg-white">
                        {MEGA_MENU_CONFIG[category][activeMegaTab]?.map(item => (
                          <button 
                            key={item}
                            onClick={() => { 
                              setCurrentScreen('shop'); 
                              handleCategorySelect(category); 
                              setActiveSubCategory(item); 
                              setHoveredNav(null); 
                            }}
                            className="text-left text-xs font-bold text-slate-600 hover:text-emerald-500 transition-colors"
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
              
            </nav>

            {/* Right: Actions (Search, Login, Cart) */}
            <div className="flex items-center gap-3 sm:gap-4 md:gap-6">
              <button className="text-slate-300 hover:text-white transition"><Search size={18} className="sm:w-5 sm:h-5" /></button>
              
              <button 
                onClick={() => { setIsLoginModalOpen(true); switchAuthView('login'); }}
                className="text-slate-300 hover:text-white transition hidden sm:block"
                title="Account Login"
              >
                <User size={20} />
              </button>

              <button 
                onClick={() => setCurrentScreen('cart')}
                className="relative text-slate-300 hover:text-white transition flex items-center gap-2"
              >
                <ShoppingBag size={18} className="sm:w-5 sm:h-5" />
                {totalItemsCount > 0 && (
                  <span className="absolute -top-1.5 -right-2 bg-emerald-500 text-slate-950 text-[9px] sm:text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center">
                    {totalItemsCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-slate-900 border-t border-slate-800 absolute w-full left-0 shadow-xl z-40">
            <nav className="flex flex-col px-4 py-2 text-xs font-bold tracking-widest uppercase">
              <button 
                onClick={() => { setIsLoginModalOpen(true); switchAuthView('login'); setIsMobileMenuOpen(false); }} 
                className="text-left py-3 text-emerald-400 border-b border-slate-800 flex items-center gap-2"
              >
                <User size={14} /> Login / Register
              </button>
              <button onClick={() => { setCurrentScreen('shop'); handleCategorySelect('All'); setIsMobileMenuOpen(false); }} className="text-left py-3 hover:text-emerald-400 border-b border-slate-800">Home</button>
              <button onClick={() => { setCurrentScreen('shop'); handleCategorySelect('CRICKET'); setIsMobileMenuOpen(false); }} className="text-left py-3 hover:text-emerald-400 border-b border-slate-800">Cricket</button>
              <button onClick={() => { setCurrentScreen('shop'); handleCategorySelect('BADMINTON'); setIsMobileMenuOpen(false); }} className="text-left py-3 hover:text-emerald-400 border-b border-slate-800">Badminton</button>
              <button onClick={() => { setCurrentScreen('shop'); handleCategorySelect('FOOTBALL'); setIsMobileMenuOpen(false); }} className="text-left py-3 hover:text-emerald-400 border-b border-slate-800">Football</button>
              <button onClick={() => { setCurrentScreen('shop'); handleCategorySelect('FOOTWEAR'); setIsMobileMenuOpen(false); }} className="text-left py-3 hover:text-emerald-400">Footwear</button>
            </nav>
          </div>
        )}
      </header>

      {/* ─── MAIN CONTENT AREA ─── */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 xl:px-8 py-6 md:py-8">
        
        {currentScreen === 'shop' ? (
          <>
            {/* ─── HERO BANNER ─── */}
            {activeCategory === 'All' && (
              <section className="mb-10 md:mb-12">
                <div className="relative w-full h-[280px] sm:h-[350px] md:h-[450px] overflow-hidden bg-[#163f63] flex items-center rounded-2xl shadow-xl">
                  {/* Background Image - Adjusted left positioning for mobile screens to show more image */}
                  <div className="absolute inset-0 right-0 left-0 sm:left-1/4 md:left-1/3">
                    <img 
                      src="https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=1600&q=80" 
                      alt="Yonex Badminton Campaign" 
                      className="w-full h-full object-cover object-center opacity-40 sm:opacity-70 md:opacity-80 mix-blend-luminosity"
                    />
                  </div>
                  {/* Deep Blue Gradient Overlay - stronger on mobile to ensure text readability */}
                  <div className="absolute inset-0 bg-gradient-to-r from-[#163f63] via-[#163f63]/90 sm:via-[#163f63]/80 md:to-transparent"></div>
                  
                  {/* Banner Content */}
                  <div className="relative z-10 p-5 sm:p-8 md:p-12 lg:p-16 max-w-full sm:max-w-lg md:max-w-3xl text-white">
                    <div className="font-bold tracking-[0.2em] text-[9px] sm:text-[10px] md:text-xs mb-4 md:mb-6 text-blue-200 uppercase">
                      Namma Bengaluru Sports Shop
                    </div>
                    
                    <div className="mb-4 md:mb-6">
                      <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-widest uppercase italic mb-1">
                        YONEX
                      </h1>
                      <h2 className="text-4xl sm:text-5xl md:text-7xl font-light tracking-[0.15em] uppercase">
                        SQUARED
                      </h2>
                    </div>

                    <p className="text-lg sm:text-xl md:text-3xl font-medium tracking-wide mb-2 md:mb-3 uppercase">
                      Win Comfortably
                    </p>
                    
                    <p className="text-xs sm:text-sm md:text-lg text-blue-100 mb-6 md:mb-8 uppercase tracking-widest leading-relaxed">
                      Our Easiest<br/>Playing Racquet Ever
                    </p>
                    
                    <button 
                      onClick={() => handleCategorySelect('BADMINTON')}
                      className="border border-white hover:bg-white hover:text-[#163f63] text-white font-bold px-6 sm:px-10 py-2 sm:py-3 uppercase tracking-widest transition-all text-[10px] sm:text-xs md:text-sm"
                    >
                      Shop Now
                    </button>
                  </div>
                </div>
              </section>
            )}

            {/* ─── PRODUCTS & FILTERS LAYOUT ─── */}
            <section>
              <div className="flex items-end justify-between mb-6 md:mb-8 border-b border-slate-200 pb-4">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-black tracking-tight uppercase">
                  {activeCategory === 'All' ? 'New Arrivals.' : `${activeSubCategory === 'All' ? activeCategory : activeSubCategory} Gear.`}
                </h2>
                <button 
                  onClick={() => handleCategorySelect('All')}
                  className="text-[10px] sm:text-xs font-bold text-slate-500 hover:text-slate-900 uppercase tracking-widest flex items-center gap-1"
                >
                  View All <ChevronRight size={14} />
                </button>
              </div>

              {/* Flex Container for Sidebar + Grid */}
              <div className="flex flex-col md:flex-row gap-8 items-start">
                
                {/* ─── FILTER SIDEBAR ─── */}
                {activeCategory !== 'All' && (
                  <div className="w-full md:w-[240px] shrink-0 hidden md:block">
                    <div className="flex flex-col w-full border-t border-slate-200">
                      {FILTER_CATEGORIES.map((filter) => (
                        <div key={filter} className="border-b border-slate-200 py-4">
                          <button 
                            onClick={() => toggleFilter(filter)}
                            className="flex items-center justify-between w-full text-left group focus:outline-none"
                          >
                            <span className="font-bold text-slate-900 text-[15px] group-hover:text-emerald-600 transition-colors">
                              {filter === 'Sports' ? 'Sports (1)' : filter}
                            </span>
                            <ChevronDown 
                              size={18} 
                              strokeWidth={2.5}
                              className={`text-slate-900 transition-transform duration-300 ${expandedFilters[filter] ? 'rotate-180' : ''}`} 
                            />
                          </button>
                          
                          {/* Expandable Content Area */}
                          {expandedFilters[filter] && (
                            <div className="pt-4 flex flex-col gap-3 animate-in slide-in-from-top-2 duration-200">
                              {['Option 1', 'Option 2', 'Option 3'].map((opt) => (
                                <label key={opt} className="flex items-center gap-3 cursor-pointer group">
                                  <input 
                                    type="checkbox" 
                                    className="w-4 h-4 rounded border-slate-300 text-emerald-500 focus:ring-emerald-500 cursor-pointer"
                                  />
                                  <span className="text-sm text-slate-600 group-hover:text-slate-900 transition-colors">{opt}</span>
                                </label>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* ─── PRODUCT GRID ─── */}
                <div className="flex-1 w-full">
                  {displayProducts.length === 0 ? (
                    <div className="text-center py-16 md:py-20 text-slate-500 text-sm md:text-base">No products found in this category.</div>
                  ) : (
                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-3 gap-y-8 md:gap-x-6 md:gap-y-12">
                      {displayProducts.map((product) => (
                        <div key={product.id} className="group flex flex-col h-full cursor-pointer">
                          
                          {/* Image Box */}
                          <div className="relative bg-slate-100 rounded-lg md:rounded-xl aspect-[4/5] overflow-hidden mb-3 border border-slate-200">
                            {product.badge && (
                              <div className="absolute top-0 left-0 bg-slate-950 text-white text-[9px] md:text-[10px] font-bold px-2 py-1 md:px-3 md:py-1.5 rounded-br-lg z-10 flex items-center gap-1">
                                {product.badge === 'Summer Essential' && <span className="text-amber-400 text-[9px]">☀️</span>}
                                {product.badge}
                              </div>
                            )}
                            <img 
                              src={product.image} 
                              alt={product.name} 
                              className="w-full h-full object-cover object-center group-hover:scale-105 transition duration-500 mix-blend-multiply"
                            />
                          </div>

                          {/* Product Details */}
                          <div className="flex flex-col flex-1">
                            <span className="text-[9px] md:text-[10px] font-bold text-emerald-600 uppercase tracking-wider mb-1">{product.category}</span>
                            <h3 className="text-xs sm:text-sm md:text-base font-bold leading-tight mb-2 group-hover:text-emerald-600 transition line-clamp-2">
                              {product.name}
                            </h3>
                            
                            <div className="flex items-center gap-1 mb-3">
                              <Star size={10} className="sm:w-3 sm:h-3 fill-amber-400 text-amber-400" />
                              <span className="text-[10px] sm:text-xs font-bold text-slate-700">{product.rating}</span>
                              <span className="text-[9px] sm:text-[10px] text-slate-400">({product.reviews})</span>
                            </div>

                            {/* Price and Add Button */}
                            <div className="mt-auto flex items-center justify-between pt-2 md:pt-3 border-t border-slate-100">
                              <span className="text-xs sm:text-sm md:text-base font-black">₹{product.price.toLocaleString('en-IN')}</span>
                              <button 
                                onClick={(e) => { e.stopPropagation(); handleAddToCart(product); }}
                                className="bg-slate-950 hover:bg-emerald-600 active:scale-95 text-white text-[9px] sm:text-[11px] font-bold px-3 py-1.5 sm:px-4 sm:py-2 rounded md:rounded-lg transition-all duration-150 uppercase tracking-widest shadow-sm"
                              >
                                Add
                              </button>
                            </div>
                          </div>

                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </section>
          </>
        ) : (
          /* ─── CART VIEW ─── */
          <div className="max-w-4xl mx-auto">
            <button 
              onClick={() => setCurrentScreen('shop')}
              className="flex items-center gap-1 sm:gap-2 text-[10px] sm:text-xs font-bold text-slate-500 mb-4 sm:mb-6 hover:text-slate-900 transition uppercase tracking-widest"
            >
              <ArrowLeft size={14} className="sm:w-4 sm:h-4" /> Back to Store
            </button>

            <h2 className="text-xl sm:text-2xl md:text-3xl font-black tracking-tight mb-6 sm:mb-8">
              SHOPPING BAG <span className="text-slate-400 text-sm sm:text-lg">({totalItemsCount})</span>
            </h2>

            {cart.length === 0 ? (
              <div className="text-center py-16 sm:py-24 px-4 flex flex-col items-center justify-center">
                <h3 className="text-2xl sm:text-3xl font-medium text-slate-900 mb-3">Your bag is empty.</h3>
                <p className="text-slate-700 text-sm sm:text-base mb-8">When you add products, they'll appear here.</p>
                <button 
                  onClick={() => setCurrentScreen('shop')}
                  className="bg-[#111] hover:bg-black active:scale-95 text-white font-bold px-10 py-3.5 sm:px-12 sm:py-4 rounded-full text-sm sm:text-base transition-all duration-150 w-full max-w-[320px]"
                >
                  Shop Now
                </button>
              </div>
            ) : (
              <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
                
                {/* Cart Items List */}
                <div className="md:col-span-2 space-y-3 sm:space-y-4">
                  {cart.map((item) => (
                    <div key={item.id} className="flex gap-3 sm:gap-4 border border-slate-200 p-3 sm:p-4 rounded-xl bg-white">
                      <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-slate-100 rounded-lg overflow-hidden flex-shrink-0 border border-slate-200">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover mix-blend-multiply" />
                      </div>
                      
                      <div className="flex-1 flex flex-col">
                        <div className="flex justify-between items-start mb-1">
                          <h4 className="text-xs sm:text-sm md:text-base font-bold leading-tight pr-2">{item.name}</h4>
                          <button onClick={() => removeFromCart(item.id)} className="text-slate-400 hover:text-rose-500 p-1 -mr-1 -mt-1">
                            <Trash2 size={14} className="sm:w-4 sm:h-4" />
                          </button>
                        </div>
                        <span className="text-[9px] sm:text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">{item.category}</span>
                        
                        <div className="mt-auto flex items-center justify-between">
                          <div className="flex items-center gap-2 sm:gap-3 border border-slate-200 rounded-lg p-0.5 sm:p-1">
                            <button onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:bg-slate-100 rounded text-slate-600"><Minus size={12} className="sm:w-3.5 sm:h-3.5" /></button>
                            <span className="text-[10px] sm:text-xs font-bold w-4 text-center">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:bg-slate-100 rounded text-slate-600"><Plus size={12} className="sm:w-3.5 sm:h-3.5" /></button>
                          </div>
                          <span className="font-black text-xs sm:text-sm md:text-base">₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Order Summary / Checkout Panel */}
                <div className="md:col-span-1">
                  <div className="bg-slate-50 border border-slate-200 p-5 sm:p-6 rounded-xl sticky top-20 sm:top-24">
                    <h3 className="font-black text-base sm:text-lg mb-4 uppercase tracking-tight">Order Summary</h3>
                    
                    <div className="space-y-2 sm:space-y-3 mb-5 sm:mb-6 text-xs sm:text-sm">
                      <div className="flex justify-between text-slate-600">
                        <span>Subtotal</span>
                        <span className="font-bold text-slate-900">₹{cartSubtotal.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between text-slate-600">
                        <span>Delivery</span>
                        <span className="font-bold text-emerald-600">FREE</span>
                      </div>
                      <div className="border-t border-slate-200 pt-2 sm:pt-3 flex justify-between items-center mt-2">
                        <span className="font-bold">Total</span>
                        <span className="font-black text-lg sm:text-xl">₹{cartSubtotal.toLocaleString('en-IN')}</span>
                      </div>
                    </div>

                    <button 
                      onClick={() => alert('Proceeding to checkout!')}
                      className="w-full bg-slate-950 hover:bg-emerald-600 active:scale-95 text-white font-bold py-3 sm:py-4 rounded-lg uppercase tracking-widest text-[10px] sm:text-xs transition-all duration-150 shadow-lg"
                    >
                      Checkout Securely
                    </button>
                    
                    <div className="mt-4 flex justify-center gap-2 grayscale opacity-50">
                      <div className="w-7 h-4 sm:w-8 sm:h-5 bg-slate-300 rounded"></div>
                      <div className="w-7 h-4 sm:w-8 sm:h-5 bg-slate-300 rounded"></div>
                      <div className="w-7 h-4 sm:w-8 sm:h-5 bg-slate-300 rounded"></div>
                    </div>
                  </div>
                </div>

              </div>
            )}
          </div>
        )}
      </main>

      {/* ─── FOOTER ─── */}
      <footer className="bg-slate-950 border-t border-slate-900 pt-16 pb-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 xl:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            
            {/* Company */}
            <div>
              <h3 className="text-white font-black text-sm uppercase tracking-widest mb-6">Company</h3>
              <ul className="space-y-4">
                {['About Us', 'Blog', 'Contact Us', 'Site Map', "FAQ's"].map(link => (
                  <li key={link}><a href="#" className="text-xs font-bold text-slate-400 hover:text-emerald-400 transition-colors uppercase tracking-wider">{link}</a></li>
                ))}
              </ul>
            </div>

            {/* Policy */}
            <div>
              <h3 className="text-white font-black text-sm uppercase tracking-widest mb-6">Policy</h3>
              <ul className="space-y-4">
                {['Terms & Conditions', 'Privacy Policies', 'Disclaimer', 'Shipping Policy', 'Return Policy'].map(link => (
                  <li key={link}><a href="#" className="text-xs font-bold text-slate-400 hover:text-emerald-400 transition-colors uppercase tracking-wider">{link}</a></li>
                ))}
              </ul>
            </div>

            {/* Buying Guide */}
            <div>
              <h3 className="text-white font-black text-sm uppercase tracking-widest mb-6">Buying Guide</h3>
              <ul className="space-y-4">
                {['Tennis Racquet', 'Squash Racquet', 'Badminton Racquet', 'Tennis Shoe'].map(link => (
                  <li key={link}><a href="#" className="text-xs font-bold text-slate-400 hover:text-emerald-400 transition-colors uppercase tracking-wider">{link}</a></li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-white font-black text-sm uppercase tracking-widest mb-6">Contact Info</h3>
              
              <div className="space-y-4 text-xs font-bold text-slate-400 mb-8">
                <p className="flex items-center gap-3"><span className="text-emerald-500">📞</span> +91 9324427832</p>
                <p className="flex items-center gap-3"><span className="text-emerald-500">✉️</span> support@racquets4u.com</p>
              </div>

              <div className="flex gap-3 mb-10">
                {['IG', 'FB', 'TW'].map(social => (
                  <a key={social} href="#" className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 text-xs font-black text-white flex items-center justify-center hover:bg-emerald-500 hover:border-emerald-500 hover:text-slate-950 transition-all shadow-sm hover:scale-105">
                    {social}
                  </a>
                ))}
              </div>

              <h4 className="text-white font-black text-[10px] uppercase tracking-widest mb-4 opacity-50">Secure Payments</h4>
              <div className="flex gap-2">
                {[
                  { name: 'Visa', src: 'https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg' },
                  { name: 'Mastercard', src: 'https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg' },
                  { name: 'Amex', src: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/American_Express_logo_%282018%29.svg' }
                ].map(card => (
                  <div key={card.name} className="px-2 py-1 bg-slate-100 rounded flex items-center justify-center h-6 w-10 sm:h-8 sm:w-12 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all shadow-sm cursor-pointer">
                    <img src={card.src} alt={card.name} className="max-h-full max-w-full object-contain" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Copyright */}
          <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="bg-slate-900 border border-slate-800 text-slate-400 px-2 py-1 rounded font-black text-[10px] tracking-widest italic">NBSS</div>
              <span className="font-bold text-xs tracking-tight text-slate-500">NAMMA BENGALURU</span>
            </div>
            <div className="text-[10px] uppercase tracking-widest text-slate-600 font-bold">
              © 2024 NBSS Enterprise. All rights reserved.
            </div>
          </div>
        </div>
      </footer>

      {/* ─── MODAL OVERLAY: LOGIN / REGISTER / OTP ─── */}
      {isLoginModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl flex flex-col md:flex-row overflow-hidden relative max-h-[90vh] overflow-y-auto">
            
            {/* Close Button */}
            <button 
              onClick={resetAuthModal} 
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-900 z-10 p-1 bg-white/80 rounded-full"
            >
              <X size={20} />
            </button>

            {/* Left Panel: Dark Branding */}
            <div className="hidden md:flex flex-col justify-between w-1/2 bg-slate-950 text-white p-10">
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <div className="bg-emerald-500 text-slate-950 px-2 py-1 rounded font-black text-sm tracking-widest italic">NBSS</div>
                  <span className="font-bold text-lg tracking-tight">NAMMA BENGALURU</span>
                </div>
                <h2 className="text-3xl font-black mb-2 tracking-tight">We've got all the sports you need!</h2>
                <p className="text-slate-400 text-sm">Join the club for exclusive access to gear drops.</p>
              </div>

              <div className="grid grid-cols-2 gap-6 mt-12">
                <div>
                  <ShieldCheck size={24} className="text-emerald-500 mb-3" />
                  <h4 className="font-bold text-sm mb-1">Trusted Gear</h4>
                  <p className="text-slate-400 text-xs">100% authentic equipment from top brands.</p>
                </div>
                <div>
                  <Zap size={24} className="text-emerald-500 mb-3" />
                  <h4 className="font-bold text-sm mb-1">Fast Delivery</h4>
                  <p className="text-slate-400 text-xs">Express shipping across Bengaluru.</p>
                </div>
                <div>
                  <Lock size={24} className="text-emerald-500 mb-3" />
                  <h4 className="font-bold text-sm mb-1">Secure Checkout</h4>
                  <p className="text-slate-400 text-xs">RBI compliant encrypted payments.</p>
                </div>
              </div>
            </div>

            {/* Right Panel: White Form Area */}
            <div className="w-full md:w-1/2 p-6 sm:p-8 md:p-12 flex flex-col overflow-y-auto">
              
              <div className="text-center mb-6">
                <h3 className="text-2xl font-black tracking-tight text-slate-900 uppercase">
                  {otpSent ? 'Verify Number' : (authView === 'login' ? 'Welcome Back' : 'Create Account')}
                </h3>
                <p className="text-slate-500 text-xs mt-2 font-medium">
                  {otpSent ? 'Please enter the 6-digit OTP sent to your phone.' : (authView === 'login' ? 'Sign in to track orders and save details.' : 'Get a 10% off code on your first order!')}
                </p>
              </div>

              <form onSubmit={handleAuthSubmit} className="space-y-4">
                
                {/* ─── INITIAL DATA ENTRY FORM ─── */}
                {!otpSent ? (
                  <>
                    {/* Registration Only Fields */}
                    {authView === 'register' && (
                      <div className="space-y-4">
                        <div>
                          <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1.5">Full Name</label>
                          <input 
                            type="text" 
                            required 
                            className="w-full border border-slate-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 bg-white" 
                            placeholder="John Doe" 
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1.5">Email Address</label>
                          <input 
                            type="email" 
                            required 
                            className="w-full border border-slate-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 bg-white" 
                            placeholder="you@example.com" 
                          />
                        </div>

                        {/* Address & Pincode Grid */}
                        <div className="grid grid-cols-3 gap-3">
                          <div className="col-span-2">
                            <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1.5">Delivery Address</label>
                            <input 
                              type="text" 
                              required 
                              className="w-full border border-slate-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 bg-white" 
                              placeholder="Street, Area, City" 
                            />
                          </div>
                          <div className="col-span-1">
                            <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1.5">Pincode</label>
                            <input 
                              type="text" 
                              required 
                              maxLength="6"
                              pattern="[0-9]{6}"
                              className="w-full border border-slate-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 bg-white text-center tracking-widest" 
                              placeholder="560001" 
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Shared Field: Mobile Number */}
                    <div>
                      <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1.5">Mobile Number</label>
                      <div className="flex border border-slate-200 rounded-lg overflow-hidden focus-within:border-emerald-500 focus-within:ring-1 focus-within:ring-emerald-500 bg-white">
                        <span className="flex items-center px-3 bg-slate-50 text-slate-600 text-sm border-r border-slate-200 font-medium">
                          🇮🇳 +91
                        </span>
                        <input 
                          type="tel" 
                          required 
                          maxLength="10"
                          pattern="[0-9]{10}"
                          className="w-full px-4 py-3 text-sm focus:outline-none font-medium tracking-wide" 
                          placeholder="Enter Mobile Number" 
                        />
                      </div>
                    </div>

                    {/* Consent Checkbox */}
                    <div className="flex items-start gap-2 pt-2">
                      <input type="checkbox" id="updates" className="mt-1 accent-emerald-500" defaultChecked />
                      <label htmlFor="updates" className="text-xs text-slate-500 cursor-pointer">
                        Notify me for updates, offers, and delivery tracking via WhatsApp.
                      </label>
                    </div>

                    <button type="submit" className="w-full bg-slate-950 hover:bg-emerald-600 text-white font-bold py-3.5 rounded-lg uppercase tracking-widest text-[11px] transition shadow-md mt-6">
                      Send OTP
                    </button>
                  </>
                ) : (
                  
                  /* ─── OTP VERIFICATION VIEW ─── */
                  <div className="flex flex-col items-center pt-4">
                    <button 
                      type="button" 
                      onClick={() => setOtpSent(false)}
                      className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-6 flex items-center gap-1 hover:text-emerald-500 transition"
                    >
                      <ArrowLeft size={12} /> Edit Mobile Number
                    </button>
                    
                    <input 
                      type="text" 
                      required 
                      autoFocus
                      maxLength="6"
                      pattern="[0-9]{6}"
                      className="w-full max-w-[200px] border border-slate-200 rounded-lg px-4 py-4 text-2xl font-black text-center focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500 bg-white tracking-[0.3em] text-slate-900" 
                      placeholder="••••••" 
                    />
                    
                    <button type="submit" className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black py-4 rounded-lg uppercase tracking-widest text-[11px] transition shadow-md mt-8">
                      Verify & {authView === 'login' ? 'Login' : 'Create Account'}
                    </button>
                  </div>
                )}
              </form>

              {/* Toggle Login/Register footer (Hide when OTP is active) */}
              {!otpSent && (
                <>
                  <div className="mt-6 text-center text-[10px] text-slate-400">
                    I accept that I have read & understood the <button className="underline hover:text-slate-600">Privacy Policy</button> and <button className="underline hover:text-slate-600">T&Cs</button>.
                  </div>

                  <div className="mt-6 sm:mt-8 border-t border-slate-100 pt-6">
                    <p className="text-xs text-slate-500 font-medium text-center flex flex-wrap justify-center items-center gap-1">
                      <span>
                        {authView === 'login'
                          ? "Don't have an account?"
                          : "Already have an account?"}
                      </span>
                        <button
                          type="button"
                          onClick={() =>
                            switchAuthView(authView === 'login' ? 'register' : 'login')
                          }
                          className="text-slate-900 font-bold hover:text-emerald-500 transition-colors underline decoration-2 underline-offset-2"
                        >
                          {authView === 'login' ? 'Create one now' : 'Sign in'}
                        </button>
                    </p>
                  </div>
                </>
              )}

            </div>
          </div>
        </div>
      )}

    </div>
  );
}