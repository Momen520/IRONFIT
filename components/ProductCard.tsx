
import React from 'react';
import { Plus, Star } from 'lucide-react';
import { Product } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const { t } = useLanguage();
  
  return (
    <div className="group relative bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden hover:border-yellow-500/50 transition-all duration-300 flex flex-col">
      <div className="relative aspect-square overflow-hidden bg-zinc-800">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500" 
        />
        <div className="absolute top-2 end-2 bg-black/70 backdrop-blur px-2 py-1 rounded-md flex items-center gap-1">
            <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
            <span className="text-xs font-bold text-white">{product.rating}</span>
        </div>
      </div>
      
      <div className="p-4 flex flex-col flex-grow text-start">
        <span className="text-xs text-yellow-500 uppercase tracking-wider font-semibold mb-1">{t(`categories.${product.category}`)}</span>
        <h3 className="text-lg font-bold text-white mb-2 line-clamp-2 h-14">{product.name}</h3>
        <p className="text-zinc-400 text-sm mb-4 line-clamp-2 flex-grow">{product.description}</p>
        
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-zinc-800">
          <span className="text-2xl font-bold text-white font-['Teko']">{product.price.toFixed(0)} EGP</span>
          <button 
            onClick={() => onAddToCart(product)}
            className="bg-yellow-500 hover:bg-yellow-400 text-black p-2 rounded-lg transition-colors flex items-center justify-center group-active:scale-95"
          >
            <Plus className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
};