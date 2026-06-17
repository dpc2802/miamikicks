import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, HelpCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Preguntas Frecuentes | Miami Kicks Co.",
  description: "Resuelve todas tus dudas sobre como comprar sneakers originales directo desde Miami.",
};

export default function FAQPage() {
  const faqs = [
    {
      q: "¿Como funciona el proceso de compra?",
      a: "Actualmente operamos con un modelo de trato directo para evitar sobrecostos de plataformas de pago. Eliges tus sneakers en el catalogo, haces clic en 'Quick Add' o agregas al carrito, luego haces clic en 'Pedir por WhatsApp' y nos pondremos en contacto contigo de inmediato para coordinar el pago (transferencia, Nequi, Bancolombia) y tomar tus datos de envio exactos."
    },
    {
      q: "¿Aceptan tarjetas de credito?",
      a: "Por el momento, los pagos se procesan directamente via transferencia bancaria en Colombia (Nequi, Bancolombia, Davivienda) para mantener los precios sin las altas comisiones de intermediarios internacionales."
    },
    {
      q: "¿Hacen envios fuera de Colombia?",
      a: "No, actualmente nuestra ruta logistica exclusiva y asegurada es Miami -> Colombia."
    },
    {
      q: "¿Venden sneakers bajo pedido (Personal Shopper)?",
      a: "¡Claro que si! Si buscas una talla especifica de un Travis Scott, un Off-White o cualquier par super codiciado que no esta en el catalogo actual, escribenos por WhatsApp. Nuestro equipo de sourcing en Miami lo buscara por ti en las mejores boutiques y revendedores verificados."
    },
    {
      q: "¿Puedo devolver un producto si no me queda?",
      a: "Al ser productos de importacion directa internacional y de alto valor (muchos de ellos coleccionables o en condicion de 'deadstock'), todas las ventas son finales. Te pedimos estar 100% seguro de tu talla (en formato US) antes de concretar la compra con nuestro asesor por WhatsApp."
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      {/* ── PREMIUM EDITORIAL HERO ── */}
      <div className="relative bg-[#0A0A0A] w-full pt-32 pb-24 md:pt-48 md:pb-32 px-4 sm:px-8 overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,_#FF5500_0%,_transparent_50%)]" />
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
          <div>
            <span className="inline-flex items-center gap-2 bg-[#FF5500]/10 text-[#FF5500] px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
              <HelpCircle size={14} />
              Soporte Directo
            </span>
            <h1 className="text-5xl sm:text-6xl md:text-8xl font-black text-white uppercase leading-[0.85] tracking-tighter max-w-3xl">
              Preguntas<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
                Frecuentes
              </span>
            </h1>
          </div>
          <p className="text-gray-400 font-bold max-w-xs text-sm uppercase tracking-wide leading-relaxed">
            Todo lo que necesitas saber antes de asegurar tu par directamente desde Florida.
          </p>
        </div>
      </div>

      {/* ── EDITORIAL FAQ BODY ── */}
      <div className="max-w-4xl mx-auto px-4 sm:px-8 py-20 md:py-32">
        <div className="space-y-16">
          {faqs.map((faq, index) => (
            <div key={index} className="group">
              <h3 className="text-2xl md:text-3xl font-black text-[#0A0A0A] uppercase tracking-tighter mb-4 group-hover:text-[#FF5500] transition-colors">
                <span className="text-gray-300 mr-4">0{index + 1}</span>
                {faq.q}
              </h3>
              <p className="text-lg text-gray-600 font-medium leading-relaxed pl-12 md:pl-16 border-l-2 border-transparent group-hover:border-[#FF5500] transition-colors">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </div>
      
      {/* ── CTA ── */}
      <div className="bg-[#FF5500] text-[#0A0A0A] py-16 text-center px-4">
        <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-6">¿Aun tienes dudas?</h2>
        <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#0A0A0A] text-white px-8 py-4 font-black uppercase tracking-widest text-sm hover:bg-white hover:text-[#0A0A0A] transition-colors">
          Hablar por WhatsApp <ArrowRight size={18} />
        </a>
      </div>
    </div>
  );
}
