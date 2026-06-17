// lib/products.ts — MIAMI KICKS CO.

export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  category: string;
  categorySlug: string;
  sizes: string[];
  isNew?: boolean;
  isBestSeller?: boolean;
  isOutlet?: boolean;
  description: string;
  tag?: string;
}

export const WHATSAPP_NUMBER = "573001234567";

export const categories = [
  { name: "Sneakers",   slug: "sneakers",   description: "Tenis exclusivos directo de Miami" },
  { name: "Camisetas",  slug: "camisetas",  description: "Streetwear y marcas premium" },
  { name: "Shorts",     slug: "shorts",     description: "Pantalones deportivos y casuales" },
  { name: "Gorras",     slug: "gorras",     description: "Snapbacks, 59Fifty y Dad Hats" },
  { name: "Accesorios", slug: "accesorios", description: "Medias, mochilas y mas" },
  { name: "Outlet",     slug: "outlet",     description: "Los mejores precios garantizados" },
];

export const products: Product[] = [
  // SNEAKERS
  {
    id: "air-jordan-1-retro-chicago",
    name: "Air Jordan 1 Retro High OG Chicago",
    brand: "Jordan",
    price: 980000,
    image: "/jordan_chicago.png",
    images: [
      "/jordan_chicago.png",
      "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=800&q=90",
    ],
    category: "Sneakers", categorySlug: "sneakers",
    sizes: ["7","7.5","8","8.5","9","9.5","10","10.5","11","12"],
    isNew: true, isBestSeller: true,
    description: "El icono mas codiciado del streetwear mundial. 100% original importado desde EE.UU. Caja y accesorios incluidos.",
    tag: "NUEVO",
  },
  {
    id: "nike-dunk-low-panda",
    name: "Nike Dunk Low Retro Panda",
    brand: "Nike",
    price: 720000,
    image: "/dunk_panda.png",
    images: ["/dunk_panda.png"],
    category: "Sneakers", categorySlug: "sneakers",
    sizes: ["7","8","8.5","9","9.5","10","11"],
    isBestSeller: true,
    description: "El Dunk Low blanco y negro mas vendido en la historia Nike. Versatilidad total para cualquier outfit.",
  },
  {
    id: "new-balance-990v6",
    name: "New Balance 990v6 Grey",
    brand: "New Balance",
    price: 850000,
    image: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=800&q=90",
    images: ["https://images.unsplash.com/photo-1539185441755-769473a23570?w=800&q=90"],
    category: "Sneakers", categorySlug: "sneakers",
    sizes: ["8","8.5","9","9.5","10","10.5","11"],
    isNew: true,
    description: "Hecho en USA. El modelo favorito de los entendidos. Construccion premium y maxima comodidad.",
    tag: "MADE IN USA",
  },
  {
    id: "adidas-samba-og",
    name: "Adidas Samba OG Black Gum",
    brand: "Adidas",
    price: 650000,
    image: "https://images.unsplash.com/photo-1584735175315-9d5df23be620?w=800&q=90",
    images: ["https://images.unsplash.com/photo-1584735175315-9d5df23be620?w=800&q=90"],
    category: "Sneakers", categorySlug: "sneakers",
    sizes: ["7.5","8","8.5","9","9.5","10","11","12"],
    description: "El clasico europeo que tomo el streetwear global. Suela de goma premium y punta reforzada en cuero.",
  },
  // CAMISETAS
  {
    id: "nike-sb-tee-orange",
    name: "Nike SB Logo Tee Naranja",
    brand: "Nike",
    price: 185000,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=90",
    images: ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=90"],
    category: "Camisetas", categorySlug: "camisetas",
    sizes: ["XS","S","M","L","XL","XXL"],
    isNew: true,
    description: "La camiseta de skateboarding mas iconica de Nike. Algodon 100% peso medio, acabado premium.",
    tag: "NUEVO",
  },
  {
    id: "jordan-flight-essentials",
    name: "Jordan Flight Essentials Boxy Tee",
    brand: "Jordan",
    price: 210000,
    image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=800&q=90",
    images: ["https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=800&q=90"],
    category: "Camisetas", categorySlug: "camisetas",
    sizes: ["S","M","L","XL","XXL"],
    isBestSeller: true,
    description: "Silueta oversized con el ala Jordan. La camiseta que lleva el logo mas famoso del basquet.",
  },
  {
    id: "champion-reverse-weave-tee",
    name: "Champion Reverse Weave Tee White",
    brand: "Champion",
    price: 145000,
    image: "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=800&q=90",
    images: ["https://images.unsplash.com/photo-1562157873-818bc0726f68?w=800&q=90"],
    category: "Camisetas", categorySlug: "camisetas",
    sizes: ["XS","S","M","L","XL","XXL"],
    description: "La calidad Reverse Weave de Champion que no encoge. Pesada, duradera y con el logo clasico.",
  },
  // SHORTS
  {
    id: "nike-club-fleece-shorts",
    name: "Nike Club Fleece Shorts Black",
    brand: "Nike",
    price: 165000,
    image: "https://images.unsplash.com/photo-1592301933927-35b597393c0a?w=800&q=90",
    images: ["https://images.unsplash.com/photo-1592301933927-35b597393c0a?w=800&q=90"],
    category: "Shorts", categorySlug: "shorts",
    sizes: ["XS","S","M","L","XL","XXL"],
    isNew: true,
    description: "El short de fleece de Nike con el Swoosh bordado. Tela suave, elastico en cintura y bolsillos laterales.",
    tag: "NUEVO",
  },
  {
    id: "jordan-diamond-shorts",
    name: "Jordan Diamond Shorts Grey",
    brand: "Jordan",
    price: 195000,
    image: "https://images.unsplash.com/photo-1591195853828-11db59a44f43?w=800&q=90",
    images: ["https://images.unsplash.com/photo-1591195853828-11db59a44f43?w=800&q=90"],
    category: "Shorts", categorySlug: "shorts",
    sizes: ["S","M","L","XL","XXL"],
    isBestSeller: true,
    description: "Short estilo baloncesto con corte moderno. Tela Dri-FIT que mantiene seco. Logo Jumpman bordado.",
  },
  {
    id: "adidas-trefoil-shorts-outlet",
    name: "Adidas Originals Trefoil Shorts",
    brand: "Adidas",
    price: 155000,
    originalPrice: 200000,
    image: "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=800&q=90",
    images: ["https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=800&q=90"],
    category: "Shorts", categorySlug: "shorts",
    sizes: ["S","M","L","XL"],
    isOutlet: true,
    description: "Short Originals con el Trefoil iconico. Tela comoda y fresca, perfecto para el clima colombiano.",
    tag: "OFERTA",
  },
  // GORRAS
  {
    id: "jordan-pro-cap-black",
    name: "Jordan Pro Cap Negro",
    brand: "Jordan",
    price: 120000,
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=800&q=90",
    images: ["https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=800&q=90"],
    category: "Gorras", categorySlug: "gorras",
    sizes: ["Unitalla"],
    isBestSeller: true,
    description: "Gorra Jordan con el Jumpman bordado en frente. Seis paneles, cierre ajustable.",
  },
  {
    id: "new-era-59fifty-bulls",
    name: "New Era 59Fifty Chicago Bulls",
    brand: "New Era",
    price: 145000,
    image: "https://images.unsplash.com/photo-1534215754734-18e55d13e346?w=800&q=90",
    images: ["https://images.unsplash.com/photo-1534215754734-18e55d13e346?w=800&q=90"],
    category: "Gorras", categorySlug: "gorras",
    sizes: ["7","7 1/8","7 1/4","7 3/8","7 1/2"],
    isNew: true,
    description: "La gorra fitted mas iconica. Logo bordado en 3D de los Bulls de Chicago. Importada directamente.",
    tag: "FITTED",
  },
  // ACCESORIOS
  {
    id: "nike-everyday-socks-3pack",
    name: "Nike Everyday Plus Socks 3-Pack",
    brand: "Nike",
    price: 75000,
    image: "https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?w=800&q=90",
    images: ["https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?w=800&q=90"],
    category: "Accesorios", categorySlug: "accesorios",
    sizes: ["S (34-38)","M (38-42)","L (42-46)"],
    isBestSeller: true,
    description: "3 pares de medias Nike Everyday. Acolchado estrategico en talon y punta.",
  },
  {
    id: "nike-backpack-black",
    name: "Nike Brasilia Training Backpack",
    brand: "Nike",
    price: 220000,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=90",
    images: ["https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=90"],
    category: "Accesorios", categorySlug: "accesorios",
    sizes: ["Unitalla"],
    isNew: true,
    description: "Mochila Nike Brasilia en negro. Compartimento principal amplio y bolsillo frontal. 18L de capacidad.",
    tag: "NUEVO",
  },
  // OUTLET
  {
    id: "nike-air-max-90-outlet",
    name: "Nike Air Max 90 White Grey",
    brand: "Nike",
    price: 490000,
    originalPrice: 750000,
    image: "/jordan_chicago.png",
    images: ["/jordan_chicago.png"],
    category: "Outlet", categorySlug: "outlet",
    sizes: ["8","8.5","9","10","11"],
    isOutlet: true,
    description: "Air Max 90 clasico en oferta especial. Ventana de Air visible, construccion de cuero y mesh.",
    tag: "-35%",
  },
  {
    id: "champion-shorts-outlet",
    name: "Champion Middleweight Short Grey",
    brand: "Champion",
    price: 120000,
    originalPrice: 172000,
    image: "https://images.unsplash.com/photo-1592301933927-35b597393c0a?w=800&q=90",
    images: ["https://images.unsplash.com/photo-1592301933927-35b597393c0a?w=800&q=90"],
    category: "Outlet", categorySlug: "outlet",
    sizes: ["S","M","L","XL","XXL"],
    isOutlet: true,
    description: "Short Champion en oferta especial. El clasico Middleweight en gris con bolsillos. Confort total.",
    tag: "-30%",
  },
];

export const getProductsByCategory = (slug: string) =>
  products.filter((p) => p.categorySlug === slug);

export const getProductById = (id: string) =>
  products.find((p) => p.id === id);

export const getNewProducts = () =>
  products.filter((p) => p.isNew).slice(0, 6);

export const getBestSellers = () =>
  products.filter((p) => p.isBestSeller).slice(0, 4);

export const getRelatedProducts = (product: Product) =>
  products.filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id).slice(0, 4);

export const formatPrice = (price: number) =>
  `$${price.toLocaleString("es-CO")}`;
