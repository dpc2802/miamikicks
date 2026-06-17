"use client";
export default function AnnouncementBar() {
  const msg =
    "IMPORTADORES DIRECTOS MIAMI \u00b7 100% ORIGINALES GARANTIZADOS \u00b7 ENVIOS SEGUROS A COLOMBIA \u00b7 CIERRA TU PEDIDO DIRECTO SIN INTERMEDIARIOS \u00b7 ";
  return (
    <div className="bg-[#0A0A0A] text-white text-[11px] font-semibold tracking-widest py-2.5 overflow-hidden whitespace-nowrap">
      <div className="inline-block animate-[ticker_30s_linear_infinite]">
        <span className="mr-4">{msg.repeat(4)}</span>
        <span>{msg.repeat(4)}</span>
      </div>
    </div>
  );
}
