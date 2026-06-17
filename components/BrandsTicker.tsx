export default function BrandsTicker() {
  const brands = [
    "NIKE", "JORDAN", "YEEZY", "NEW BALANCE", "ASICS", "SUPREME", "OFF-WHITE", "FEAR OF GOD", "STUSSY", "BAPE"
  ];
  
  return (
    <div className="bg-white border-b border-gray-200 py-4 overflow-hidden whitespace-nowrap flex select-none">
      <div className="inline-block animate-[ticker_40s_linear_infinite]">
        {/* We repeat the array multiple times to ensure a smooth infinite loop */}
        {[...Array(4)].map((_, i) => (
          <span key={i} className="mx-4 text-2xl font-black uppercase tracking-tighter text-[#0A0A0A]">
            {brands.map((brand, j) => (
              <span key={j}>
                {brand}
                <span className="text-[#FF5500] mx-6 font-normal">•</span>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
