import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getProductById, formatPrice } from "@/lib/products";
import ProductGallery from "@/components/ProductGallery";
import ProductDetailsForm from "@/components/ProductDetailsForm";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);
  
  if (!product) {
    return { title: "Producto no encontrado | Miami Kicks Co." };
  }

  return {
    title: `${product.name} | Miami Kicks Co.`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  const images = product.images.length > 0 ? product.images : [product.image];

  return (
    <div className="min-h-screen bg-white">
      <div className="flex flex-col md:flex-row">
        
        {/* Left Side: Sticky Gallery (Split Screen) */}
        <div className="w-full md:w-1/2 lg:w-[55%]">
          <ProductGallery images={images} alt={product.name} />
        </div>

        {/* Right Side: Scrollable Content */}
        <div className="w-full md:w-1/2 lg:w-[45%] px-4 sm:px-8 md:px-12 lg:px-20 py-12 md:py-32">
          
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-400 mb-8">
            <Link href="/" className="hover:text-[#FF5500] transition-colors">Inicio</Link>
            <ChevronRight size={12} />
            <Link href={`/categoria/${product.categorySlug}`} className="hover:text-[#FF5500] transition-colors">{product.category}</Link>
            <ChevronRight size={12} />
            <span className="text-[#0A0A0A] line-clamp-1">{product.name}</span>
          </div>

          {/* Product Header */}
          <h2 className="text-[#FF5500] text-xs font-black uppercase tracking-widest mb-3">
            {product.brand}
          </h2>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter text-[#0A0A0A] leading-[0.9] mb-6">
            {product.name}
          </h1>

          <div className="flex items-center gap-4 mb-8">
            <span className="text-2xl md:text-3xl font-black text-[#0A0A0A]">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-lg text-gray-400 line-through font-bold">
                {formatPrice(product.originalPrice)}
              </span>
            )}
            {product.tag && (
              <span className="bg-[#0A0A0A] text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 ml-auto">
                {product.tag}
              </span>
            )}
          </div>

          <div className="w-full h-px bg-gray-100 mb-8" />

          {/* Description */}
          <div className="prose prose-sm text-gray-500 font-medium leading-relaxed mb-8">
            <p>{product.description}</p>
          </div>

          {/* Interactive Form (Client Component) */}
          <ProductDetailsForm product={product} />

        </div>
      </div>
    </div>
  );
}
