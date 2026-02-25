"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/lib/cartStore";
import { formatPrice } from "@/lib/products";

export default function CheckoutPage() {
  const router = useRouter();
  const items    = useCartStore((s) => s.items);
  const total    = useCartStore((s) => s.total);
  const subtotal = useCartStore((s) => s.subtotal);
  const discount = useCartStore((s) => s.discount);
  const shipping = useCartStore((s) => s.shipping);

  const [nombre,   setNombre]   = useState("");
  const [apellido, setApellido] = useState("");
  const [email,    setEmail]    = useState("");
  const [telefono, setTelefono] = useState("");
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState<string | null>(null);

  if (items.length === 0) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#f8f6f3]">
        <div className="text-center">
          <p className="text-gray-500 mb-4">Tu carrito está vacío.</p>
          <button
            onClick={() => router.push("/catalogo")}
            className="text-sm font-medium text-gray-900 underline underline-offset-4"
          >
            Ver catálogo
          </button>
        </div>
      </main>
    );
  }

  async function handlePagar(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/checkout/wompi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre,
          apellido,
          email,
          telefono,
          items: items.map((i) => ({
            id:    i.key,
            name:  i.product.name,
            price: i.product.price,
            qty:   i.qty,
            size:  i.size,
            color: i.color,
          })),
          total: total(),
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Error al crear el pago");

      window.location.href = data.url;
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f8f6f3] py-10 px-4">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* ── Formulario ── */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h1 className="text-xl font-bold text-gray-900 mb-1">Finalizar compra</h1>
          <p className="text-sm text-gray-400 mb-6">Ingresa tus datos para continuar al pago</p>

          <form onSubmit={handlePagar} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1.5">
                  Nombre
                </label>
                <input
                  required value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  placeholder="Juan"
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1.5">
                  Apellido
                </label>
                <input
                  required value={apellido}
                  onChange={(e) => setApellido(e.target.value)}
                  placeholder="García"
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1.5">
                Correo electrónico
              </label>
              <input
                type="email" required value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@correo.com"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1.5">
                Teléfono
              </label>
              <input
                type="tel" required value={telefono}
                onChange={(e) => setTelefono(e.target.value)}
                placeholder="3001234567"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
              />
            </div>

            {error && (
              <p className="text-red-500 text-sm bg-red-50 border border-red-200 rounded-xl px-4 py-2">
                {error}
              </p>
            )}

            <button
              type="submit" disabled={loading}
              className="w-full bg-gray-900 text-white font-medium py-3 rounded-xl hover:bg-gray-700 transition disabled:opacity-50 flex items-center justify-center gap-2 mt-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                  </svg>
                  Redirigiendo a Wompi...
                </>
              ) : (
                <>
                  Pagar {formatPrice(total())}
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                  </svg>
                </>
              )}
            </button>

            <p className="text-xs text-center text-gray-400 mt-2 flex items-center justify-center gap-1">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
              </svg>
              Pago seguro procesado por Wompi
            </p>
          </form>
        </div>

        {/* ── Resumen ── */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 h-fit">
          <h2 className="text-base font-semibold text-gray-800 mb-4">Resumen del pedido</h2>

          <div className="divide-y divide-gray-100">
            {items.map((item) => (
              <div key={item.key} className="py-3 flex justify-between items-center gap-3">
                <div className="flex items-center gap-3">
                  {/* Muestra color como swatch ya que no hay imagen */}
                  <div
                    className="w-11 h-11 rounded-lg flex-shrink-0 border border-gray-100"
                    style={{ background: `linear-gradient(135deg, #e5d9c3, #c4956a)` }}
                  />
                  <div>
                    <p className="text-sm font-medium text-gray-800">{item.product.name}</p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      Talla: {item.size} · Color: {item.color} · Cant: {item.qty}
                    </p>
                  </div>
                </div>
                <span className="text-sm font-medium text-gray-700 flex-shrink-0">
                  {formatPrice(item.product.price * item.qty)}
                </span>
              </div>
            ))}
          </div>

          {/* Totales */}
          <div className="border-t border-gray-100 mt-3 pt-3 space-y-2">
            <div className="flex justify-between text-sm text-gray-500">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal())}</span>
            </div>
            {discount() > 0 && (
              <div className="flex justify-between text-sm text-green-600">
                <span>Descuento (SHARA10)</span>
                <span>− {formatPrice(discount())}</span>
              </div>
            )}
            <div className="flex justify-between text-sm text-gray-500">
              <span>Envío</span>
              <span>{shipping() === 0 ? "Gratis" : formatPrice(shipping())}</span>
            </div>
            <div className="flex justify-between font-bold text-gray-900 pt-2 border-t border-gray-100">
              <span>Total</span>
              <span className="text-lg">{formatPrice(total())}</span>
            </div>
            <p className="text-xs text-gray-400 text-right">COP · IVA incluido</p>
          </div>
        </div>
      </div>
    </main>
  );
}