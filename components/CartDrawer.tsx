
import React from 'react';
import { X, Trash2, ArrowRight } from 'lucide-react';
import { CartItem } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemove: (id: string) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, items, onRemove, onUpdateQuantity, onCheckout }) => {
  const { t } = useLanguage();
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <>
      {/* Overlay */}
      <div 
        className={`fixed inset-0 bg-black/80 backdrop-blur-sm z-[60] transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      
      {/* Drawer - Slides from End (Right in LTR, Left in RTL) */}
      <div className={`fixed top-0 end-0 h-full w-full sm:w-[400px] bg-zinc-900 border-s border-yellow-600/20 z-[70] transform transition-transform duration-300 flex flex-col shadow-2xl ${isOpen ? 'translate-x-0' : 'translate-x-full rtl:-translate-x-full'}`}>
        
        <div className="p-6 border-b border-zinc-800 flex items-center justify-between bg-black">
          <h2 className="text-2xl font-bold text-white font-['Teko'] uppercase tracking-wider">{t('cart.title')}</h2>
          <button onClick={onClose} className="text-zinc-400 hover:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {items.length === 0 ? (
            <div className="text-center pt-20">
              <div className="inline-block p-4 rounded-full bg-zinc-800 mb-4">
                <ArrowRight className="w-8 h-8 text-yellow-500 opacity-50 rtl:rotate-180" />
              </div>
              <p className="text-zinc-500 text-lg">{t('cart.empty')}</p>
              <button onClick={onClose} className="mt-4 text-yellow-500 font-bold hover:underline">{t('cart.start_shopping')}</button>
            </div>
          ) : (
            items.map(item => (
              <div key={item.id} className="flex gap-4 bg-black/30 p-3 rounded-lg border border-zinc-800">
                <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-md bg-zinc-800">
                  <img src={item.image} alt={item.name} className="h-full w-full object-cover object-center" />
                </div>
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <div className="flex justify-between text-base font-medium text-white text-start">
                      <h3 className="line-clamp-1">{item.name}</h3>
                      <p className="ms-4">{item.price.toFixed(0)} EGP</p>
                    </div>
                    <p className="mt-1 text-sm text-yellow-500/80 text-start">{t(`categories.${item.category}`)}</p>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 bg-zinc-800 rounded-md px-2 py-1">
                      <button 
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="text-zinc-400 hover:text-white disabled:opacity-50"
                        disabled={item.quantity <= 1}
                      >
                        -
                      </button>
                      <span className="text-white font-medium w-4 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="text-zinc-400 hover:text-white"
                      >
                        +
                      </button>
                    </div>
                    <button onClick={() => onRemove(item.id)} className="text-red-500 hover:text-red-400 p-1">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-zinc-800 p-6 bg-black">
            <div className="flex justify-between text-base font-medium text-white mb-4">
              <p className="text-zinc-400">{t('cart.subtotal')}</p>
              <p className="text-xl font-bold text-yellow-500 font-['Teko'] tracking-wider">{total.toFixed(2)} EGP</p>
            </div>
            <button 
              onClick={onCheckout}
              className="w-full flex items-center justify-center rounded-md border border-transparent bg-yellow-500 px-6 py-3 text-base font-bold text-black shadow-sm hover:bg-yellow-400 active:scale-95 transition-all"
            >
              {t('cart.checkout')} <ArrowRight className="ms-2 w-5 h-5 rtl:rotate-180" />
            </button>
            <p className="mt-4 text-center text-xs text-zinc-500">
              {t('cart.shipping_calc')}
            </p>
          </div>
        )}
      </div>
    </>
  );
};
