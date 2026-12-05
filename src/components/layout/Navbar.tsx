"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  Menu,
  X,
  MessageCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import { useFavorites } from "@/context/FavoritesContext";
import { useQuotes } from "@/context/QuotesContext";
import { SearchModal } from "@/components/shop/SearchModal";

const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/tienda", label: "Tienda" },
  { href: "/categorias", label: "Categorías" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/promociones", label: "Promociones" },
  { href: "/cotizaciones", label: "Cotizaciones" },
  { href: "/contacto", label: "Contacto" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { itemCount, toggleCart } = useCart();
  const { favorites } = useFavorites();
  const { itemCount: quoteCount } = useQuotes();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 right-0 left-0 z-50 transition-all duration-500",
          scrolled
            ? "glass shadow-soft py-3"
            : "bg-transparent py-5"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="group flex items-center gap-2">
            <span className="font-display text-2xl font-light tracking-widest text-rosa-vintage transition-colors group-hover:text-rosa-empolvado sm:text-3xl">
              LUNA
            </span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium tracking-wide text-gray-600 transition-colors hover:text-rosa-vintage"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <IconButton onClick={() => setSearchOpen(true)} label="Buscar">
              <Search className="h-5 w-5" />
            </IconButton>

            <IconButton
              href="https://wa.me/51960929243"
              label="WhatsApp"
              className="hidden sm:flex"
            >
              <MessageCircle className="h-5 w-5" />
            </IconButton>

            <IconButton href="/favoritos" label="Favoritos" badge={favorites.length}>
              <Heart className="h-5 w-5" />
            </IconButton>

            <IconButton href="/cotizaciones" label="Cotizaciones" badge={quoteCount}>
              <span className="text-xs font-bold">📋</span>
            </IconButton>

            <IconButton onClick={() => toggleCart(true)} label="Carrito" badge={itemCount}>
              <ShoppingBag className="h-5 w-5" />
            </IconButton>

            <IconButton href="/perfil" label="Perfil" className="hidden sm:flex">
              <User className="h-5 w-5" />
            </IconButton>

            <button
              onClick={() => setMobileOpen(true)}
              className="rounded-full p-2.5 text-gray-600 transition-colors hover:bg-rosa-pastel hover:text-rosa-vintage lg:hidden"
              aria-label="Abrir menú"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="fixed top-0 right-0 z-50 flex h-full w-80 flex-col bg-blanco-marfil shadow-medium lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-rosa-pastel p-6">
                <span className="font-display text-xl tracking-widest text-rosa-vintage">
                  LUNA
                </span>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="rounded-full p-2 hover:bg-rosa-pastel"
                  aria-label="Cerrar menú"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="flex flex-1 flex-col gap-1 overflow-y-auto p-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-2xl px-4 py-3.5 text-base font-medium text-gray-700 transition-colors hover:bg-rosa-pastel hover:text-rosa-vintage"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}

function IconButton({
  children,
  onClick,
  href,
  label,
  badge,
  className,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  label: string;
  badge?: number;
  className?: string;
}) {
  const classes = cn(
    "relative rounded-full p-2.5 text-gray-600 transition-all duration-300 hover:bg-rosa-pastel hover:text-rosa-vintage",
    className
  );

  const content = (
    <>
      {children}
      {badge !== undefined && badge > 0 && (
        <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-rosa-vintage text-[10px] font-bold text-white">
          {badge > 9 ? "9+" : badge}
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes} aria-label={label}>
        {content}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={classes} aria-label={label}>
      {content}
    </button>
  );
}
