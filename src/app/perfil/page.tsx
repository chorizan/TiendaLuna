"use client";

import { User, Package, Heart, FileText, Settings } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useFavorites } from "@/context/FavoritesContext";
import { useCart } from "@/context/CartContext";
import { useQuotes } from "@/context/QuotesContext";

const menuItems = [
  { icon: Package, label: "Mis pedidos", href: "#" },
  { icon: Heart, label: "Favoritos", href: "/favoritos" },
  { icon: FileText, label: "Cotizaciones", href: "/cotizaciones" },
  { icon: Settings, label: "Configuración", href: "#" },
];

export default function PerfilPage() {
  const { favorites } = useFavorites();
  const { itemCount } = useCart();
  const { itemCount: quoteCount } = useQuotes();

  return (
    <div className="pt-28 pb-16">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-rosa-pastel">
            <User className="h-10 w-10 text-rosa-vintage" />
          </div>
          <h1 className="mt-4 font-display text-3xl text-gray-800">Mi cuenta</h1>
          <p className="mt-2 text-gray-500">Gestiona tu perfil y preferencias</p>
        </div>

        <div className="mt-8 grid grid-cols-3 gap-4">
          {[
            { label: "Carrito", value: itemCount },
            { label: "Favoritos", value: favorites.length },
            { label: "Cotizaciones", value: quoteCount },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl bg-rosa-pastel/30 p-4 text-center"
            >
              <p className="text-2xl font-semibold text-rosa-vintage">{stat.value}</p>
              <p className="text-xs text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 space-y-2">
          {menuItems.map(({ icon: Icon, label, href }) => (
            <Link
              key={label}
              href={href}
              className="flex items-center gap-4 rounded-2xl bg-blanco-puro p-4 shadow-soft transition-colors hover:bg-rosa-pastel/30"
            >
              <Icon className="h-5 w-5 text-rosa-vintage" />
              <span className="font-medium text-gray-700">{label}</span>
            </Link>
          ))}
        </div>

        <form
          className="mt-8 space-y-4 rounded-3xl bg-blanco-puro p-8 shadow-soft"
          onSubmit={(e) => e.preventDefault()}
        >
          <h2 className="font-display text-xl text-gray-800">Datos personales</h2>
          <Input id="profile-name" label="Nombre completo" placeholder="Tu nombre" />
          <Input id="profile-email" label="Correo electrónico" type="email" placeholder="tu@email.com" />
          <Input id="profile-phone" label="WhatsApp" type="tel" placeholder="+51 999 999 999" />
          <Button variant="primary" type="submit" className="w-full">
            Guardar cambios
          </Button>
        </form>
      </div>
    </div>
  );
}
