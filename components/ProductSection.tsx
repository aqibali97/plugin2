
import React from 'react';
import { Product } from '../types';

interface ProductSectionProps {
  products: Product[];
}

export const ProductSection: React.FC<ProductSectionProps> = ({ products }) => {
  // We ensure exactly 4 products are displayed as requested
  const displayProducts = products.length >= 4 ? products.slice(0, 4) : products;

  return (
    <section className="py-24 bg-white border-t border-slate-100">
      <div className="max-w-[1720px] mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-[11px] font-black uppercase tracking-[0.2em] rounded-full mb-4">Official Store</div>
          <h2 className="text-3xl lg:text-5xl font-merriweather font-black text-slate-900 mb-4">
            Professional Label Solutions
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto font-medium text-lg leading-relaxed">
            Streamline your food business with our regulatory-ready packaging and software bundles.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 xl:gap-12">
          {displayProducts.map((product) => (
            <div key={product.id} className="group flex flex-col bg-white rounded-3xl p-5 border border-slate-100 hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] transition-all duration-500">
              {/* Product Image */}
              <div className="aspect-square bg-slate-50 rounded-2xl overflow-hidden mb-6 relative">
                 <img 
                   src={product.image} 
                   alt={product.title} 
                   className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              
              {/* Product Info */}
              <div className="flex flex-col flex-grow">
                <h3 className="text-xl font-black text-slate-900 mb-3 leading-tight group-hover:text-primary transition-colors min-h-[3rem]">
                   {product.title}
                </h3>
                
                <div className="text-2xl font-black text-slate-900 mb-8">
                   ${product.basePrice.toFixed(2)}
                </div>

                <button className="w-full py-4 bg-slate-900 text-white font-black uppercase text-xs tracking-[0.2em] rounded-2xl hover:bg-primary shadow-lg shadow-black/5 hover:shadow-primary/20 transition-all active:scale-95 flex items-center justify-center gap-2 group/btn">
                   Order Now
                   <i className="fa-solid fa-arrow-right text-[10px] group-hover/btn:translate-x-1 transition-transform"></i>
                </button>
              </div>
            </div>
          ))}

          {/* Fallback placeholders to maintain 4 columns if products are deleted */}
          {displayProducts.length < 4 && [...Array(4 - displayProducts.length)].map((_, i) => (
            <div key={`placeholder-${i}`} className="bg-slate-50/50 rounded-3xl p-5 border-2 border-dashed border-slate-100 flex flex-col opacity-60">
              <div className="aspect-square bg-slate-100/50 rounded-2xl mb-6 flex items-center justify-center">
                 <i className="fa-solid fa-plus text-3xl text-slate-200"></i>
              </div>
              <div className="space-y-4">
                 <div className="h-6 bg-slate-100 rounded-full w-3/4"></div>
                 <div className="h-8 bg-slate-100 rounded-full w-1/2"></div>
                 <div className="h-12 bg-slate-100 rounded-2xl w-full"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
