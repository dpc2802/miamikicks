import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import CartDrawer from "@/components/CartDrawer";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import SmoothScroll from "@/components/SmoothScroll";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Miami Kicks Co. | Sneakers y Streetwear 100% Originales",
  description:
    "Importadores directos desde Miami. Sneakers Nike, Jordan, Adidas y streetwear premium 100% originales con envios seguros a toda Colombia.",
  keywords:
    "sneakers colombia, tenis originales miami, jordan colombia, nike originales, streetwear colombia",
  openGraph: {
    title: "Miami Kicks Co. | Sneakers Originales desde Miami",
    description:
      "Importadores directos desde Miami. 100% Originales. Envios a Colombia.",
    type: "website",
    images: [
      {
        url: "/hero.png",
        width: 1200,
        height: 630,
        alt: "Miami Kicks Co. Hero Image",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={inter.className}>
      <body>
        <SmoothScroll>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "LocalBusiness",
                name: "Miami Kicks Co.",
                image: "https://miamikicks.vercel.app/hero.png",
                telephone: "+1234567890",
                address: {
                  "@type": "PostalAddress",
                  addressLocality: "Miami",
                  addressRegion: "FL",
                  addressCountry: "US"
                },
                openingHours: "Mo-Su 09:00-20:00",
                priceRange: "$$"
              })
            }}
          />
          <Navbar />
          <CartDrawer />
          <main>{children}</main>
          <Footer />
          <FloatingWhatsApp />
        </SmoothScroll>
      </body>
    </html>
  );
}
