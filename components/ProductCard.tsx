"use client";
import Image from "next/image";
import Link from "next/link";
import { formatPrice, Product } from "@/lib/products";
import { useCartStore } from "@/store/cartStore";

export default function ProductCard({ product }: { product: Product }) {
  const { addItem, openCart } = useCartStore();

  const pct = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  const handleQuickAdd = (e: React.MouseEvent, size: string) => {
    e.preventDefault(); // Prevent navigating to product page
    addItem(product, size);
    openCart();
  };

  return (
    <Link href={`/producto/${product.id}`} className="group block">
      {/* Image */}
      <div className="relative overflow-hidden bg-[#F2F2F2] aspect-[4/5] sm:aspect-square mb-4 border border-gray-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="card-img object-cover mix-blend-multiply"
        />
        {product.tag && (
          <span className="absolute top-2 left-2 bg-[#0A0A0A] text-white text-[10px] font-black uppercase tracking-wide px-2 py-1">
            {product.tag}
          </span>
        )}
        {pct && (
          <span className="absolute top-2 right-2 bg-[#FF5500] text-white text-[10px] font-black px-2 py-1">
            -{pct}%
          </span>
        )}
        
        {/* Hover Quick Add */}
        <div className="absolute inset-x-0 bottom-0 bg-white/95 backdrop-blur-md translate-y-full group-hover:translate-y-0 transition-transform duration-300 border-t border-gray-100 p-3">
          <p className="text-[10px] font-black uppercase tracking-widest text-[#0A0A0A] text-center mb-2">
            + Quick Add
          </p>
          <div className="flex flex-wrap justify-center gap-1.5">
            {product.sizes.map((size) => (
              <button
                key={size}
                onClick={(e) => handleQuickAdd(e, size)}
                className="w-8 h-8 text-[10px] font-bold border border-gray-200 hover:border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white transition-colors"
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Info */}
      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">
        {product.brand}
      </p>
      <h3 className="text-sm font-black text-[#0A0A0A] leading-tight mb-2 line-clamp-2 group-hover:text-[#FF5500] transition-colors uppercase tracking-tight">
        {product.name}
      </h3>
      <div className="flex items-center gap-2">
        <span className="font-black text-base">{formatPrice(product.price)}</span>
        {product.originalPrice && (
          <span className="text-[12px] text-gray-400 line-through">
            {formatPrice(product.originalPrice)}
          </span>
        )}
      </div>
    </Link>
  );
}
