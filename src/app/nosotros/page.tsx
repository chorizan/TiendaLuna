import Image from "next/image";
import { Heart, Target, Eye, Award, Users, Sparkles } from "lucide-react";

const values = [
  { icon: Heart, title: "Pasión", desc: "Amor por cada detalle artesanal" },
  { icon: Award, title: "Calidad", desc: "Materiales premium seleccionados" },
  { icon: Sparkles, title: "Exclusividad", desc: "Piezas únicas y ediciones limitadas" },
  { icon: Users, title: "Confianza", desc: "Relaciones duraderas con nuestras clientas" },
];

export default function NosotrosPage() {
  return (
    <div className="pt-28 pb-16">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div>
            <p className="text-sm font-medium tracking-widest text-rosa-vintage uppercase">
              Nuestra historia
            </p>
            <h1 className="mt-3 font-display text-4xl text-gray-800 sm:text-5xl lg:text-6xl">
              Donde la elegancia
              <span className="block text-rosa-vintage italic">encuentra el alma</span>
            </h1>
            <p className="mt-6 leading-relaxed text-gray-600">
              Luna nació del sueño de crear un espacio donde cada producto cuente
              una historia. Inspirados en las boutiques europeas y la estética vintage
              contemporánea, seleccionamos piezas que transforman lo cotidiano en
              extraordinario.
            </p>
            <p className="mt-4 leading-relaxed text-gray-600">
              Desde nuestro taller en Lima, trabajamos con artesanos locales e
              internacionales para ofrecer productos que combinan tradición, calidad
              y diseño atemporal.
            </p>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-medium">
            <Image
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80"
              alt="Nuestra boutique"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          {[
            {
              icon: Target,
              title: "Misión",
              text: "Crear experiencias de compra memorables a través de productos artesanales que inspiren, embellezcan y conecten emocionalmente.",
            },
            {
              icon: Eye,
              title: "Visión",
              text: "Ser la tienda virtual premium de referencia en Latinoamérica, reconocida por nuestra estética, calidad y servicio excepcional.",
            },
            {
              icon: Heart,
              title: "Compromiso",
              text: "Cada producto pasa por un riguroso proceso de selección. Trabajamos solo con materiales nobles y procesos sostenibles.",
            },
          ].map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="rounded-3xl bg-blanco-puro p-8 shadow-soft"
            >
              <Icon className="h-8 w-8 text-rosa-vintage" />
              <h2 className="mt-4 font-display text-xl text-gray-800">{title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center font-display text-3xl text-gray-800">Nuestros valores</h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-3xl bg-rosa-pastel/30 p-6 text-center"
            >
              <Icon className="mx-auto h-8 w-8 text-rosa-vintage" />
              <h3 className="mt-4 font-display text-lg text-gray-800">{title}</h3>
              <p className="mt-2 text-sm text-gray-600">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl text-gray-800">Nuestro proceso</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-4">
          {[
            { step: "01", title: "Selección", desc: "Curamos cada pieza con criterio editorial" },
            { step: "02", title: "Artesanía", desc: "Trabajamos con maestros artesanos" },
            { step: "03", title: "Empaque", desc: "Presentación premium digna de regalo" },
            { step: "04", title: "Entrega", desc: "Envío cuidadoso hasta tu puerta" },
          ].map(({ step, title, desc }) => (
            <div key={step} className="relative">
              <span className="font-display text-5xl text-rosa-pastel">{step}</span>
              <h3 className="mt-2 font-display text-lg text-gray-800">{title}</h3>
              <p className="mt-2 text-sm text-gray-600">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl text-gray-800">Nuestro equipo</h2>
        <div className="mt-12 grid gap-8 sm:grid-cols-3">
          {[
            { name: "Luna M.", role: "Fundadora & Directora Creativa", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80" },
            { name: "Sofía R.", role: "Curadora de Productos", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80" },
            { name: "Lucía P.", role: "Atención al Cliente", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80" },
          ].map((member) => (
            <div key={member.name} className="text-center">
              <div className="relative mx-auto aspect-square w-48 overflow-hidden rounded-full shadow-soft">
                <Image src={member.img} alt={member.name} fill className="object-cover" sizes="192px" />
              </div>
              <h3 className="mt-4 font-display text-lg text-gray-800">{member.name}</h3>
              <p className="text-sm text-rosa-vintage">{member.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
