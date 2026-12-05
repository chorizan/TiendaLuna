"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { formatPrice } from "@/lib/utils";

export function CartDrawer() {
  const {
    items,
    isOpen,
    toggleCart,
    removeItem,
    updateQuantity,
    clearCart,
    subtotal,
    tax,
    shipping,
    discount,
    total,
    applyCoupon,
  } = useCart();
  const [couponCode, setCouponCode] = useState("");
  const [couponError, setCouponError] = useState("");

  const handleCoupon = () => {
    if (applyCoupon(couponCode)) {
      setCouponError("");
      setCouponCode("");
    } else {
      setCouponError("Cupón no válido");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/30 backdrop-blur-sm"
            onClick={() => toggleCart(false)}
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 z-[70] flex h-full w-full max-w-md flex-col bg-blanco-marfil shadow-medium"
          >
            <div className="flex items-center justify-between border-b border-rosa-pastel px-6 py-5">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-rosa-vintage" />
                <h2 className="font-display text-xl text-gray-800">
                  Tu carrito
                </h2>
                {items.length > 0 && (
                  <span className="rounded-full bg-rosa-pastel px-2 py-0.5 text-xs font-semibold text-rosa-vintage">
                    {items.reduce((s, i) => s + i.quantity, 0)}
                  </span>
                )}
              </div>
              <button
                onClick={() => toggleCart(false)}
                className="rounded-full p-2 hover:bg-rosa-pastel"
                aria-label="Cerrar carrito"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
                  <ShoppingBag className="h-16 w-16 text-rosa-pastel" />
                  <p className="text-gray-500">Tu carrito está vacío</p>
                  <Link
                    href="/tienda"
                    onClick={() => toggleCart(false)}
                    className="inline-flex items-center justify-center rounded-full bg-rosa-vintage px-6 py-3 text-sm font-semibold text-white shadow-soft transition-all hover:bg-rosa-empolvado"
                  >
                    Explorar tienda
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <div
                      key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}`}
                      className="flex gap-4 rounded-2xl bg-blanco-puro p-4 shadow-soft"
                    >
                      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-rosa-pastel">
                        <Image
                          src={item.product.images[0]}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                          sizes="80px"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <Link
                          href={`/tienda/${item.product.slug}`}
                          onClick={() => toggleCart(false)}
                          className="line-clamp-1 text-sm font-medium text-gray-800 hover:text-rosa-vintage"
                        >
                          {item.product.name}
                        </Link>
                        {item.selectedColor && (
                          <p className="text-xs text-gray-400">
                            Color: {item.selectedColor}
                          </p>
                        )}
                        {item.selectedSize && (
                          <p className="text-xs text-gray-400">
                            Tamaño: {item.selectedSize}
                          </p>
                        )}
                        <p className="mt-1 text-sm font-semibold text-rosa-vintage">
                          {formatPrice(item.product.price)}
                        </p>
                        <div className="mt-2 flex items-center justify-between">
                          <div className="flex items-center gap-2 rounded-full border border-rosa-pastel">
                            <button
                              onClick={() =>
                                updateQuantity(item.product.id, item.quantity - 1)
                              }
                              className="rounded-full p-1.5 hover:bg-rosa-pastel"
                              aria-label="Disminuir cantidad"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-6 text-center text-sm">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQuantity(item.product.id, item.quantity + 1)
                              }
                              className="rounded-full p-1.5 hover:bg-rosa-pastel"
                              aria-label="Aumentar cantidad"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <button
                            onClick={() => removeItem(item.product.id)}
                            className="rounded-full p-2 text-gray-400 hover:bg-red-50 hover:text-red-400"
                            aria-label="Eliminar producto"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-rosa-pastel px-6 py-5">
                <div className="mb-4 flex gap-2">
                  <Input
                    placeholder="Cupón de descuento"
                    value={couponCode}
                    onChange={(e) => {
                      setCouponCode(e.target.value);
                      setCouponError("");
                    }}
                    error={couponError}
                    className="flex-1"
                  />
                  <Button variant="outline" size="sm" onClick={handleCoupon}>
                    Aplicar
                  </Button>
                </div>

                <div className="space-y-2 text-sm">
                  <Row label="Subtotal" value={formatPrice(subtotal)} />
                  {discount > 0 && (
                    <Row label="Descuento" value={`-${formatPrice(discount)}`} accent />
                  )}
                  <Row label="IGV (18%)" value={formatPrice(tax)} />
                  <Row label="Envío" value={formatPrice(shipping)} />
                  <div className="border-t border-rosa-pastel pt-2">
                    <Row label="Total" value={formatPrice(total)} bold />
                  </div>
                </div>

                <div className="mt-5 space-y-3">
                  <Button variant="primary" size="lg" className="w-full">
                    Finalizar compra
                  </Button>
                  <div className="grid grid-cols-2 gap-3">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => toggleCart(false)}
                    >
                      Seguir comprando
                    </Button>
                    <Link
                      href="/cotizaciones"
                      className="inline-flex items-center justify-center rounded-full border-2 border-rosa-vintage px-4 py-2 text-sm font-semibold text-rosa-vintage transition-all hover:bg-rosa-pastel"
                    >
                      Cotización
                    </Link>
                  </div>
                  <button
                    onClick={clearCart}
                    className="w-full text-center text-xs text-gray-400 transition-colors hover:text-red-400"
                  >
                    Vaciar carrito
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function Row({
  label,
  value,
  bold,
  accent,
}: {
  label: string;
  value: string;
  bold?: boolean;
  accent?: boolean;
}) {
  return (
    <div className="flex justify-between">
      <span className={bold ? "font-semibold text-gray-800" : "text-gray-500"}>
        {label}
      </span>
      <span
        className={
          bold
            ? "text-lg font-bold text-rosa-vintage"
            : accent
              ? "text-green-600"
              : "text-gray-700"
        }
      >
        {value}
      </span>
    </div>
  );
}
