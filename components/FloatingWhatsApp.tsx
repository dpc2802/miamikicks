"use client";
import { MessageCircle } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/products";

export default function FloatingWhatsApp() {
  const handleClick = () => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola Miami Kicks! Necesito asesoria con mi compra.")}`;
    window.open(url, '_blank');
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-40 bg-[#0A0A0A] hover:bg-[#FF5500] text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 flex items-center justify-center group md:bottom-8 md:right-8"
      aria-label="Contactar por WhatsApp"
    >
      <MessageCircle size={24} strokeWidth={2} />
      
      {/* Tooltip */}
      <span className="absolute right-full mr-4 bg-white text-[#0A0A0A] text-[10px] font-black uppercase tracking-widest px-4 py-2 shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-gray-100">
        Asesoria 24/7
      </span>
      
      {/* Ping effect */}
      <span className="absolute flex h-full w-full inset-0">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF5500] opacity-20"></span>
      </span>
    </button>
  );
}
