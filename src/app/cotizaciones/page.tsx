"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Trash2, Minus, Plus, Send, Mail, MessageCircle } from "lucide-react";
import { useQuotes } from "@/context/QuotesContext";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { formatPrice } from "@/lib/utils";
import type { QuoteFormData } from "@/types";

const WHATSAPP_NUMBER = "51960929243";
const CONTACT_EMAIL = "hola@luna.com";

export default function CotizacionesPage() {
  const {
    items,
    removeItem,
    updateQuantity,
    updateNotes,
    clearQuotes,
    buildWhatsAppMessage,
    buildEmailBody,
  } = useQuotes();

  const [form, setForm] = useState<QuoteFormData>({
    name: "",
    company: "",
    email: "",
    whatsapp: "",
    city: "",
    message: "",
    comments: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const updateField = (field: keyof QuoteFormData, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleWhatsApp = () => {
    const msg = buildWhatsAppMessage(form);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
    setSubmitted(true);
  };

  const handleEmail = () => {
    const body = buildEmailBody(form);
    window.open(
      `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Solicitud de Cotización — Luna")}&body=${body}`,
      "_blank"
    );
    setSubmitted(true);
  };

  const isValid =
    form.name && form.email && form.whatsapp && form.city && form.message && items.length > 0;

  return (
    <div className="pt-28 pb-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-medium tracking-widest text-rosa-vintage uppercase">
          Cotizaciones
        </p>
        <h1 className="mt-3 font-display text-4xl text-gray-800 sm:text-5xl">
          Solicitar cotización
        </h1>
        <p className="mt-4 text-gray-500">
          Agrega productos desde la tienda y completa el formulario para recibir
          una cotización personalizada.
        </p>

        {items.length === 0 ? (
          <div className="mt-16 rounded-3xl bg-rosa-pastel/30 p-12 text-center">
            <p className="text-gray-500">No tienes productos en tu lista de cotización.</p>
            <Button variant="primary" asLink href="/tienda" className="mt-6">
              Explorar tienda
            </Button>
          </div>
        ) : (
          <div className="mt-12 space-y-8">
            <div className="rounded-3xl bg-blanco-puro p-6 shadow-soft">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl text-gray-800">
                  Productos seleccionados ({items.length})
                </h2>
                <button
                  onClick={clearQuotes}
                  className="text-xs text-gray-400 hover:text-red-400"
                >
                  Vaciar lista
                </button>
              </div>

              <div className="mt-6 space-y-4">
                {items.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex gap-4 rounded-2xl border border-rosa-pastel p-4"
                  >
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-rosa-pastel">
                      <Image
                        src={item.product.images[0]}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                        sizes="64px"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <Link
                        href={`/tienda/${item.product.slug}`}
                        className="text-sm font-medium text-gray-800 hover:text-rosa-vintage"
                      >
                        {item.product.name}
                      </Link>
                      <p className="text-sm text-rosa-vintage">
                        {formatPrice(item.product.price)}
                      </p>
                      <div className="mt-2 flex items-center gap-3">
                        <div className="flex items-center gap-1 rounded-full border border-rosa-pastel">
                          <button
                            onClick={() =>
                              updateQuantity(item.product.id, item.quantity - 1)
                            }
                            className="p-1 hover:bg-rosa-pastel rounded-full"
                            aria-label="Disminuir"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-6 text-center text-xs">{item.quantity}</span>
                          <button
                            onClick={() =>
                              updateQuantity(item.product.id, item.quantity + 1)
                            }
                            className="p-1 hover:bg-rosa-pastel rounded-full"
                            aria-label="Aumentar"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <button
                          onClick={() => removeItem(item.product.id)}
                          className="text-gray-400 hover:text-red-400"
                          aria-label="Eliminar"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <input
                        type="text"
                        placeholder="Comentarios sobre este producto..."
                        value={item.notes ?? ""}
                        onChange={(e) => updateNotes(item.product.id, e.target.value)}
                        className="mt-2 w-full rounded-xl border border-rosa-pastel px-3 py-1.5 text-xs focus:border-rosa-vintage focus:outline-none"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <form
              className="space-y-6 rounded-3xl bg-blanco-puro p-8 shadow-soft"
              onSubmit={(e) => e.preventDefault()}
            >
              <h2 className="font-display text-xl text-gray-800">Tus datos</h2>

              <div className="grid gap-6 sm:grid-cols-2">
                <Input
                  id="name"
                  label="Nombre *"
                  value={form.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  required
                />
                <Input
                  id="company"
                  label="Empresa (opcional)"
                  value={form.company}
                  onChange={(e) => updateField("company", e.target.value)}
                />
                <Input
                  id="email"
                  label="Correo electrónico *"
                  type="email"
                  value={form.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  required
                />
                <Input
                  id="whatsapp"
                  label="WhatsApp *"
                  type="tel"
                  value={form.whatsapp}
                  onChange={(e) => updateField("whatsapp", e.target.value)}
                  required
                />
                <Input
                  id="city"
                  label="Ciudad *"
                  value={form.city}
                  onChange={(e) => updateField("city", e.target.value)}
                  required
                  className="sm:col-span-2"
                />
              </div>

              <Textarea
                id="message"
                label="Mensaje *"
                rows={4}
                value={form.message}
                onChange={(e) => updateField("message", e.target.value)}
                placeholder="Cuéntanos sobre tu pedido, ocasión especial, cantidad estimada..."
                required
              />

              <Textarea
                id="comments"
                label="Comentarios adicionales"
                rows={3}
                value={form.comments}
                onChange={(e) => updateField("comments", e.target.value)}
              />

              <div className="flex flex-col gap-3 sm:flex-row">
                <Button
                  variant="primary"
                  size="lg"
                  className="flex-1"
                  disabled={!isValid}
                  onClick={handleWhatsApp}
                >
                  <MessageCircle className="h-5 w-5" />
                  Enviar por WhatsApp
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="flex-1"
                  disabled={!isValid}
                  onClick={handleEmail}
                >
                  <Mail className="h-5 w-5" />
                  Enviar por correo
                </Button>
              </div>

              {submitted && (
                <p className="text-center text-sm text-green-600">
                  ¡Solicitud preparada! Revisa tu aplicación de mensajes o correo.
                </p>
              )}
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
