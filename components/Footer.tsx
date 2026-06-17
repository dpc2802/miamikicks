import Link from "next/link";
import { MessageCircle, MapPin, Mail, ArrowRight } from "lucide-react";
import { categories, WHATSAPP_NUMBER } from "@/lib/products";

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] text-white border-t-8 border-[#FF5500]">
      {/* ── TOP SECTION: NEWSLETTER & BRAND ── */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
            <div>
              <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none mb-6">
                Unete al<br />
                <span className="text-[#FF5500]">Club.</span>
              </h2>
              <p className="text-gray-400 text-sm md:text-base max-w-md font-medium mb-8">
                Recibe acceso anticipado a drops exclusivos, ofertas de outlet y noticias directo desde Miami antes que nadie.
              </p>
              <form className="flex w-full max-w-md border-b-2 border-white/30 focus-within:border-[#FF5500] transition-colors pb-2">
                <input 
                  type="email" 
                  placeholder="Tu correo electronico" 
                  className="bg-transparent border-none outline-none w-full text-white placeholder:text-gray-600 font-bold uppercase tracking-wide text-sm"
                />
                <button type="button" className="text-[#FF5500] hover:text-white transition-colors">
                  <ArrowRight size={24} />
                </button>
              </form>
            </div>
            <div className="flex flex-col lg:items-end">
              <span className="text-[10vw] lg:text-[8rem] font-black leading-none tracking-tighter text-white/5 uppercase select-none">
                MIAMI<br />KICKS
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ── MIDDLE SECTION: LINKS ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8">
          
          {/* Brand Info */}
          <div className="lg:col-span-1">
            <Link href="/" className="font-black text-2xl tracking-tighter uppercase block mb-6">
              MIAMI <span className="text-[#FF5500]">KICKS</span> CO.
            </Link>
            <div className="flex items-center gap-4 text-gray-500">
              <a href="#" className="hover:text-white transition-colors" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href="#" className="hover:text-white transition-colors" aria-label="Twitter">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
              </a>
              <a href="#" className="hover:text-white transition-colors" aria-label="Facebook">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-black text-sm uppercase tracking-widest mb-6 text-white">
              Tienda
            </h4>
            <ul className="space-y-4">
              {categories.slice(0, 4).map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/categoria/${cat.slug}`}
                    className="text-gray-400 hover:text-[#FF5500] text-sm transition-colors font-bold uppercase tracking-wide"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-black text-sm uppercase tracking-widest mb-6 text-white">
              Soporte
            </h4>
            <ul className="space-y-4 text-sm font-bold uppercase tracking-wide text-gray-400">
              <li><Link href="/politicas-de-envio" className="hover:text-white transition-colors">Politicas de Envio</Link></li>
              <li><Link href="/garantia" className="hover:text-white transition-colors">Garantia de Autenticidad</Link></li>
              <li><Link href="/faq" className="hover:text-white transition-colors">Preguntas Frecuentes</Link></li>
              <li><a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Rastrea tu Pedido</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-black text-sm uppercase tracking-widest mb-6 text-white">
              Contacto
            </h4>
            <ul className="space-y-5">
              <li>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 text-gray-400 hover:text-[#25D366] transition-colors"
                >
                  <MessageCircle size={18} className="mt-0.5 shrink-0 group-hover:scale-110 transition-transform" />
                  <div>
                    <span className="block text-sm font-bold uppercase tracking-wide text-white mb-1">WhatsApp Directo</span>
                    <span className="text-xs font-medium">Cotizaciones y atencion rapida</span>
                  </div>
                </a>
              </li>
              <li className="flex items-start gap-3 text-gray-400">
                <MapPin size={18} className="mt-0.5 shrink-0 text-[#FF5500]" />
                <div>
                  <span className="block text-sm font-bold uppercase tracking-wide text-white mb-1">HQ Miami, FL</span>
                  <span className="text-xs font-medium">Envios internacionales asegurados</span>
                </div>
              </li>
              <li>
                <a
                  href="mailto:info@miamikicksco.com"
                  className="flex items-start gap-3 text-gray-400 hover:text-white transition-colors"
                >
                  <Mail size={18} className="mt-0.5 shrink-0" />
                  <div>
                    <span className="block text-sm font-bold uppercase tracking-wide text-white mb-1">Email</span>
                    <span className="text-xs font-medium">info@miamikicksco.com</span>
                  </div>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* ── BOTTOM SECTION: LEGAL ── */}
      <div className="border-t border-white/10 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase font-bold tracking-widest text-gray-600">
          <p>© {new Date().getFullYear()} MIAMI KICKS CO. TODOS LOS DERECHOS RESERVADOS.</p>
          <div className="flex gap-6">
            <Link href="/terminos" className="hover:text-white transition-colors">Terminos</Link>
            <Link href="/terminos" className="hover:text-white transition-colors">Privacidad</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
