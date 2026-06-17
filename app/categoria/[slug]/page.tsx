import { Metadata } from "next";
import { notFound } from "next/navigation";
import CatalogClient from "@/components/CatalogClient";
import { categories, getProductsByCategory } from "@/lib/products";

interface Props { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cat = categories.find((c) => c.slug === slug);
  if (!cat) return {};
  return {
    title: `${cat.name} | Miami Kicks Co.`,
    description: `${cat.description}. 100% originales importados directamente desde Miami, Florida.`,
  };
}

export function generateStaticParams() {
  return categories.map((cat) => ({ slug: cat.slug }));
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const cat = categories.find((c) => c.slug === slug);
  if (!cat) notFound();
  
  const products = getProductsByCategory(slug);

  return (
    <CatalogClient
      initialProducts={products}
      title={cat.name}
      subtitle={cat.description}
    />
  );
}
