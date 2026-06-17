import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, PlaneTakeoff, ShieldCheck, Truck } from "lucide-react";

export const metadata: Metadata = {
  title: "Politicas de Envio | Miami Kicks Co.",
  description: "Informacion sobre tiempos de entrega y logistica desde Miami a Colombia.",
};

export default function EnviosPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      {/* ── PREMIUM EDITORIAL HERO ── */}
      <div className="relative bg-[#0A0A0A] w-full pt-32 pb-24 md:pt-48 md:pb-32 px-4 sm:px-8 overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,_#FF5500_0%,_transparent_50%)]" />
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
          <div>
            <span className="inline-flex items-center gap-2 bg-[#FF5500]/10 text-[#FF5500] px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
              <PlaneTakeoff size={14} />
              Logistica Internacional
            </span>
            <h1 className="text-5xl sm:text-6xl md:text-8xl font-black text-white uppercase leading-[0.85] tracking-tighter max-w-3xl">
              Politicas de<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
                Envio
              </span>
            </h1>
          </div>
          <p className="text-gray-400 font-bold max-w-xs text-sm uppercase tracking-wide leading-relaxed">
            La ruta directa y segura desde nuestra base en Florida hasta la puerta de tu casa en Colombia.
          </p>
        </div>
      </div>

      {/* ── TWO-COLUMN EDITORIAL BODY ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-20 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Left Column: Sticky Index */}
          <div className="lg:col-span-4 hidden lg:block">
            <div className="sticky top-32 space-y-6 border-l-4 border-[#0A0A0A] pl-6">
              <h4 className="text-sm font-black uppercase tracking-widest text-[#0A0A0A]">Logistica</h4>
              <ul className="space-y-4 text-xs font-bold uppercase tracking-wide text-gray-400">
                <li className="text-[#FF5500]">01. Como funciona</li>
                <li>02. Tiempos de Entrega</li>
                <li>03. Costos e Impuestos</li>
                <li>04. Rastreo</li>
              </ul>
            </div>
          </div>

          {/* Right Column: Content */}
          <div className="lg:col-span-8">
            <div className="space-y-24">
              
              <section className="relative">
                <span className="absolute -top-10 left-0 text-7xl font-black text-gray-100 -z-10 select-none">01</span>
                <h2 className="text-3xl md:text-4xl font-black text-[#0A0A0A] uppercase tracking-tighter mb-6">Sin intermediarios.<br/>Exportacion directa.</h2>
                <p className="text-lg text-gray-600 font-medium leading-relaxed">
                  Al no usar tiendas fisicas en Colombia ni intermediarios locales, nosotros gestionamos la exportacion de tus sneakers directamente desde Miami. Esto garantiza que el producto no pasa por multiples manos, asegurando la caja y ofreciendote el mejor precio posible.
                </p>
              </section>

              <section className="relative">
                <span className="absolute -top-10 left-0 text-7xl font-black text-gray-100 -z-10 select-none">02</span>
                <h3 className="text-3xl md:text-4xl font-black text-[#0A0A0A] uppercase tracking-tighter mb-6">Tiempos de<br/>Entrega</h3>
                
                <div className="grid gap-4 mt-8">
                  <div className="bg-white p-6 border border-gray-100 shadow-sm flex items-start gap-4">
                    <ShieldCheck size={24} className="text-[#0A0A0A] shrink-0" />
                    <div>
                      <h4 className="font-black uppercase tracking-widest text-sm mb-1">Procesamiento en Miami</h4>
                      <p className="text-gray-500 font-medium text-sm">1 a 3 dias habiles. Revisamos el producto (Legit Check) y empacamos cuidadosamente en doble caja (Double Boxed).</p>
                    </div>
                  </div>
                  <div className="bg-white p-6 border border-gray-100 shadow-sm flex items-start gap-4">
                    <PlaneTakeoff size={24} className="text-[#FF5500] shrink-0" />
                    <div>
                      <h4 className="font-black uppercase tracking-widest text-sm mb-1">Transito Internacional</h4>
                      <p className="text-gray-500 font-medium text-sm">3 a 5 dias habiles. Vuelo de carga directa desde Florida a Bogota/Medellin.</p>
                    </div>
                  </div>
                  <div className="bg-white p-6 border border-gray-100 shadow-sm flex items-start gap-4">
                    <Truck size={24} className="text-[#0A0A0A] shrink-0" />
                    <div>
                      <h4 className="font-black uppercase tracking-widest text-sm mb-1">Aduanas y Entrega Local</h4>
                      <p className="text-gray-500 font-medium text-sm">2 a 4 dias habiles. Nacionalizacion y entrega por transportadora nacional hasta tu puerta.</p>
                    </div>
                  </div>
                </div>
                <div className="mt-8 bg-[#F2F2F2] p-4 text-center">
                  <p className="font-black uppercase tracking-widest text-sm">Tiempo Total Estimado: <span className="text-[#FF5500]">7 a 12 dias habiles</span></p>
                </div>
              </section>

              <section className="relative bg-[#0A0A0A] text-white p-8 md:p-12 border-l-8 border-[#FF5500]">
                <span className="absolute -top-10 left-0 text-7xl font-black text-white/5 -z-10 select-none">03</span>
                <h3 className="text-3xl font-black uppercase tracking-tighter mb-4">Aduanas 100% Cubiertas</h3>
                <p className="text-lg font-medium leading-relaxed text-gray-300">
                  Todos nuestros precios acordados durante la venta por WhatsApp <strong className="text-white font-black">ya incluyen el costo de envio internacional y los tramites de nacionalizacion (aduanas)</strong>. No tendras que pagar ni un solo peso extra al recibir tu paquete.
                </p>
              </section>
              
            </div>
          </div>
        </div>
      </div>
      
      {/* ── CTA ── */}
      <div className="bg-[#FF5500] text-[#0A0A0A] py-16 text-center px-4">
        <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-6">¿Listo para pedir?</h2>
        <Link href="/catalogo" className="inline-flex items-center gap-2 bg-[#0A0A0A] text-white px-8 py-4 font-black uppercase tracking-widest text-sm hover:bg-white hover:text-[#0A0A0A] transition-colors">
          Explorar Catalogo <ArrowRight size={18} />
        </Link>
      </div>
    </div>
  );
}
