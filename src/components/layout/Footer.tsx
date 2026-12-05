"use client";

import Link from "next/link";
import { Share2, Globe, Mail, MapPin, Phone } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

const footerLinks = {
  tienda: [
    { href: "/tienda", label: "Todos los productos" },
    { href: "/categorias", label: "Categorías" },
    { href: "/promociones", label: "Promociones" },
    { href: "/cotizaciones", label: "Cotizaciones" },
  ],
  empresa: [
    { href: "/nosotros", label: "Nosotros" },
    { href: "/blog", label: "Blog" },
    { href: "/contacto", label: "Contacto" },
  ],
  legal: [
    { href: "/politicas", label: "Políticas de privacidad" },
    { href: "/terminos", label: "Términos y condiciones" },
    { href: "/devoluciones", label: "Cambios y devoluciones" },
    { href: "/faq", label: "Preguntas frecuentes" },
    { href: "/reclamaciones", label: "Libro de reclamaciones" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-rosa-pastel bg-blanco-puro">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/">
              <span className="font-display text-3xl font-light tracking-widest text-rosa-vintage">
                LUNA
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-gray-500">
              Tienda virtual premium con estética vintage contemporánea. Cada producto
              es una pieza de colección, seleccionada con amor y dedicación artesanal.
            </p>
            <div className="mt-6 space-y-2 text-sm text-gray-500">
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-rosa-vintage" />
                Lima, Perú
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-rosa-vintage" />
                hola@luna.com
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-rosa-vintage" />
                +51 960 929 243
              </p>
            </div>
            <div className="mt-6 flex gap-3">
              {[Share2, Globe].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-rosa-pastel text-rosa-vintage transition-all hover:bg-rosa-vintage hover:text-white"
                  aria-label="Red social"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold tracking-wider text-gray-800 uppercase">
              Tienda
            </h4>
            <ul className="space-y-3">
              {footerLinks.tienda.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-500 transition-colors hover:text-rosa-vintage"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold tracking-wider text-gray-800 uppercase">
              Empresa
            </h4>
            <ul className="space-y-3">
              {footerLinks.empresa.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-500 transition-colors hover:text-rosa-vintage"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold tracking-wider text-gray-800 uppercase">
              Legal
            </h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-500 transition-colors hover:text-rosa-vintage"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 rounded-3xl bg-rosa-pastel/50 p-8 text-center md:text-left">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div>
              <h4 className="font-display text-xl text-gray-800">
                Suscríbete a nuestro boletín
              </h4>
              <p className="mt-1 text-sm text-gray-500">
                Recibe inspiración, novedades y ofertas exclusivas.
              </p>
            </div>
            <form className="flex w-full max-w-md gap-3" onSubmit={(e) => e.preventDefault()}>
              <Input
                type="email"
                placeholder="tu@email.com"
                className="flex-1"
                aria-label="Email para boletín"
              />
              <Button type="submit" variant="primary">
                Suscribirse
              </Button>
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-rosa-pastel pt-8 sm:flex-row">
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} Luna. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-4 text-xs text-gray-400">
            <span>Visa</span>
            <span>•</span>
            <span>Mastercard</span>
            <span>•</span>
            <span>Yape</span>
            <span>•</span>
            <span>Plin</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
