import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Garantia de Autenticidad | Miami Kicks Co.",
  description: "Conoce nuestro riguroso proceso de verificacion. Sneakers 100% originales garantizados.",
};

export default function GarantiaPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      {/* ── PREMIUM EDITORIAL HERO ── */}
      <div className="relative bg-[#0A0A0A] w-full pt-32 pb-24 md:pt-48 md:pb-32 px-4 sm:px-8 overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,_#FF5500_0%,_transparent_50%)]" />
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
          <div>
            <span className="inline-flex items-center gap-2 bg-[#FF5500]/10 text-[#FF5500] px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
              <ShieldCheck size={14} />
              Confianza Absoluta
            </span>
            <h1 className="text-5xl sm:text-6xl md:text-8xl font-black text-white uppercase leading-[0.85] tracking-tighter max-w-3xl">
              Garantia de<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
                Autenticidad
              </span>
            </h1>
          </div>
          <p className="text-gray-400 font-bold max-w-xs text-sm uppercase tracking-wide leading-relaxed">
            No vendemos replicas, ni UA, ni clones. Tu tranquilidad es nuestro activo mas valioso.
          </p>
        </div>
      </div>

      {/* ── TWO-COLUMN EDITORIAL BODY ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-20 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Left Column: Sticky Index */}
          <div className="lg:col-span-4 hidden lg:block">
            <div className="sticky top-32 space-y-6 border-l-4 border-[#0A0A0A] pl-6">
              <h4 className="text-sm font-black uppercase tracking-widest text-[#0A0A0A]">Indice</h4>
              <ul className="space-y-4 text-xs font-bold uppercase tracking-wide text-gray-400">
                <li className="text-[#FF5500]">01. 100% Originales</li>
                <li>02. Origen Autorizado</li>
                <li>03. Legit Check</li>
                <li>04. Nuestra Promesa</li>
              </ul>
            </div>
          </div>

          {/* Right Column: Content */}
          <div className="lg:col-span-8">
            <div className="space-y-24">
              
              <section className="relative">
                <span className="absolute -top-10 left-0 text-7xl font-black text-gray-100 -z-10 select-none">01</span>
                <h2 className="text-3xl md:text-4xl font-black text-[#0A0A0A] uppercase tracking-tighter mb-6">100% Originales.<br/>Sin Excepciones.</h2>
                <p className="text-lg text-gray-600 font-medium leading-relaxed">
                  En <strong className="text-[#0A0A0A] font-black">Miami Kicks Co.</strong>, entendemos que la industria de los sneakers esta saturada de falsificaciones de alta calidad. Es por eso que hemos establecido un proceso de verificacion de multiples capas antes de que cualquier par llegue a tus manos en Colombia.
                </p>
              </section>

              <section className="relative">
                <span className="absolute -top-10 left-0 text-7xl font-black text-gray-100 -z-10 select-none">02</span>
                <h3 className="text-3xl md:text-4xl font-black text-[#0A0A0A] uppercase tracking-tighter mb-6">Origen<br/>Autorizado</h3>
                <p className="text-lg text-gray-600 font-medium leading-relaxed mb-8">
                  No compramos a proveedores desconocidos. Todo nuestro inventario es adquirido directamente desde tiendas minoristas autorizadas (Tier 0), boutiques exclusivas en Estados Unidos o directamente de las marcas.
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {['Nike SNKRS', 'Adidas Confirmed', 'Kith', 'A Ma Maniere'].map(brand => (
                    <div key={brand} className="bg-white border border-gray-100 p-4 text-center font-black uppercase text-xs tracking-widest text-[#0A0A0A]">
                      {brand}
                    </div>
                  ))}
                </div>
              </section>

              <section className="relative">
                <span className="absolute -top-10 left-0 text-7xl font-black text-gray-100 -z-10 select-none">03</span>
                <h3 className="text-3xl md:text-4xl font-black text-[#0A0A0A] uppercase tracking-tighter mb-6">Verificacion<br/>Legit Check</h3>
                <p className="text-lg text-gray-600 font-medium leading-relaxed mb-8">
                  Antes de ser enviado a Colombia, cada par pasa por una inspeccion fisica detallada en nuestras instalaciones en Miami:
                </p>
                <div className="space-y-4">
                  {[
                    "Inspeccion de caja, etiquetas y papel protector.",
                    "Prueba de luz UV para detectar sellos invisibles de fabrica.",
                    "Evaluacion de costuras, olor de pegamento y texturas de los materiales.",
                    "Escaneo de codigos internos (SKU)."
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4 bg-white p-4 border-l-4 border-[#0A0A0A] shadow-sm">
                      <ShieldCheck size={20} className="text-[#FF5500]" />
                      <span className="font-bold text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              </section>

              <section className="relative bg-[#0A0A0A] text-white p-8 md:p-12 border-l-8 border-[#FF5500]">
                <span className="absolute -top-10 left-0 text-7xl font-black text-white/5 -z-10 select-none">04</span>
                <h3 className="text-3xl font-black uppercase tracking-tighter mb-4">Nuestra Promesa</h3>
                <p className="text-lg font-medium leading-relaxed text-gray-300">
                  Si por alguna razon extrema un producto vendido por nosotros llegara a fallar una verificacion de autenticidad en plataformas reconocidas (como CheckCheck o Legit App), te devolveremos el <strong className="text-white font-black">100% de tu dinero inmediatamente</strong>.
                </p>
              </section>
              
            </div>
          </div>
        </div>
      </div>
      
      {/* ── CTA ── */}
      <div className="bg-[#FF5500] text-[#0A0A0A] py-16 text-center px-4">
        <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-6">Compra con Seguridad</h2>
        <Link href="/catalogo" className="inline-flex items-center gap-2 bg-[#0A0A0A] text-white px-8 py-4 font-black uppercase tracking-widest text-sm hover:bg-white hover:text-[#0A0A0A] transition-colors">
          Ver Catalogo <ArrowRight size={18} />
        </Link>
      </div>
    </div>
  );
}
