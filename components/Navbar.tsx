"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { ShoppingBag, Menu, X, Search } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { categories } from "@/lib/products";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { openCart, totalItems } = useCartStore();
  const count = totalItems();
  const pathname = usePathname();

  // Detect scroll for premium glass effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? "bg-white/85 backdrop-blur-lg border-b border-gray-100 shadow-sm py-2" 
          : "bg-white border-b border-transparent py-4"
      }`}
    >
      <div className="max-w-[90rem] mx-auto px-4 sm:px-8 flex items-center justify-between gap-8">
        
        {/* Left Side: Logo */}
        <Link href="/" className="font-black text-2xl md:text-3xl tracking-tighter uppercase flex-shrink-0">
          MIAMI <span className="text-[#FF5500]">KICKS</span> CO.
        </Link>

        {/* Center: Desktop Links */}
        <div className="hidden lg:flex items-center gap-8">
          <Link href="/catalogo" className={`text-xs font-black uppercase tracking-widest transition-colors ${pathname === '/catalogo' ? 'text-[#FF5500]' : 'text-[#0A0A0A] hover:text-[#FF5500]'}`}>
            Catalogo
          </Link>
          {categories.slice(0, 3).map((c) => (
            <Link key={c.slug} href={`/categoria/${c.slug}`} className={`text-xs font-black uppercase tracking-widest transition-colors ${pathname === `/categoria/${c.slug}` ? 'text-[#FF5500]' : 'text-gray-500 hover:text-[#0A0A0A]'}`}>
              {c.name}
            </Link>
          ))}
        </div>
        <div className="flex-1 lg:hidden"></div>

        {/* Right Side: Icons */}
        <div className="flex items-center gap-4 flex-shrink-0 justify-end">
          <button className="hidden sm:flex items-center p-2 text-[#0A0A0A] hover:text-[#FF5500] transition-colors">
            <Search size={20} strokeWidth={2} />
          </button>
          
          <button
            onClick={() => openCart()}
            className="relative p-2 text-[#0A0A0A] hover:text-[#FF5500] transition-colors flex items-center gap-2"
          >
            <div className="relative">
              <ShoppingBag size={20} strokeWidth={2} />
              {count > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#FF5500] text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center leading-none ring-2 ring-white">
                  {count > 9 ? "9+" : count}
                </span>
              )}
            </div>
          </button>
          
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden p-2 text-[#0A0A0A] transition-colors"
          >
            {open ? <X size={24} strokeWidth={2} /> : <Menu size={24} strokeWidth={2} />}
          </button>
        </div>
      </div>

      {/* Mobile menu full screen overlay */}
      <div 
        className={`fixed inset-0 bg-white z-40 transition-transform duration-500 lg:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        style={{ top: '60px' }} // Approx height of mobile header
      >
        <nav className="h-full overflow-y-auto px-6 py-8 flex flex-col gap-6">
          <Link href="/catalogo" onClick={() => setOpen(false)} className={`text-2xl font-black uppercase tracking-tighter border-b border-gray-100 pb-4 transition-colors ${pathname === '/catalogo' ? 'text-[#FF5500]' : 'text-[#0A0A0A]'}`}>
            Todo el Catalogo
          </Link>
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/categoria/${c.slug}`}
              onClick={() => setOpen(false)}
              className={`text-2xl font-black uppercase tracking-tighter border-b border-gray-100 pb-4 transition-colors ${pathname === `/categoria/${c.slug}` ? 'text-[#FF5500]' : 'text-gray-500 hover:text-[#0A0A0A]'}`}
            >
              {c.name}
            </Link>
          ))}
          
          <div className="mt-8 pt-8 border-t-4 border-[#0A0A0A]">
            <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-4">Soporte</p>
            <div className="flex flex-col gap-4">
              <Link href="/garantia" onClick={() => setOpen(false)} className="text-sm font-bold uppercase tracking-widest text-[#0A0A0A]">Garantia de Autenticidad</Link>
              <Link href="/politicas-de-envio" onClick={() => setOpen(false)} className="text-sm font-bold uppercase tracking-widest text-[#0A0A0A]">Politicas de Envio</Link>
              <Link href="/faq" onClick={() => setOpen(false)} className="text-sm font-bold uppercase tracking-widest text-[#0A0A0A]">Preguntas Frecuentes</Link>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
