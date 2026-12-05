import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <p className="font-display text-8xl text-rosa-pastel">404</p>
      <h1 className="mt-4 font-display text-3xl text-gray-800">
        Página no encontrada
      </h1>
      <p className="mt-2 max-w-md text-gray-500">
        La página que buscas no existe o ha sido movida.
      </p>
      <Button variant="primary" asLink href="/" className="mt-8">
        Volver al inicio
      </Button>
    </div>
  );
}
