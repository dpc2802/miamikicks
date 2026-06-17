import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Zap, BadgeCheck, MessageCircle } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import BrandsTicker from "@/components/BrandsTicker";
import NextDrop from "@/components/NextDrop";
import FadeIn from "@/components/FadeIn";
import { categories, getNewProducts, getBestSellers, WHATSAPP_NUMBER } from "@/lib/products";

export default function HomePage() {
  const newProducts = getNewProducts();
  const bestSellers = getBestSellers();

  return (
    <>
      {/* ── HERO ── */}
      <section className="relative h-screen min-h-[600px] bg-[#0A0A0A] flex items-center justify-center overflow-hidden">
        <Image
          src="/hero.png"
          alt="Miami Kicks Co. Hero"
          fill
          priority
          className="object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-[#0A0A0A]" />
        
        {/* Massive Background Text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden mix-blend-overlay">
          <h1 className="text-[18vw] font-black text-white whitespace-nowrap opacity-30 select-none tracking-tighter">
            MIAMI KICKS
          </h1>
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 flex flex-col items-center text-center mt-20">
          <FadeIn delay={0}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-white/20 bg-black/50 backdrop-blur-md mb-6">
              <span className="w-2 h-2 rounded-full bg-[#FF5500] animate-pulse" />
              <span className="text-white text-[10px] font-black uppercase tracking-widest">
                Directo desde Miami, FL
              </span>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <h2 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-white uppercase leading-[0.85] tracking-tighter mb-6">
              Sneakers<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF5500] to-orange-400">
                Originales.
              </span>
            </h2>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="text-gray-300 text-sm md:text-base max-w-xl mx-auto leading-relaxed mb-10 font-medium">
              El puente definitivo entre las vitrinas exclusivas de Estados Unidos y tu armario. Colecciones completas de Nike, Jordan y Yeezy sin sobrecostos ni revendedores locales.
            </p>
          </FadeIn>

          <FadeIn delay={0.3}>
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center">
              <Link
                href="/categoria/sneakers"
                className="group bg-white hover:bg-gray-100 text-[#0A0A0A] font-black px-8 py-4 uppercase text-sm tracking-widest flex items-center justify-center gap-3 transition-all"
              >
                Comprar Ahora
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/catalogo"
                className="bg-transparent border border-white/30 hover:border-white text-white font-black px-8 py-4 uppercase text-sm tracking-widest flex items-center justify-center transition-all"
              >
                Ver Catalogo Completo
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── TRUST BAR ── */}
      <section className="bg-[#0A0A0A] border-t border-white/5">
        <FadeIn delay={0.4}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              {[
                { icon: <ShieldCheck size={20} className="text-[#FF5500]" />, label: "100% Originales" },
                { icon: <Zap size={20} className="text-[#FF5500]" />, label: "Envio Rapido" },
                { icon: <BadgeCheck size={20} className="text-[#FF5500]" />, label: "Precio Directo" },
                { icon: <MessageCircle size={20} className="text-[#FF5500]" />, label: "Cierre por WhatsApp" },
              ].map((t, i) => (
                <div key={i} className="flex items-center justify-center gap-2">
                  {t.icon}
                  <span className="text-white text-xs font-bold uppercase tracking-wide">{t.label}</span>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </section>

      {/* ── CATEGORIES ── */}
      <section className="py-12 md:py-16 max-w-7xl mx-auto px-4 sm:px-6">
        <FadeIn>
          <div className="flex items-end justify-between mb-6">
            <div>
              <p className="text-[#FF5500] text-[11px] font-black uppercase tracking-widest mb-1">Explora</p>
              <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tighter">Categorias</h2>
            </div>
            <Link href="/catalogo" className="text-sm font-bold uppercase tracking-wide text-gray-500 hover:text-[#FF5500] flex items-center gap-1 transition-colors">
              Ver todo <ArrowRight size={13} />
            </Link>
          </div>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/categoria/${cat.slug}`}
                className="group flex flex-col items-center gap-2 bg-[#F2F2F2] hover:bg-[#0A0A0A] rounded-xl py-5 px-2 transition-colors duration-200"
              >
                <span className="text-[11px] font-black uppercase tracking-wide group-hover:text-white transition-colors text-center">
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>
        </FadeIn>
      </section>

      <NextDrop />

      {/* ── NEW DROPS ── */}
      <section className="py-12 md:py-16 bg-[#F5F5F5]">
        <FadeIn>
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-end justify-between mb-6 md:mb-8">
              <div>
                <p className="text-[#FF5500] text-[11px] font-black uppercase tracking-widest mb-1">Recien llegados</p>
                <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tighter">Nuevos Drops</h2>
              </div>
              <Link href="/catalogo" className="text-sm font-bold uppercase tracking-wide text-gray-500 hover:text-[#FF5500] flex items-center gap-1 transition-colors">
                Ver todo <ArrowRight size={13} />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {newProducts.slice(0, 4).map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </FadeIn>
      </section>

      {/* ── STREETWEAR EDITORIAL ── */}
      <section className="py-16 md:py-32 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center">
            
            {/* Editorial Text */}
            <div className="md:col-span-5 flex flex-col justify-center order-2 md:order-1">
              <FadeIn>
                <span className="text-[#FF5500] text-[10px] font-black uppercase tracking-widest mb-4 block">
                  Lookbook Exclusivo
                </span>
                <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-[#0A0A0A] leading-[0.9] mb-8">
                  The<br />Miami<br />Way.
                </h2>
                <p className="text-gray-500 font-medium text-sm md:text-base leading-relaxed mb-10 max-w-sm">
                  No se trata solo de comprar tenis, se trata de cultura. Traemos la verdadera esencia del streetwear y la moda urbana de Estados Unidos directo a tus pies. Marcas que definen tendencias, curadas para ti.
                </p>
                <Link
                  href="/catalogo"
                  className="w-fit border-b-2 border-[#0A0A0A] text-[#0A0A0A] font-black uppercase text-sm tracking-widest pb-1 hover:text-[#FF5500] hover:border-[#FF5500] transition-colors"
                >
                  Explorar Coleccion
                </Link>
              </FadeIn>
            </div>

            {/* Editorial Images */}
            <div className="md:col-span-7 grid grid-cols-2 gap-4 md:gap-8 order-1 md:order-2">
              <FadeIn delay={0.2}>
                <div className="relative aspect-[3/4] bg-[#F2F2F2] overflow-hidden mt-8 md:mt-16 group">
                  <Image
                    src="/lifestyle_1.png"
                    alt="Streetwear Lifestyle"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </FadeIn>
              <FadeIn delay={0.4}>
                <div className="relative aspect-[3/4] bg-[#F2F2F2] overflow-hidden group">
                  <Image
                    src="/lifestyle_2.png"
                    alt="Sneakers Lifestyle"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </FadeIn>
            </div>

          </div>
        </div>
      </section>

      {/* ── BEST SELLERS ── */}
      <section className="py-12 md:py-16 max-w-7xl mx-auto px-4 sm:px-6">
        <FadeIn>
          <div className="flex items-end justify-between mb-6 md:mb-8">
            <div>
              <p className="text-[#FF5500] text-[11px] font-black uppercase tracking-widest mb-1">Lo mas pedido</p>
              <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tighter">Mas Vendidos</h2>
            </div>
            <Link href="/catalogo" className="text-sm font-bold uppercase tracking-wide text-gray-500 hover:text-[#FF5500] flex items-center gap-1 transition-colors">
              Ver todo <ArrowRight size={13} />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {bestSellers.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </FadeIn>
      </section>

      {/* ── TESTIMONIALS (SOCIAL PROOF) ── */}
      <section className="py-16 md:py-24 bg-[#0A0A0A] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <FadeIn>
            <div className="text-center mb-12 md:mb-16">
              <p className="text-[#FF5500] text-[11px] font-black uppercase tracking-widest mb-4">Experiencias Reales</p>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter leading-none">
                Lo que dicen<br />nuestros clientes.
              </h2>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-stretch">
            {[
              {
                name: "Sebastian M.",
                city: "Bogota, DC",
                date: "Hace 2 dias",
                product: "Jordan 1 Retro",
                image: "/jordan_chicago.png",
                text: "Increible el servicio. Llegaron perfectas en su caja original. Primera vez que importo sin intermediarios y todo fue super transparente por WhatsApp. 100% legit.",
                stars: 5
              },
              {
                name: "Camila R.",
                city: "Medellin, ANT",
                date: "Hace 1 semana",
                product: "Dunk Low Panda",
                image: "/dunk_panda.png",
                text: "Los Dunk llegaron mas rapido de lo esperado. Me mandaron fotos y videos desde Miami antes de enviarlos. Te da muchisima tranquilidad. 10/10 la experiencia.",
                stars: 5
              },
              {
                name: "Juan David T.",
                city: "Cali, VAC",
                date: "Hace 3 semanas",
                product: "New Balance 990",
                image: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=200&q=80",
                text: "La atencion es de lujo. Tenia dudas con la talla y me asesoraron perfecto. Son 100% originales, ya las lleve a la tienda a hacer el legit check y pasaron.",
                stars: 5
              }
            ].map((test, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="relative bg-[#111111] border border-[#222222] p-8 hover:border-[#FF5500]/50 transition-all duration-500 group flex flex-col justify-between h-full">
                  <div>
                    {/* Verified Badge */}
                    <div className="absolute top-0 right-0 bg-[#FF5500]/10 text-[#FF5500] text-[9px] font-black uppercase tracking-widest px-3 py-1.5 flex items-center gap-1">
                      <BadgeCheck size={12} /> Compra Verificada
                    </div>

                    <div className="flex items-center justify-between mb-6 mt-2">
                      <div className="flex gap-1">
                        {[...Array(test.stars)].map((_, j) => (
                          <svg key={j} width="14" height="14" viewBox="0 0 24 24" fill="#FF5500" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                        ))}
                      </div>
                      <span className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">{test.date}</span>
                    </div>

                    <p className="text-gray-300 text-sm leading-relaxed mb-8 font-medium">"{test.text}"</p>
                  </div>
                  
                  <div>
                    {/* Product Thumbnail */}
                    <div className="flex items-center gap-3 bg-[#0A0A0A] p-2 mb-6 border border-white/5 rounded-sm">
                      <div className="relative w-10 h-10 bg-white/5 flex-shrink-0">
                        <Image src={test.image} alt={test.product} fill className="object-cover mix-blend-screen opacity-80" />
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Producto comprado</p>
                        <p className="text-xs text-white font-black uppercase tracking-wider line-clamp-1">{test.product}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-[#222222] to-[#111111] border border-[#333333] flex items-center justify-center font-black text-xs text-white shadow-inner">
                        {test.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-black text-sm uppercase tracking-wider text-white">{test.name}</p>
                        <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">{test.city}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY US ── */}
      <section className="bg-white border-y border-gray-200 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <FadeIn>
            <div className="flex flex-col md:flex-row justify-between items-start mb-12 md:mb-16 border-b border-gray-200 pb-8">
              <div>
                <p className="text-[#FF5500] text-[11px] font-black uppercase tracking-widest mb-2">
                  Por que elegirnos
                </p>
                <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-[#0A0A0A] leading-none">
                  La diferencia<br />Miami Kicks.
                </h2>
              </div>
              <p className="text-gray-500 text-sm md:text-base max-w-sm mt-4 md:mt-0 leading-relaxed font-medium">
                No somos revendedores locales. Somos tu conexion directa con las vitrinas de Miami, ofreciendo autenticidad total sin los sobrecostos tradicionales.
              </p>
            </div>
          </FadeIn>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-y border-gray-200 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            {[
              {
                num: "01",
                title: "Autenticidad Garantizada",
                desc: "Compramos directamente en USA. Cada producto llega en su caja original, impecable, sin excepciones.",
              },
              {
                num: "02",
                title: "Precios Directos",
                desc: "Eliminamos intermediarios y bodegas locales. Te trasladamos el ahorro directo desde origen.",
              },
              {
                num: "03",
                title: "Cierre Personal",
                desc: "Nada de bots ni pasarelas frias. Coordinamos tu pago y envio de forma segura, personal y directa por WhatsApp.",
              },
            ].map((item, i) => (
              <FadeIn key={item.num} delay={i * 0.1}>
                <div className="p-8 hover:bg-gray-50 transition-colors group h-full">
                  <span className="text-[#0A0A0A] opacity-20 font-black text-6xl block mb-6 leading-none group-hover:text-[#FF5500] group-hover:opacity-100 transition-all">
                    {item.num}
                  </span>
                  <h3 className="font-black text-lg uppercase tracking-tight mb-3 text-[#0A0A0A]">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed font-medium">
                    {item.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
