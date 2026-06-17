"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowRight, Bell } from "lucide-react";

export default function NextDrop() {
  const [timeLeft, setTimeLeft] = useState({
    days: 3,
    hours: 14,
    minutes: 45,
    seconds: 0,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev;
        
        if (seconds > 0) seconds--;
        else {
          seconds = 59;
          if (minutes > 0) minutes--;
          else {
            minutes = 59;
            if (hours > 0) hours--;
            else {
              hours = 23;
              if (days > 0) days--;
            }
          }
        }
        return { days, hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="bg-white py-16 md:py-24 border-y border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Info */}
          <div className="order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 text-[#FF5500] mb-6">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF5500] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#FF5500]"></span>
              </span>
              <span className="text-[10px] font-black uppercase tracking-widest">
                Proximo Lanzamiento Global
              </span>
            </div>
            
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter text-[#0A0A0A] leading-none mb-6">
              Travis Scott <br />
              <span className="text-gray-400">
                x Jordan 1 Low
              </span>
            </h2>
            <p className="text-gray-500 font-medium text-sm md:text-base mb-10 max-w-md leading-relaxed">
              Asegura tu par directo desde Miami antes de que llegue a reventa local. Las unidades seran asignadas por orden de llegada.
            </p>

            {/* Timer */}
            <div className="flex gap-4 mb-10">
              {[
                { label: "Dias", value: timeLeft.days },
                { label: "Horas", value: timeLeft.hours },
                { label: "Minutos", value: timeLeft.minutes },
                { label: "Segs", value: timeLeft.seconds },
              ].map((t) => (
                <div key={t.label} className="flex flex-col items-center">
                  <div className="w-16 h-16 md:w-20 md:h-20 bg-[#F2F2F2] rounded-xl flex items-center justify-center mb-2">
                    <span className="text-2xl md:text-4xl font-black text-[#0A0A0A]">{t.value.toString().padStart(2, "0")}</span>
                  </div>
                  <span className="text-[10px] text-gray-400 font-black uppercase tracking-widest">{t.label}</span>
                </div>
              ))}
            </div>

            <button className="bg-[#0A0A0A] hover:bg-[#222] text-white font-black uppercase text-sm tracking-widest px-8 py-4 flex items-center gap-3 transition-colors rounded-none">
              Activar Notificacion <ArrowRight size={18} />
            </button>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2 relative aspect-square md:aspect-[4/3] bg-[#F2F2F2] rounded-2xl overflow-hidden group">
             <Image
              src="/jordan_chicago.png" 
              alt="Travis Scott Jordan"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700 Mix-blend-multiply"
            />
            <div className="absolute top-4 right-4 bg-[#FF5500] text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-none shadow-sm">
              Muy Limitado
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
