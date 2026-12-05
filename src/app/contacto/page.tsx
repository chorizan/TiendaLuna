"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";

export default function ContactoPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="pt-28 pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-medium tracking-widest text-rosa-vintage uppercase">
          Contacto
        </p>
        <h1 className="mt-3 font-display text-4xl text-gray-800 sm:text-5xl">
          Hablemos
        </h1>
        <p className="mt-4 max-w-2xl text-gray-500">
          Estamos aquí para ayudarte. Escríbenos y te responderemos en menos de 24 horas.
        </p>

        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          <form
            className="space-y-6 rounded-3xl bg-blanco-puro p-8 shadow-soft"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <Input id="contact-name" label="Nombre" required />
              <Input id="contact-email" label="Correo" type="email" required />
            </div>
            <Input id="contact-phone" label="Teléfono / WhatsApp" type="tel" />
            <Input id="contact-subject" label="Asunto" required />
            <Textarea id="contact-message" label="Mensaje" rows={5} required />
            <Button variant="primary" size="lg" type="submit" className="w-full">
              <Send className="h-4 w-4" />
              Enviar mensaje
            </Button>
            {sent && (
              <p className="text-center text-sm text-green-600">
                ¡Mensaje enviado! Te contactaremos pronto.
              </p>
            )}
          </form>

          <div className="space-y-8">
            {[
              { icon: MapPin, title: "Dirección", text: "Av. Larco 123, Miraflores\nLima, Perú" },
              { icon: Mail, title: "Correo", text: "hola@luna.com" },
              { icon: Phone, title: "Teléfono / WhatsApp", text: "+51 960 929 243" },
              { icon: Clock, title: "Horario", text: "Lun - Sáb: 9:00 - 19:00\nDom: 10:00 - 14:00" },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-rosa-pastel">
                  <Icon className="h-5 w-5 text-rosa-vintage" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-800">{title}</h3>
                  <p className="mt-1 whitespace-pre-line text-sm text-gray-500">{text}</p>
                </div>
              </div>
            ))}

            <div className="overflow-hidden rounded-3xl shadow-soft">
              <iframe
                title="Ubicación Luna"
                src="https://maps.google.com/maps?q=Miraflores,Lima,Peru&output=embed"
                className="h-64 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
