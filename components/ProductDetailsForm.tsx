"use client";
import { useState } from "react";
import { Product } from "@/lib/products";
import { useCartStore } from "@/store/cartStore";

export default function ProductDetailsForm({ product }: { product: Product }) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [error, setError] = useState(false);
  const { addItem, openCart } = useCartStore();

  const handleAddToCart = () => {
    if (!selectedSize) {
      setError(true);
      return;
    }
    setError(false);
    addItem(product, selectedSize);
    openCart();
  };

  return (
    <div className="mt-8 md:mt-12">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-black uppercase tracking-widest text-[#0A0A0A]">Selecciona tu talla</span>
          <button className="text-[10px] font-bold text-gray-400 hover:text-[#0A0A0A] transition-colors uppercase tracking-widest underline">Guia de tallas</button>
        </div>
        
        <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
          {product.sizes.map((size) => (
            <button
              key={size}
              onClick={() => { setSelectedSize(size); setError(false); }}
              className={`py-3 text-sm font-black transition-colors border ${selectedSize === size ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]' : 'bg-white text-[#0A0A0A] border-gray-200 hover:border-[#0A0A0A]'}`}
            >
              {size}
            </button>
          ))}
        </div>
        {error && <p className="text-[#FF5500] text-xs font-bold uppercase tracking-wide mt-3 animate-pulse">Debes seleccionar una talla para continuar.</p>}
      </div>

      <button 
        onClick={handleAddToCart}
        className="w-full bg-[#FF5500] hover:bg-[#E64D00] text-white font-black py-5 text-sm uppercase tracking-widest transition-colors mb-6 flex items-center justify-center gap-2 group"
      >
        <span className="group-hover:scale-105 transition-transform">Anadir al Carrito</span>
      </button>

      {/* Trust Badges */}
      <div className="space-y-4 border-t border-gray-100 pt-8 mt-8">
        <div className="flex gap-4 items-start">
          <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
          </div>
          <div>
            <h4 className="font-black text-xs uppercase tracking-widest text-[#0A0A0A] mb-1">100% Original Garantizado</h4>
            <p className="text-[11px] text-gray-500 font-medium leading-relaxed uppercase tracking-wider">Verificacion estricta en Miami, FL.</p>
          </div>
        </div>
        <div className="flex gap-4 items-start">
          <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0 mt-0.5">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FF5500" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
          </div>
          <div>
            <h4 className="font-black text-xs uppercase tracking-widest text-[#0A0A0A] mb-1">Envio Internacional Incluido</h4>
            <p className="text-[11px] text-gray-500 font-medium leading-relaxed uppercase tracking-wider">Sin aduanas ni sorpresas al recibir.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
