"use client";
import { useState, useMemo } from "react";
import { SlidersHorizontal, ChevronDown, X } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { Product, categories } from "@/lib/products";
import Image from "next/image";
import Link from "next/link";

interface CatalogClientProps {
  initialProducts: Product[];
  title: string;
  subtitle?: string;
}

type SortOption = "newest" | "price_asc" | "price_desc";

export default function CatalogClient({ initialProducts, title, subtitle }: CatalogClientProps) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [sortOrder, setSortOrder] = useState<SortOption>("newest");
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  const sizes = useMemo(() => {
    const allSizes = initialProducts.flatMap((p) => p.sizes);
    return Array.from(new Set(allSizes)).sort((a, b) => {
      const numA = parseFloat(a);
      const numB = parseFloat(b);
      if (!isNaN(numA) && !isNaN(numB)) return numA - numB;
      return a.localeCompare(b);
    });
  }, [initialProducts]);

  const filteredProducts = useMemo(() => {
    let result = [...initialProducts];
    if (selectedSize) {
      result = result.filter((p) => p.sizes.includes(selectedSize));
    }
    if (sortOrder === "price_asc") result.sort((a, b) => a.price - b.price);
    else if (sortOrder === "price_desc") result.sort((a, b) => b.price - a.price);
    else if (sortOrder === "newest") result.sort((a, b) => (a.isNew === b.isNew ? 0 : a.isNew ? -1 : 1));
    return result;
  }, [initialProducts, selectedSize, sortOrder]);

  return (
    <div className="min-h-screen bg-white">
      {/* ── CLEAN EDITORIAL HEADER ── */}
      <div className="bg-[#0A0A0A] w-full pt-28 pb-12 md:pt-36 md:pb-16 px-4 sm:px-8 border-b-8 border-[#FF5500]">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <div className="flex items-center gap-2 text-gray-500 font-bold text-[10px] uppercase tracking-widest mb-6">
            <a href="/" className="hover:text-white transition-colors">Inicio</a>
            <span>/</span>
            <span className="text-[#FF5500]">{subtitle || "Catalogo"}</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-white uppercase leading-none tracking-tighter">
            {title}
          </h1>
        </div>
      </div>

      {/* ── EDITORIAL TOOLBAR ── */}
      <div className="sticky top-[60px] md:top-[70px] z-40 bg-white/80 backdrop-blur-xl border-b border-gray-100 transition-all">
        
        {/* Categories Horizontal Menu */}
        <div className="border-b border-gray-100/50 bg-white/40">
          <div className="px-4 sm:px-8 py-3 overflow-x-auto no-scrollbar">
            <div className="flex items-center gap-6 min-w-max">
              <Link href="/catalogo" className="text-[10px] font-black uppercase tracking-widest hover:text-[#FF5500] transition-colors text-[#0A0A0A]">
                Todo el Catalogo
              </Link>
              {categories.map(c => (
                <Link key={c.slug} href={`/categoria/${c.slug}`} className="text-[10px] font-black uppercase tracking-widest hover:text-[#FF5500] transition-colors text-gray-500">
                  {c.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="px-4 sm:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          <div className="flex items-center gap-6 w-full sm:w-auto">
            <button
              onClick={() => setIsFiltersOpen(!isFiltersOpen)}
              className="flex items-center gap-2 text-[#0A0A0A] font-black uppercase text-xs tracking-widest hover:text-[#FF5500] transition-colors"
            >
              <SlidersHorizontal size={14} />
              {selectedSize ? `Talla: ${selectedSize}` : "Filtrar por Talla"}
            </button>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest hidden sm:block">
              {filteredProducts.length} Items
            </span>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              Ordenar:
            </span>
            <div className="relative">
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as SortOption)}
                className="appearance-none bg-transparent border-none text-xs font-black uppercase tracking-wide text-[#0A0A0A] pr-6 outline-none cursor-pointer"
              >
                <option value="newest">Mas Recientes</option>
                <option value="price_asc">Menor Precio</option>
                <option value="price_desc">Mayor Precio</option>
              </select>
              <ChevronDown size={14} className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400" />
            </div>
          </div>
        </div>

        {/* Expandable Sizes Panel */}
        <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isFiltersOpen ? 'max-h-48 border-t border-gray-100 opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="px-4 sm:px-8 py-6 bg-gray-50 flex flex-wrap gap-2">
            <button
              onClick={() => { setSelectedSize(null); setIsFiltersOpen(false); }}
              className={`px-4 py-2 text-xs font-black uppercase tracking-widest transition-colors ${!selectedSize ? 'bg-[#0A0A0A] text-white' : 'bg-white text-[#0A0A0A] border border-gray-200 hover:border-gray-400'}`}
            >
              Todas
            </button>
            {sizes.map(size => (
              <button
                key={size}
                onClick={() => { setSelectedSize(size); setIsFiltersOpen(false); }}
                className={`px-4 py-2 text-xs font-black uppercase tracking-widest transition-colors ${selectedSize === size ? 'bg-[#0A0A0A] text-white' : 'bg-white text-[#0A0A0A] border border-gray-200 hover:border-gray-400'}`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── CLEAN GRID ── */}
      <div className="px-4 sm:px-8 py-12 md:py-24">
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-3 gap-y-8 sm:gap-x-6 sm:gap-y-16">
            {filteredProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <p className="text-4xl font-black uppercase tracking-tighter mb-4 text-gray-300">Vacío</p>
            <p className="text-sm text-gray-500 font-medium max-w-sm mb-6">
              No encontramos productos en esa talla.
            </p>
            <button
              onClick={() => setSelectedSize(null)}
              className="border-b-2 border-[#0A0A0A] text-[#0A0A0A] font-black uppercase text-xs tracking-widest pb-1 hover:text-[#FF5500] hover:border-[#FF5500] transition-colors"
            >
              Ver Toda la Coleccion
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
