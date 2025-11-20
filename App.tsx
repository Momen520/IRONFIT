
import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { ProductCard } from './components/ProductCard';
import { CartDrawer } from './components/CartDrawer';
import { Advisor } from './components/Advisor';
import { AdminDashboard } from './components/AdminDashboard';
import { CheckoutModal } from './components/CheckoutModal';
import { CartItem, Product, ProductCategory } from './types';
import { ArrowRight, Phone } from 'lucide-react';
import { useLanguage } from './contexts/LanguageContext';
import { useProducts } from './contexts/ProductContext';
import { APP_LOGO_URL } from './constants';

const App: React.FC = () => {
  const [view, setView] = useState<'home' | 'shop'>('home');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'All'>('All');
  const [showSplash, setShowSplash] = useState(true);
  const { t } = useLanguage();
  const { products } = useProducts();

  // Splash Screen Timer
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, quantity: Math.max(1, item.quantity + delta) };
      }
      return item;
    }));
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleConfirmOrder = () => {
    setCartItems([]);
  };

  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  const Hero = () => (
    <div className="relative bg-zinc-900 overflow-hidden">
        {/* Hero Background Image Overlay */}
        <div className="absolute inset-0 z-0 opacity-40">
            <img 
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1470&auto=format&fit=crop" 
                alt="Gym Background" 
                className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent"></div>
        </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-48 flex flex-col items-center text-center">
        <h1 className="text-6xl md:text-8xl font-bold text-white tracking-tighter mb-6 font-['Teko']">
          {t('hero.title_start')} <span className="text-yellow-500">{t('hero.title_end')}</span>
        </h1>
        <p className="mt-4 max-w-2xl text-xl text-zinc-300 mx-auto mb-10">
          {t('hero.subtitle')}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md justify-center">
          <button 
            onClick={() => setView('shop')}
            className="px-8 py-4 bg-yellow-500 hover:bg-yellow-400 text-black font-bold rounded-sm uppercase tracking-widest transition-all hover:scale-105 flex items-center justify-center"
          >
            {t('hero.shop_now')} <ArrowRight className="ms-2 w-5 h-5 rtl:rotate-180" />
          </button>
          <button 
            onClick={() => {
                setView('shop');
                setSelectedCategory(ProductCategory.CREATINE);
            }}
            className="px-8 py-4 bg-transparent border border-white text-white hover:bg-white hover:text-black font-bold rounded-sm uppercase tracking-widest transition-all"
          >
            {t('hero.view_creatine')}
          </button>
        </div>
      </div>
    </div>
  );

  const Footer = () => (
    <footer className="bg-black border-t border-zinc-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-start">
          <div>
            <h3 className="text-2xl font-bold text-white mb-4 font-['Teko']">IRON<span className="text-yellow-500">FIT</span></h3>
            <p className="text-zinc-500 font-bold text-lg">{t('footer.tagline')}</p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4 uppercase tracking-wider">{t('footer.categories')}</h4>
            <ul className="space-y-2 text-zinc-400">
              <li className="hover:text-yellow-500 cursor-pointer" onClick={() => { setView('shop'); setSelectedCategory(ProductCategory.SPORTSWEAR); }}>{t(`categories.${ProductCategory.SPORTSWEAR}`)}</li>
              <li className="hover:text-yellow-500 cursor-pointer" onClick={() => { setView('shop'); setSelectedCategory(ProductCategory.SUPPLEMENTS); }}>{t(`categories.${ProductCategory.SUPPLEMENTS}`)}</li>
              <li className="hover:text-yellow-500 cursor-pointer" onClick={() => { setView('shop'); setSelectedCategory(ProductCategory.CREATINE); }}>{t(`categories.${ProductCategory.CREATINE}`)}</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4 uppercase tracking-wider">{t('footer.contact')}</h4>
            <div className="flex flex-col gap-2">
                <a href="tel:01273407294" className="text-zinc-400 hover:text-yellow-500 flex items-center gap-2">
                    <Phone className="w-4 h-4" /> {t('footer.contact_momen')}
                </a>
                <a href="tel:01020891364" className="text-zinc-400 hover:text-yellow-500 flex items-center gap-2">
                    <Phone className="w-4 h-4" /> {t('footer.contact_abdul')}
                </a>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-zinc-900 pt-8 text-center text-zinc-600 text-sm">
          {t('footer.rights')}
        </div>
      </div>
    </footer>
  );

  if (showSplash) {
    return (
      <div className="fixed inset-0 bg-black z-[100] flex flex-col items-center justify-center animate-out fade-out duration-500">
        <div className="animate-pulse flex flex-col items-center">
           <img src={APP_LOGO_URL} alt="Logo" className="w-32 h-32 object-contain mb-4" />
           <h1 className="text-6xl font-bold text-white tracking-widest font-['Teko']">
              IRON<span className="text-yellow-500">FIT</span>
           </h1>
           <p className="text-yellow-600 mt-2 tracking-widest uppercase text-sm">Unleash Your Potential</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black flex flex-col">
      <Navbar 
        cartItemCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)} 
        onCartClick={() => setIsCartOpen(true)}
        onNavigate={setView}
        onAdminAccess={() => setIsAdminOpen(true)}
      />

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cartItems} 
        onRemove={removeFromCart}
        onUpdateQuantity={updateQuantity}
        onCheckout={handleCheckout}
      />

      <CheckoutModal 
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        total={cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)}
        onConfirmOrder={handleConfirmOrder}
      />

      <AdminDashboard
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
      />

      <main className="flex-grow">
        {view === 'home' ? (
          <>
            <Hero />
            <div className="py-20 px-4 bg-zinc-950">
                <div className="max-w-7xl mx-auto">
                    <div className="flex justify-between items-end mb-12">
                        <h2 className="text-4xl md:text-5xl font-bold text-white font-['Teko'] uppercase">
                          {t('home.trending')} <span className="text-yellow-500">{t('home.now')}</span>
                        </h2>
                        <button onClick={() => setView('shop')} className="text-zinc-400 hover:text-yellow-500 flex items-center pb-2 border-b border-transparent hover:border-yellow-500 transition-colors">
                            {t('home.view_all')} <ArrowRight className="w-4 h-4 ms-1 rtl:rotate-180" />
                        </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {products.slice(0, 4).map(product => (
                            <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
                        ))}
                    </div>
                </div>
            </div>
            <div className="py-20 bg-yellow-500 text-black">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h2 className="text-4xl md:text-6xl font-bold font-['Teko'] uppercase mb-6">{t('home.join_army')}</h2>
                    <p className="text-xl font-medium mb-8 max-w-2xl mx-auto">{t('home.subscribe_desc')}</p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-lg mx-auto">
                        <input type="email" placeholder={t('home.enter_email')} className="bg-black/10 border-2 border-black/20 px-6 py-3 rounded-sm placeholder-black/50 focus:outline-none focus:border-black flex-grow" />
                        <button className="bg-black text-yellow-500 font-bold uppercase px-8 py-3 hover:bg-zinc-900 transition-colors">{t('home.subscribe')}</button>
                    </div>
                </div>
            </div>
          </>
        ) : (
          <div className="py-12 px-4 max-w-7xl mx-auto min-h-screen">
            <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
              <h1 className="text-5xl font-bold text-white font-['Teko']">{t('shop.title')}</h1>
              
              {/* Category Filter */}
              <div className="flex flex-wrap gap-2 justify-center">
                {(['All', ProductCategory.SPORTSWEAR, ProductCategory.SUPPLEMENTS, ProductCategory.CREATINE] as const).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-full border ${
                      selectedCategory === cat 
                        ? 'bg-yellow-500 border-yellow-500 text-black font-bold' 
                        : 'bg-transparent border-zinc-700 text-zinc-400 hover:border-yellow-500 hover:text-white'
                    } transition-all uppercase text-sm tracking-wide`}
                  >
                    {t(`categories.${cat}`)}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
              ))}
            </div>
            
            {filteredProducts.length === 0 && (
                <div className="text-center py-20">
                    <p className="text-zinc-500">{t('shop.no_products')}</p>
                </div>
            )}
          </div>
        )}
      </main>

      <Footer />
      <Advisor />
    </div>
  );
};

export default App;
