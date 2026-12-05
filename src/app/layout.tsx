import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { CartDrawer } from "@/components/shop/CartDrawer";
import { AppProviders } from "@/context/AppProviders";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Luna — Tienda Virtual Premium",
    template: "%s | Luna",
  },
  description:
    "Tienda virtual premium con estética vintage contemporánea. Productos artesanales seleccionados con elegancia, delicadeza y exclusividad.",
  keywords: ["tienda", "premium", "vintage", "regalos", "decoración", "belleza"],
  openGraph: {
    type: "website",
    locale: "es_PE",
    siteName: "Luna",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${playfair.variable} ${poppins.variable}`}>
      <body className="min-h-screen bg-blanco-marfil pb-20 md:pb-0">
        <AppProviders>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <MobileBottomNav />
          <FloatingActions />
          <CartDrawer />
        </AppProviders>
      </body>
    </html>
  );
}
