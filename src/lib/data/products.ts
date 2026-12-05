import type { Product } from "@/types";

export const products: Product[] = [
  {
    id: "1",
    slug: "vela-artesanal-rosa-vintage",
    name: "Vela Artesanal Rosa Vintage",
    shortDescription: "Aromaterapia delicada con notas florales y vainilla",
    description:
      "Nuestra vela artesanal Rosa Vintage es una experiencia sensorial completa. Elaborada a mano con cera de soja natural, aceites esenciales de rosa damascena y un toque sutil de vainilla bourbon. Cada pieza es única, con un diseño vintage que evoca la elegancia de las boutiques parisinas.",
    price: 89.9,
    originalPrice: 119.9,
    images: [
      "https://images.unsplash.com/photo-1602607626880-6c086964edf8?w=800&q=80",
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800&q=80",
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800&q=80",
    ],
    category: "Hogar",
    categorySlug: "hogar",
    collection: "Primavera Eterna",
    stock: 45,
    sold: 128,
    rating: 4.9,
    reviewCount: 47,
    colors: [
      { name: "Rosa Pastel", hex: "#FCE7F3" },
      { name: "Champagne", hex: "#F5E8D3" },
      { name: "Blanco Marfil", hex: "#FFFDF8" },
    ],
    sizes: ["Pequeña", "Mediana", "Grande"],
    features: ["Cera de soja 100% natural", "Mecha de algodón", "40 horas de duración", "Envase reutilizable"],
    benefits: ["Ambiente relajante", "Aromaterapia natural", "Decoración elegante", "Regalo perfecto"],
    materials: ["Cera de soja", "Aceites esenciales", "Vidrio reciclado"],
    usage: "Encender en espacios ventilados. Recortar mecha a 5mm antes de cada uso.",
    isNew: true,
    tags: ["vela", "aromaterapia", "regalo", "hogar"],
  },
  {
    id: "2",
    slug: "caja-regalo-premium-floral",
    name: "Caja Regalo Premium Floral",
    shortDescription: "Curación exclusiva con productos artesanales seleccionados",
    description:
      "Una experiencia de regalo inolvidable. Nuestra caja premium incluye una selección cuidadosa de productos artesanales, envuelta en papel de seda y decorada con flores secas de temporada.",
    price: 249.9,
    originalPrice: 299.9,
    images: [
      "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=800&q=80",
      "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=800&q=80",
    ],
    category: "Regalos",
    categorySlug: "regalos",
    collection: "Edición San Valentín",
    stock: 20,
    sold: 89,
    rating: 5.0,
    reviewCount: 32,
    features: ["Empaque de lujo", "Tarjeta personalizada", "Productos artesanales", "Flores secas incluidas"],
    benefits: ["Regalo memorable", "Presentación impecable", "Productos exclusivos"],
    materials: ["Papel de seda", "Caja rígida", "Cinta de raso"],
    usage: "Ideal para ocasiones especiales: cumpleaños, aniversarios, agradecimientos.",
    isLimited: true,
    tags: ["regalo", "premium", "floral", "caja"],
  },
  {
    id: "3",
    slug: "difusor-aromatico-elegance",
    name: "Difusor Aromático Elegance",
    shortDescription: "Fragancia persistente con diseño minimalista vintage",
    description:
      "Transforma tu espacio con nuestro difusor Elegance. Diseño inspirado en la perfumería francesa clásica, con varillas de ratán y una fragancia que perdura hasta 3 meses.",
    price: 159.9,
    images: [
      "https://images.unsplash.com/photo-1595425970387-283f5a130db2?w=800&q=80",
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800&q=80",
    ],
    category: "Decoración",
    categorySlug: "decoracion",
    stock: 35,
    sold: 156,
    rating: 4.8,
    reviewCount: 63,
    colors: [
      { name: "Rosa Empolvado", hex: "#F8BBD9" },
      { name: "Dorado Suave", hex: "#D8B97A" },
    ],
    features: ["200ml de fragancia", "8 varillas de ratán", "Diseño reutilizable", "Sin alcohol"],
    benefits: ["Fragancia duradera", "Decoración sofisticada", "Ambiente acogedor"],
    materials: ["Vidrio", "Aceites naturales", "Ratán"],
    usage: "Voltear varillas semanalmente para intensificar la fragancia.",
    tags: ["difusor", "aroma", "decoración", "elegance"],
  },
  {
    id: "4",
    slug: "set-jabones-artesanales",
    name: "Set Jabones Artesanales",
    shortDescription: "Tres jabones botánicos con ingredientes orgánicos",
    description:
      "Ritual de baño elevado a arte. Set de tres jabones artesanales elaborados en frío con manteca de karité, aceite de coco y extractos botánicos.",
    price: 79.9,
    originalPrice: 99.9,
    images: [
      "https://images.unsplash.com/photo-1608245449519-27e31a4e0b4a?w=800&q=80",
    ],
    category: "Belleza",
    categorySlug: "belleza",
    stock: 60,
    sold: 203,
    rating: 4.7,
    reviewCount: 89,
    features: ["Elaboración en frío", "Ingredientes orgánicos", "Sin parabenos", "Empaque biodegradable"],
    benefits: ["Piel suave e hidratada", "Aromas naturales", "Sostenible"],
    materials: ["Karité", "Aceite de coco", "Extractos botánicos"],
    usage: "Usar diariamente. Conservar en lugar seco entre usos.",
    tags: ["jabón", "belleza", "orgánico", "artesanal"],
  },
  {
    id: "5",
    slug: "bandeja-decorativa-marmol",
    name: "Bandeja Decorativa Mármol",
    shortDescription: "Mármol rosa con detalles dorados en acabado premium",
    description:
      "Pieza de exhibición para tu tocador o mesa de centro. Bandeja de mármol rosa con bordes dorados, perfecta para organizar joyas, perfumes o velas.",
    price: 189.9,
    images: [
      "https://images.unsplash.com/photo-1616046220255-3dadae4b4ace?w=800&q=80",
    ],
    category: "Accesorios",
    categorySlug: "accesorios",
    stock: 15,
    sold: 67,
    rating: 4.9,
    reviewCount: 28,
    features: ["Mármol natural", "Detalles dorados", "Superficie pulida", "Piezas únicas"],
    benefits: ["Organización elegante", "Pieza decorativa", "Durabilidad excepcional"],
    materials: ["Mármol rosa", "Metal dorado"],
    usage: "Limpiar con paño húmedo. Evitar productos ácidos.",
    isNew: true,
    tags: ["bandeja", "mármol", "decoración", "accesorio"],
  },
  {
    id: "6",
    slug: "cojin-terciopelo-rosa",
    name: "Cojín Terciopelo Rosa",
    shortDescription: "Terciopelo suave con bordado floral vintage",
    description:
      "Confort y elegancia en cada detalle. Cojín de terciopelo rosa empolvado con bordado floral hecho a mano, relleno de plumas sintéticas premium.",
    price: 129.9,
    originalPrice: 159.9,
    images: [
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80",
    ],
    category: "Hogar",
    categorySlug: "hogar",
    stock: 28,
    sold: 94,
    rating: 4.8,
    reviewCount: 41,
    colors: [
      { name: "Rosa Empolvado", hex: "#F8BBD9" },
      { name: "Champagne", hex: "#F5E8D3" },
    ],
    features: ["Terciopelo premium", "Bordado artesanal", "Funda removible", "Relleno hipoalergénico"],
    benefits: ["Confort excepcional", "Estilo vintage", "Fácil mantenimiento"],
    materials: ["Terciopelo", "Plumas sintéticas", "Hilo de seda"],
    usage: "Lavar funda a mano o en ciclo delicado.",
    tags: ["cojín", "terciopelo", "hogar", "vintage"],
  },
  {
    id: "7",
    slug: "perfume-solido-rosa-dorada",
    name: "Perfume Sólido Rosa Dorada",
    shortDescription: "Fragancia compacta con notas de rosa y ámbar",
    description:
      "Lleva la elegancia contigo. Perfume sólido en estuche dorado con notas de rosa turca, ámbar y un toque de madera de sándalo.",
    price: 69.9,
    images: [
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=80",
    ],
    category: "Belleza",
    categorySlug: "belleza",
    collection: "Ediciones Limitadas",
    stock: 8,
    sold: 45,
    rating: 5.0,
    reviewCount: 19,
    features: ["Formato compacto", "Estuche dorado", "Ingredientes naturales", "Duración 6+ horas"],
    benefits: ["Portátil", "Fragancia sofisticada", "Ideal para regalo"],
    materials: ["Cera de abeja", "Aceites esenciales", "Estuche metálico"],
    usage: "Aplicar en puntos de pulso: muñecas, cuello, detrás de orejas.",
    isLimited: true,
    tags: ["perfume", "sólido", "belleza", "limitada"],
  },
  {
    id: "8",
    slug: "lampara-sal-rosa-artesanal",
    name: "Lámpara Sal Rosa Artesanal",
    shortDescription: "Iluminación cálida con propiedades relajantes",
    description:
      "Luz cálida y atmósfera serena. Lámpara de sal del Himalaya en base de madera artesanal, con luz LED regulable.",
    price: 199.9,
    originalPrice: 249.9,
    images: [
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800&q=80",
    ],
    category: "Decoración",
    categorySlug: "decoracion",
    stock: 12,
    sold: 38,
    rating: 4.6,
    reviewCount: 22,
    features: ["Sal del Himalaya", "Base de madera", "LED regulable", "Cable USB"],
    benefits: ["Ambiente relajante", "Luz cálida", "Pieza única"],
    materials: ["Sal rosa", "Madera de cedro", "LED"],
    usage: "Conectar vía USB. Limpiar con paño seco.",
    tags: ["lámpara", "sal", "decoración", "wellness"],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((p) => p.categorySlug === categorySlug);
}

export function searchProducts(query: string): Product[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.shortDescription.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.tags.some((t) => t.includes(q)) ||
      (p.collection?.toLowerCase().includes(q) ?? false)
  );
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter((p) => p.id !== product.id && p.categorySlug === product.categorySlug)
    .slice(0, limit);
}
