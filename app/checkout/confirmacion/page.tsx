"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useCartStore } from "@/lib/cartStore";
import Link from "next/link";

export default function ConfirmacionPage() {
  const params     = useSearchParams();
  const removeItem = useCartStore((s) => s.removeItem);
  const items      = useCartStore((s) => s.items);

  const ref    = params.get("ref") ?? "";
  const status = params.get("status") ?? "";

  // Vaciar carrito si el pago fue aprobado
  useEffect(() => {
    if (status === "APPROVED") {
      // Copiamos los keys antes de iterar para evitar mutación durante el loop
      const keys = items.map((i) => i.key);
      keys.forEach((key) => removeItem(key));
    }
  }, [status]);

  const isApproved = status === "APPROVED" || (!status && ref);

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#f8f6f3] px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
        {isApproved ? (
          <>
            <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-5">
              <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="text-xl font-bold text-gray-900 mb-2">¡Pago exitoso!</h1>
            <p className="text-gray-500 text-sm mb-1">Tu pedido ha sido confirmado.</p>
            {ref && (
              <p className="text-xs text-gray-400 mb-6">
                Referencia:{" "}
                <span className="font-mono font-medium text-gray-600">{ref}</span>
              </p>
            )}
            <p className="text-sm text-gray-500 mb-6">
              Recibirás un correo de confirmación pronto. Revisa el estado en{" "}
              <Link href="/cuenta" className="text-gray-900 underline underline-offset-4">
                Mi cuenta
              </Link>
              .
            </p>
          </>
        ) : (
          <>
            <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-5">
              <svg className="w-8 h-8 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <h1 className="text-xl font-bold text-gray-900 mb-2">Pago no completado</h1>
            <p className="text-gray-500 text-sm mb-6">
              {status === "DECLINED"
                ? "Tu pago fue rechazado. Verifica los datos de tu tarjeta."
                : "Ocurrió un problema con tu pago. Puedes intentarlo de nuevo."}
            </p>
          </>
        )}

        <div className="flex gap-3 justify-center">
          <Link
            href="/"
            className="text-sm text-gray-500 border border-gray-200 rounded-xl px-4 py-2 hover:border-gray-400 transition"
          >
            Inicio
          </Link>
          <Link
            href="/catalogo"
            className="text-sm font-medium bg-gray-900 text-white rounded-xl px-4 py-2 hover:bg-gray-700 transition"
          >
            Seguir comprando
          </Link>
        </div>
      </div>
    </main>
  );
}