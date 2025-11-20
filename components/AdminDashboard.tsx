
import React, { useState } from 'react';
import { X, Plus, Edit, Trash2, Save, AlertTriangle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useProducts } from '../contexts/ProductContext';
import { Product, ProductCategory } from '../types';

interface AdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
}

const ADMIN_PASSWORD = "momenkhled01273407294";

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ isOpen, onClose }) => {
  const { t } = useLanguage();
  const { products, addProduct, updateProduct, deleteProduct } = useProducts();
  
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [error, setError] = useState('');

  // Edit/Add State
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);
  const [isAdding, setIsAdding] = useState(false);

  // Delete Confirmation State
  const [productToDelete, setProductToDelete] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setError('');
    } else {
      setError(t('admin.access_denied'));
    }
  };

  const handleSave = () => {
    if (!editingProduct) return;
    
    // Basic validation
    if (!editingProduct.name || !editingProduct.price) return;

    if (isAdding) {
        addProduct({
            name: editingProduct.name,
            price: Number(editingProduct.price),
            category: editingProduct.category || ProductCategory.SPORTSWEAR,
            image: editingProduct.image || 'https://picsum.photos/400/400?random=' + Date.now(),
            description: editingProduct.description || '',
        });
    } else if (editingProduct.id) {
        updateProduct(editingProduct.id, {
            ...editingProduct,
            price: Number(editingProduct.price)
        });
    }

    setEditingProduct(null);
    setIsAdding(false);
  };

  const startEdit = (product: Product) => {
    setEditingProduct(product);
    setIsAdding(false);
  };

  const startAdd = () => {
    setEditingProduct({
        name: '',
        price: 0,
        category: ProductCategory.SPORTSWEAR,
        description: '',
        image: ''
    });
    setIsAdding(true);
  };

  const initiateDelete = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setProductToDelete(id);
  };

  const confirmDelete = () => {
    if (productToDelete) {
        deleteProduct(productToDelete);
        setProductToDelete(null);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-5xl bg-zinc-900 border border-yellow-600/30 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 border-b border-zinc-800 flex justify-between items-center bg-black">
          <h2 className="text-2xl font-bold text-white font-['Teko'] tracking-wider uppercase">
            <span className="text-yellow-500">IRON</span>ADMIN
          </h2>
          <button onClick={onClose} className="text-zinc-400 hover:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {!isAuthenticated ? (
            <div className="flex flex-col items-center justify-center h-64 space-y-4">
              <h3 className="text-xl text-white font-bold">{t('admin.login_title')}</h3>
              <form onSubmit={handleLogin} className="flex flex-col gap-4 w-full max-w-xs">
                <input
                  type="password"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder={t('admin.password_placeholder')}
                  className="bg-zinc-800 border border-zinc-700 text-white rounded-lg px-4 py-2 focus:outline-none focus:border-yellow-500 text-center"
                />
                <button type="submit" className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-2 rounded-lg">
                  {t('admin.enter')}
                </button>
                {error && <p className="text-red-500 text-sm text-center font-bold">{error}</p>}
              </form>
            </div>
          ) : (
            <div className="space-y-6">
              
              {/* Toolbar */}
              <div className="flex justify-between items-center">
                <h3 className="text-xl text-white font-bold uppercase">{t('admin.dashboard')}</h3>
                {!editingProduct && (
                    <button onClick={startAdd} className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-4 py-2 rounded-lg flex items-center gap-2">
                    <Plus className="w-5 h-5" /> {t('admin.add_product')}
                    </button>
                )}
              </div>

              {/* Form */}
              {editingProduct && (
                <div className="bg-zinc-800/50 p-6 rounded-xl border border-yellow-500/30 space-y-4 animate-in fade-in slide-in-from-top-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-zinc-400 text-sm mb-1">{t('admin.name')}</label>
                        <input 
                            type="text" 
                            value={editingProduct.name} 
                            onChange={e => setEditingProduct({...editingProduct, name: e.target.value})}
                            className="w-full bg-black border border-zinc-700 rounded p-2 text-white focus:border-yellow-500 outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-zinc-400 text-sm mb-1">{t('admin.price')}</label>
                        <input 
                            type="number" 
                            value={editingProduct.price} 
                            onChange={e => setEditingProduct({...editingProduct, price: Number(e.target.value)})}
                            className="w-full bg-black border border-zinc-700 rounded p-2 text-white focus:border-yellow-500 outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-zinc-400 text-sm mb-1">{t('admin.category')}</label>
                        <select 
                            value={editingProduct.category} 
                            onChange={e => setEditingProduct({...editingProduct, category: e.target.value as ProductCategory})}
                            className="w-full bg-black border border-zinc-700 rounded p-2 text-white focus:border-yellow-500 outline-none"
                        >
                            {Object.values(ProductCategory).map(c => (
                                <option key={c} value={c}>{c}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-zinc-400 text-sm mb-1">{t('admin.image_url')}</label>
                        <input 
                            type="text" 
                            value={editingProduct.image} 
                            onChange={e => setEditingProduct({...editingProduct, image: e.target.value})}
                            className="w-full bg-black border border-zinc-700 rounded p-2 text-white focus:border-yellow-500 outline-none"
                        />
                    </div>
                    <div className="md:col-span-2">
                        <label className="block text-zinc-400 text-sm mb-1">{t('admin.description')}</label>
                        <textarea 
                            value={editingProduct.description} 
                            onChange={e => setEditingProduct({...editingProduct, description: e.target.value})}
                            className="w-full bg-black border border-zinc-700 rounded p-2 text-white focus:border-yellow-500 outline-none h-24"
                        />
                    </div>
                  </div>
                  <div className="flex justify-end gap-2 pt-4">
                    <button onClick={() => setEditingProduct(null)} className="px-4 py-2 rounded bg-zinc-700 hover:bg-zinc-600 text-white">{t('admin.cancel')}</button>
                    <button onClick={handleSave} className="px-4 py-2 rounded bg-yellow-500 hover:bg-yellow-400 text-black font-bold">{t('admin.save')}</button>
                  </div>
                </div>
              )}

              {/* Product List */}
              <div className="grid grid-cols-1 gap-4">
                {products.map(product => (
                    <div key={product.id} className="bg-zinc-800/30 border border-zinc-800 p-4 rounded-lg flex items-center gap-4 hover:border-zinc-600 transition-colors">
                        <img src={product.image} alt={product.name} className="w-16 h-16 object-cover rounded bg-zinc-900" />
                        <div className="flex-1">
                            <h4 className="font-bold text-white text-lg">{product.name}</h4>
                            <p className="text-yellow-500 font-['Teko'] text-xl">{product.price.toFixed(0)} EGP</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <button onClick={() => startEdit(product)} className="p-2 text-zinc-400 hover:text-yellow-500 bg-zinc-900 rounded-lg">
                                <Edit className="w-5 h-5" />
                            </button>
                            <button 
                                onClick={(e) => initiateDelete(e, product.id)} 
                                className="p-2 text-zinc-400 hover:text-red-500 bg-zinc-900 rounded-lg"
                            >
                                <Trash2 className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Custom Delete Confirmation Modal */}
      {productToDelete && (
        <div className="fixed inset-0 z-[110] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-zinc-900 border border-red-500/50 rounded-xl p-6 max-w-sm w-full shadow-2xl transform scale-100 animate-in fade-in zoom-in-95 duration-200">
                <div className="flex flex-col items-center text-center mb-4">
                    <div className="bg-red-500/10 p-3 rounded-full mb-3">
                        <AlertTriangle className="w-8 h-8 text-red-500" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">{t('admin.delete')}?</h3>
                    <p className="text-zinc-400">{t('admin.confirm_delete')}</p>
                </div>
                <div className="flex justify-center gap-3">
                    <button 
                        onClick={() => setProductToDelete(null)}
                        className="px-5 py-2.5 rounded-lg bg-zinc-800 text-white hover:bg-zinc-700 transition-colors font-medium"
                    >
                        {t('admin.cancel')}
                    </button>
                    <button 
                        onClick={confirmDelete}
                        className="px-5 py-2.5 rounded-lg bg-red-600 text-white hover:bg-red-700 font-bold transition-colors"
                    >
                        {t('admin.delete')}
                    </button>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};