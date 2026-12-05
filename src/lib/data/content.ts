import type { Testimonial, Promotion, BlogPost } from "@/types";

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "María Elena V.",
    role: "Cliente frecuente",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80",
    rating: 5,
    text: "Cada producto de Luna es una obra de arte. La vela Rosa Vintage transformó completamente la atmósfera de mi hogar. La calidad y el empaque son simplemente excepcionales.",
  },
  {
    id: "2",
    name: "Camila R.",
    role: "Diseñadora de interiores",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80",
    rating: 5,
    text: "Recomiendo Luna a todos mis clientes. Sus piezas de decoración elevan cualquier espacio con esa elegancia vintage que buscan las marcas de lujo.",
  },
  {
    id: "3",
    name: "Valentina S.",
    role: "Empresaria",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&q=80",
    rating: 5,
    text: "Las cajas regalo premium son perfectas para mis clientes corporativos. El servicio de cotización es ágil y profesional. Una marca que transmite confianza.",
  },
  {
    id: "4",
    name: "Andrea L.",
    role: "Influencer de lifestyle",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&q=80",
    rating: 4,
    text: "La experiencia de compra es tan hermosa como los productos. Desde la navegación hasta la entrega, todo respira lujo y delicadeza.",
  },
];

export const promotions: Promotion[] = [
  {
    id: "1",
    title: "Colección Primavera Eterna",
    subtitle: "Hasta 25% de descuento en fragancias florales",
    discount: "-25%",
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486cfe2?w=1200&q=80",
    link: "/promociones",
  },
  {
    id: "2",
    title: "Edición San Valentín",
    subtitle: "Regalos exclusivos con empaque premium incluido",
    discount: "2x1",
    image: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=1200&q=80",
    link: "/promociones",
  },
  {
    id: "3",
    title: "Ediciones Limitadas",
    subtitle: "Piezas únicas — solo 50 unidades disponibles",
    discount: "Nuevo",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80",
    link: "/tienda?filter=limitada",
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "rituales-bienestar-hogar",
    title: "5 Rituales de Bienestar para Transformar tu Hogar",
    excerpt: "Descubre cómo crear un santuario personal con aromaterapia, iluminación cálida y texturas que abrazan.",
    content: "El hogar es nuestro refugio...",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80",
    category: "Inspiración",
    date: "2026-03-01",
    readTime: "5 min",
  },
  {
    id: "2",
    slug: "guia-regalos-elegantes",
    title: "Guía Definitiva de Regalos Elegantes para Ella",
    excerpt: "Selección curada de regalos que transmiten sofisticación, cariño y atención al detalle.",
    content: "Regalar es un arte...",
    image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=800&q=80",
    category: "Consejos",
    date: "2026-02-20",
    readTime: "7 min",
  },
  {
    id: "3",
    slug: "tendencias-decoracion-vintage",
    title: "Tendencias 2026: El Regreso del Estilo Vintage Contemporáneo",
    excerpt: "Cómo integrar piezas vintage con estética moderna para un hogar atemporal y sofisticado.",
    content: "El vintage nunca pasa de moda...",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80",
    category: "Novedades",
    date: "2026-02-10",
    readTime: "6 min",
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
