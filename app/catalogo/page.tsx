import { Metadata } from "next";
import CatalogClient from "@/components/CatalogClient";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Catalogo Completo | Miami Kicks Co.",
  description: "Explora toda nuestra coleccion de sneakers y streetwear importados directamente desde Miami.",
};

export default function CatalogoPage() {
  return (
    <CatalogClient
      initialProducts={products}
      title="Catalogo"
      subtitle="The Full Collection"
    />
  );
}
