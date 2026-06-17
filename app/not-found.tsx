import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/products";

export default function NotFound() {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola Miami Kicks! Me perdi en la pagina web buscando un producto.")}`;

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex flex-col items-center justify-center relative overflow-hidden px-4 text-center">
      {/* Massive Background Text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden mix-blend-overlay">
        <h1 className="text-[35vw] font-black text-white whitespace-nowrap opacity-10 select-none tracking-tighter">
          404
        </h1>
      </div>

      <div className="relative z-10 flex flex-col items-center">
        <span className="w-4 h-4 rounded-full bg-[#FF5500] animate-pulse mb-8" />
        
        <h2 className="text-5xl md:text-7xl lg:text-9xl font-black text-white uppercase leading-[0.85] tracking-tighter mb-6">
          Te perdiste<br />en <span className="text-[#FF5500]">Miami.</span>
        </h2>
        
        <p className="text-gray-400 text-sm md:text-base max-w-md mx-auto leading-relaxed mb-12 font-medium">
          La zapatilla o pagina que estas buscando no existe o fue retirada. No dejes que eso arruine tu estilo.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center">
          <Link
            href="/catalogo"
            className="group bg-white hover:bg-gray-100 text-[#0A0A0A] font-black px-8 py-4 uppercase text-sm tracking-widest flex items-center justify-center gap-3 transition-all"
          >
            Volver al Catalogo
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-transparent border border-white/30 hover:border-white text-white font-black px-8 py-4 uppercase text-sm tracking-widest flex items-center justify-center gap-3 transition-all"
          >
            <MessageCircle size={18} /> Pedir Ayuda
          </a>
        </div>
      </div>
    </div>
  );
}
