import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacidad y Terminos | Miami Kicks Co.",
};

export default function LegalesPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      {/* ── PREMIUM EDITORIAL HERO ── */}
      <div className="bg-[#0A0A0A] w-full pt-32 pb-24 md:pt-32 md:pb-24 px-4 sm:px-8 border-b-8 border-[#FF5500]">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter">
            Informacion Legal
          </h1>
        </div>
      </div>

      {/* ── EDITORIAL CONTENT ── */}
      <div className="max-w-4xl mx-auto px-4 py-16 md:py-24">
        <div className="bg-white p-8 md:p-16 shadow-sm border border-gray-100 text-gray-600 font-medium leading-relaxed">
          
          <h2 className="text-2xl font-black text-[#0A0A0A] uppercase tracking-tighter mb-6 border-b border-gray-100 pb-4">Aviso de Privacidad</h2>
          <p className="mb-12">
            En Miami Kicks Co., la privacidad de nuestros usuarios es de extrema importancia. Los datos recopilados a traves de WhatsApp (nombre, direccion, telefono) se utilizan exclusivamente para fines logisticos y de entrega del pedido en Colombia. No compartimos, alquilamos ni vendemos tu informacion a terceros bajo ninguna circunstancia.
          </p>

          <h2 className="text-2xl font-black text-[#0A0A0A] uppercase tracking-tighter mb-6 border-b border-gray-100 pb-4">Terminos de Servicio</h2>
          <p className="mb-4">
            Al utilizar este sitio web y concretar una compra con nosotros, aceptas que el metodo de pago es externo a la plataforma y se acuerda directamente con nuestro equipo de ventas en Colombia. Los precios publicados estan sujetos a disponibilidad de inventario en Estados Unidos y a variaciones del mercado (especialmente en sneakers de reventa de alta demanda).
          </p>
          <p className="mb-4">
            Miami Kicks Co. no esta afiliado directamente a las marcas (Nike, Adidas, Jordan, New Balance, etc.) mencionadas en el sitio web; operamos como un servicio independiente de curaduria, compra e importacion de productos autenticos.
          </p>
          <p>
            Al ser productos importados bajo demanda o de inventario internacional limitado, todas las ventas se consideran finales una vez se ha efectuado el pago y el producto ha sido despachado hacia Colombia.
          </p>
        </div>
      </div>
    </div>
  );
}
