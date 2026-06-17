"use client";
import { useState } from "react";
import Image from "next/image";

export default function ProductGallery({ images, alt }: { images: string[], alt: string }) {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <div className="flex flex-col md:flex-row-reverse gap-4 md:sticky md:top-0 md:h-screen md:p-8 pt-24 pb-8 md:pb-8 bg-[#F2F2F2]">
      {/* Main Image */}
      <div className="relative flex-1 aspect-[4/5] md:aspect-auto md:h-full bg-transparent">
        <Image 
          src={images[activeIdx]} 
          alt={alt} 
          fill 
          className="object-contain mix-blend-multiply p-4 md:p-12 transition-all duration-500" 
          priority
        />
      </div>
      
      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex md:flex-col gap-2 overflow-x-auto no-scrollbar px-4 md:px-0 md:w-20 flex-shrink-0 md:pt-16 pb-2 md:pb-0">
          {images.map((img, idx) => (
            <button 
              key={idx} 
              onClick={() => setActiveIdx(idx)}
              className={`relative w-20 h-20 md:w-full md:h-20 flex-shrink-0 bg-white border-2 transition-colors ${activeIdx === idx ? 'border-[#FF5500]' : 'border-transparent hover:border-gray-200'}`}
            >
              <Image src={img} alt={`${alt} view ${idx}`} fill className="object-cover mix-blend-multiply p-2" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
