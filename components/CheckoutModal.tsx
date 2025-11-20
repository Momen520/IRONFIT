
import React, { useState } from 'react';
import { X, AlertTriangle, Smartphone } from 'lucide-react';
import { CartItem } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  total: number;
  onConfirmOrder: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose, cartItems, total, onConfirmOrder }) => {
  const { t, language } = useLanguage();
  
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    altPhone: '',
    address: ''
  });
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.fullName || !formData.phone || !formData.address) {
      setError(t('checkout.fill_all'));
      return;
    }

    // Construct WhatsApp Message
    const itemsList = cartItems.map(item => `- ${item.name} (x${item.quantity}) - ${item.price} EGP`).join('\n');
    const orderTotal = total.toFixed(0);
    
    const message = `
*New Order / طلب جديد - IronFit* 🏋️‍♂️

*Customer Details:*
👤 Name: ${formData.fullName}
📱 Phone: ${formData.phone}
📞 Alt Phone: ${formData.altPhone || 'N/A'}
📍 Address: ${formData.address}

*Order Items:*
${itemsList}

💰 *Total: ${orderTotal} EGP*

⚠️ *Note:* 100 EGP deposit required for confirmation.
    `.trim();

    const encodedMessage = encodeURIComponent(message);
    const whatsappNumber = '201273407294'; // Egypt code + number
    const url = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    // Open WhatsApp
    window.open(url, '_blank');
    
    // Close and potentially clear cart
    onConfirmOrder();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[80] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-zinc-900 border border-yellow-600/30 rounded-2xl shadow-2xl w-full max-w-md flex flex-col animate-in fade-in zoom-in-95 duration-300 my-auto">
        
        {/* Header */}
        <div className="p-5 border-b border-zinc-800 flex items-center justify-between bg-black rounded-t-2xl">
          <h2 className="text-2xl font-bold text-white font-['Teko'] uppercase tracking-wider">
            {t('checkout.title')}
          </h2>
          <button onClick={onClose} className="text-zinc-400 hover:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          
          {/* Warning Box */}
          <div className="bg-yellow-900/20 border border-yellow-500/50 rounded-lg p-4 flex gap-3 items-start">
            <div className="bg-yellow-500/10 p-2 rounded-full flex-shrink-0">
                <AlertTriangle className="w-6 h-6 text-yellow-500" />
            </div>
            <div>
                <h4 className="text-yellow-500 font-bold text-sm uppercase mb-1">{t('checkout.warning_title')}</h4>
                <p className="text-zinc-300 text-sm leading-relaxed">
                    {t('checkout.warning_text')}
                </p>
            </div>
          </div>

          <div className="space-y-3">
            <div>
                <label className="block text-zinc-400 text-xs uppercase font-bold mb-1">{t('checkout.full_name')}</label>
                <input 
                    type="text" 
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full bg-black border border-zinc-700 rounded-lg px-4 py-3 text-white placeholder-zinc-600 focus:border-yellow-500 focus:outline-none transition-colors"
                />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                    <label className="block text-zinc-400 text-xs uppercase font-bold mb-1">{t('checkout.phone')}</label>
                    <input 
                        type="tel" 
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full bg-black border border-zinc-700 rounded-lg px-4 py-3 text-white placeholder-zinc-600 focus:border-yellow-500 focus:outline-none transition-colors"
                    />
                </div>
                <div>
                    <label className="block text-zinc-400 text-xs uppercase font-bold mb-1">{t('checkout.alt_phone')}</label>
                    <input 
                        type="tel" 
                        name="altPhone"
                        value={formData.altPhone}
                        onChange={handleChange}
                        className="w-full bg-black border border-zinc-700 rounded-lg px-4 py-3 text-white placeholder-zinc-600 focus:border-yellow-500 focus:outline-none transition-colors"
                    />
                </div>
            </div>

            <div>
                <label className="block text-zinc-400 text-xs uppercase font-bold mb-1">{t('checkout.address')}</label>
                <textarea 
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    rows={3}
                    className="w-full bg-black border border-zinc-700 rounded-lg px-4 py-3 text-white placeholder-zinc-600 focus:border-yellow-500 focus:outline-none transition-colors resize-none"
                />
            </div>
          </div>

          {error && <p className="text-red-500 text-sm font-bold text-center">{error}</p>}

          <div className="pt-2">
            <button 
                type="submit"
                className="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-4 rounded-lg transition-all flex items-center justify-center gap-2 shadow-lg shadow-green-900/20 active:scale-95"
            >
                <Smartphone className="w-5 h-5" /> {t('checkout.complete_order')}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};
