"use client";

import Link from "next/link";
import { Home, ShoppingBag, Grid3X3, Heart, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import { usePathname } from "next/navigation";

const tabs = [
  { href: "/", icon: Home, label: "Inicio" },
  { href: "/tienda", icon: ShoppingBag, label: "Tienda" },
  { href: "/categorias", icon: Grid3X3, label: "Categorías" },
  { href: "/favoritos", icon: Heart, label: "Favoritos" },
  { href: "/perfil", icon: User, label: "Perfil" },
];

export function MobileBottomNav() {
  const pathname = usePathname();
  const { itemCount, toggleCart } = useCart();

  return (
    <nav className="fixed right-0 bottom-0 left-0 z-40 border-t border-rosa-pastel bg-blanco-puro/95 backdrop-blur-lg md:hidden">
      <div className="flex items-center justify-around px-2 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        {tabs.map(({ href, icon: Icon, label }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex flex-col items-center gap-0.5 rounded-2xl px-3 py-2 transition-colors",
                active ? "text-rosa-vintage" : "text-gray-400"
              )}
            >
              <Icon className={cn("h-5 w-5", active && "fill-rosa-pastel")} />
              <span className="text-[10px] font-medium">{label}</span>
            </Link>
          );
        })}
        <button
          onClick={() => toggleCart(true)}
          className="relative flex flex-col items-center gap-0.5 rounded-2xl px-3 py-2 text-gray-400"
          aria-label="Carrito"
        >
          <ShoppingBag className="h-5 w-5" />
          <span className="text-[10px] font-medium">Carrito</span>
          {itemCount > 0 && (
            <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rosa-vintage text-[9px] font-bold text-white">
              {itemCount}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
}
