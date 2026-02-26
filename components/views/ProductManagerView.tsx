
import React, { useState } from 'react';
import { Product, ProductVariant } from '../../types';

interface ProductManagerViewProps {
  products: Product[];
  onUpdate: (products: Product[]) => void;
}

export const ProductManagerView: React.FC<ProductManagerViewProps> = ({ products, onUpdate }) => {
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [showModal, setShowModal] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    if (products.find(p => p.id === editingProduct.id)) {
      onUpdate(products.map(p => p.id === editingProduct.id ? editingProduct : p));
    } else {
      onUpdate([editingProduct, ...products]);
    }
    setShowModal(false);
    setEditingProduct(null);
  };

  const handleAddNew = () => {
    setEditingProduct({
      id: Math.random().toString(36).substr(2, 9),
      title: '',
      image: '',
      description: '',
      basePrice: 0,
      variants: [],
      status: 'Draft'
    });
    setShowModal(true);
  };

  const handleAddVariant = () => {
    if (!editingProduct) return;
    const newVariant: ProductVariant = {
      id: Math.random().toString(36).substr(2, 5),
      name: 'Size',
      value: '100g',
      price: editingProduct.basePrice
    };
    setEditingProduct({
      ...editingProduct,
      variants: [...editingProduct.variants, newVariant]
    });
  };

  const handleRemoveVariant = (id: string) => {
    if (!editingProduct) return;
    setEditingProduct({
      ...editingProduct,
      variants: editingProduct.variants.filter(v => v.id !== id)
    });
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this product permanently?')) {
      onUpdate(products.filter(p => p.id !== id));
    }
  };

  return (
    <div className="animate-in slide-in-from-bottom-2 duration-300">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Storefront Manager</h2>
          <p className="text-slate-500 text-sm">Manage dynamic products and offerings on your homepage.</p>
        </div>
        <button 
          onClick={handleAddNew}
          className="px-6 py-3 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/20 hover:bg-primaryDark flex items-center gap-2"
        >
          <i className="fa-solid fa-plus"></i> Add Product
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm group">
            <div className="aspect-video relative overflow-hidden">
               <img src={product.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform" alt={product.title} />
               <div className="absolute top-4 left-4">
                  <span className={`px-2.5 py-1 rounded-full text-[9px] font-black uppercase ${product.status === 'Active' ? 'bg-primary text-white' : 'bg-slate-200 text-slate-500'}`}>
                    {product.status}
                  </span>
               </div>
            </div>
            <div className="p-6">
               <h3 className="font-bold text-slate-800 mb-2 truncate">{product.title}</h3>
               <div className="text-xl font-black text-slate-900 mb-4">${product.basePrice.toFixed(2)}</div>
               <div className="flex gap-2">
                  <button 
                    onClick={() => { setEditingProduct(product); setShowModal(true); }}
                    className="flex-1 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold rounded-lg text-xs transition-colors"
                  >
                    Edit Details
                  </button>
                  <button 
                    onClick={() => handleDelete(product.id)}
                    className="p-2 text-slate-300 hover:text-red-500 transition-colors"
                  >
                    <i className="fa-solid fa-trash-can"></i>
                  </button>
               </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && editingProduct && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl p-10 overflow-y-auto max-h-[90vh] no-scrollbar">
             <div className="flex justify-between items-center mb-8">
               <h3 className="text-2xl font-black text-slate-900">Product Studio</h3>
               <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600">
                  <i className="fa-solid fa-xmark text-xl"></i>
               </button>
             </div>
             
             <form onSubmit={handleSave} className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                   <div>
                      <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Title</label>
                      <input 
                        required 
                        type="text" 
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary outline-none font-bold"
                        value={editingProduct.title}
                        onChange={e => setEditingProduct({...editingProduct, title: e.target.value})}
                      />
                   </div>
                   <div>
                      <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Base Price ($)</label>
                      <input 
                        required 
                        type="number" 
                        step="0.01"
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary outline-none font-bold"
                        value={editingProduct.basePrice}
                        onChange={e => setEditingProduct({...editingProduct, basePrice: parseFloat(e.target.value)})}
                      />
                   </div>
                </div>

                <div>
                   <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Image URL</label>
                   <input 
                     type="text" 
                     className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary outline-none font-mono text-xs"
                     value={editingProduct.image}
                     onChange={e => setEditingProduct({...editingProduct, image: e.target.value})}
                     placeholder="https://images.unsplash.com/..."
                   />
                </div>

                <div>
                   <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Description (HTML Supported)</label>
                   <textarea 
                     rows={4}
                     className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary outline-none text-sm leading-relaxed font-medium resize-none"
                     value={editingProduct.description}
                     onChange={e => setEditingProduct({...editingProduct, description: e.target.value})}
                     placeholder="<strong>Package includes...</strong>"
                   />
                </div>

                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                   <div className="flex justify-between items-center mb-6">
                      <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest">Shopify-style Variants</h4>
                      <button 
                        type="button" 
                        onClick={handleAddVariant}
                        className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-black uppercase rounded-full hover:bg-primary/20 transition-colors"
                      >
                         + Add Option
                      </button>
                   </div>
                   
                   <div className="space-y-4">
                      {editingProduct.variants.map((v) => (
                         <div key={v.id} className="flex gap-4 items-end animate-in fade-in slide-in-from-top-1">
                            <div className="flex-1">
                               <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Option Name</label>
                               <input 
                                 type="text" 
                                 className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold"
                                 value={v.name}
                                 onChange={e => {
                                   const newVariants = editingProduct.variants.map(varItem => 
                                     varItem.id === v.id ? {...varItem, name: e.target.value} : varItem
                                   );
                                   setEditingProduct({...editingProduct, variants: newVariants});
                                 }}
                               />
                            </div>
                            <div className="flex-1">
                               <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Value</label>
                               <input 
                                 type="text" 
                                 className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold"
                                 value={v.value}
                                 onChange={e => {
                                   const newVariants = editingProduct.variants.map(varItem => 
                                     varItem.id === v.id ? {...varItem, value: e.target.value} : varItem
                                   );
                                   setEditingProduct({...editingProduct, variants: newVariants});
                                 }}
                               />
                            </div>
                            <div className="w-24">
                               <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Price ($)</label>
                               <input 
                                 type="number" 
                                 step="0.01"
                                 className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold"
                                 value={v.price}
                                 onChange={e => {
                                   const newVariants = editingProduct.variants.map(varItem => 
                                     varItem.id === v.id ? {...varItem, price: parseFloat(e.target.value)} : varItem
                                   );
                                   setEditingProduct({...editingProduct, variants: newVariants});
                                 }}
                               />
                            </div>
                            <button 
                               type="button" 
                               onClick={() => handleRemoveVariant(v.id)}
                               className="p-2 text-slate-300 hover:text-red-500 mb-1"
                            >
                               <i className="fa-solid fa-trash-can text-sm"></i>
                            </button>
                         </div>
                      ))}
                      {editingProduct.variants.length === 0 && (
                         <div className="text-center py-4 text-slate-400 italic text-xs">No variations defined. Base price will be used.</div>
                      )}
                   </div>
                </div>

                <div className="flex items-center gap-6 pt-4 border-t border-slate-100">
                   <div className="flex-1 flex gap-2">
                      <button 
                        type="button"
                        onClick={() => setEditingProduct({...editingProduct, status: 'Active'})}
                        className={`flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-widest border transition-all ${editingProduct.status === 'Active' ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20' : 'bg-white border-slate-200 text-slate-400'}`}
                      >
                         Active
                      </button>
                      <button 
                        type="button"
                        onClick={() => setEditingProduct({...editingProduct, status: 'Draft'})}
                        className={`flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-widest border transition-all ${editingProduct.status === 'Draft' ? 'bg-slate-900 border-slate-900 text-white shadow-lg shadow-black/20' : 'bg-white border-slate-200 text-slate-400'}`}
                      >
                         Draft
                      </button>
                   </div>
                   <button 
                     type="submit"
                     className="px-12 py-4 bg-primary text-white font-black uppercase text-xs tracking-[0.2em] rounded-2xl hover:bg-primaryDark transition-all active:scale-95 shadow-xl shadow-primary/20"
                   >
                     Deploy Product
                   </button>
                </div>
             </form>
          </div>
        </div>
      )}
    </div>
  );
};
