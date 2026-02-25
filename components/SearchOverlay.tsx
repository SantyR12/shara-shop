"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { products, formatPrice, type Product } from "@/lib/products";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

const QUICK_TAGS = ["Abrigos", "Blazers", "Vestidos", "Sweaters", "Mujer", "Hombre"];

export default function SearchOverlay({ isOpen, onClose }: Props) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 80);
      document.body.style.overflow = "hidden";
    } else {
      setQuery("");
      setResults([]);
      document.body.style.overflow = "";
    }
  }, [isOpen]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const handleSearch = useCallback((value: string) => {
    setQuery(value);
    if (value.trim().length < 2) {
      setResults([]);
      return;
    }
    const q = value.toLowerCase();
    const filtered = products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.type.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
    setResults(filtered.slice(0, 6));
  }, []);

  function handleSelect(slug: string) {
    onClose();
    router.push(`/producto/${slug}`);
  }

  function goToResults() {
    if (query.trim()) {
      onClose();
      router.push(`/catalogo?q=${encodeURIComponent(query.trim())}`);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    goToResults();
  }

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
        style={{ animation: "fadeIn 0.2s ease" }}
        onClick={onClose}
      />

      {/* Panel */}
      <div
        className="fixed top-0 left-0 right-0 z-50 bg-white shadow-xl"
        style={{ animation: "slideDown 0.25s cubic-bezier(0.16,1,0.3,1)" }}
      >
        <div className="max-w-3xl mx-auto px-6 py-5">

          {/* Input row */}
          <form onSubmit={handleSubmit} className="flex items-center gap-4">
            <svg className="w-5 h-5 text-gray-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <circle cx="11" cy="11" r="8" strokeWidth="1.5" />
              <path d="m21 21-4.35-4.35" strokeWidth="1.5" />
            </svg>

            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Buscar prendas, colecciones..."
              className="flex-1 text-xl font-light text-gray-900 placeholder-gray-300 bg-transparent border-none outline-none"
              style={{ fontFamily: "'Georgia', serif" }}
            />

            {query && (
              <button
                type="button"
                onClick={() => handleSearch("")}
                className="text-gray-300 hover:text-gray-500 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              className="text-gray-400 hover:text-gray-700 transition-colors p-1 ml-1"
              aria-label="Cerrar"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </form>

          <div className="h-px bg-gray-100 mt-4" />

          {/* Resultados */}
          {results.length > 0 && (
            <ul className="mt-2 pb-2">
              {results.map((product) => (
                <li key={product.slug}>
                  <button
                    onClick={() => handleSelect(product.slug)}
                    className="w-full flex items-center gap-4 px-2 py-3 rounded-xl hover:bg-gray-50 transition-colors text-left"
                  >
                    {/* Color dot en lugar de imagen */}
                    <div
                      className="w-10 h-10 rounded-lg flex-shrink-0 border border-gray-100"
                      style={{ background: `linear-gradient(135deg, #e5d9c3 0%, #c4956a 100%)` }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{product.name}</p>
                      <p className="text-xs text-gray-400 mt-0.5 capitalize">
                        {product.type} · {product.category}
                        {product.badge === "sale" && (
                          <span className="ml-2 text-red-400">En oferta</span>
                        )}
                        {product.isNew && (
                          <span className="ml-2 text-emerald-500">Nuevo</span>
                        )}
                      </p>
                    </div>
                    <span className="text-sm font-medium text-gray-700 flex-shrink-0">
                      {formatPrice(product.price)}
                    </span>
                  </button>
                </li>
              ))}

              <li>
                <button
                  onClick={goToResults}
                  className="w-full text-center text-xs text-gray-400 hover:text-gray-700 py-3 transition-colors"
                >
                  Ver todos los resultados para &ldquo;{query}&rdquo; →
                </button>
              </li>
            </ul>
          )}

          {/* Sin resultados */}
          {query.length >= 2 && results.length === 0 && (
            <p className="text-sm text-gray-400 mt-5 pb-3 text-center">
              Sin resultados para &ldquo;{query}&rdquo;
            </p>
          )}

          {/* Estado vacío — chips rápidos */}
          {query.length === 0 && (
            <div className="flex gap-2 mt-4 pb-1 flex-wrap">
              {QUICK_TAGS.map((tag) => (
                <button
                  key={tag}
                  onClick={() => handleSearch(tag)}
                  className="text-xs text-gray-500 border border-gray-200 rounded-full px-3 py-1.5 hover:border-gray-800 hover:text-gray-800 transition-colors"
                >
                  {tag}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <style jsx global>{`
        @keyframes fadeIn {
          from { opacity: 0 }
          to   { opacity: 1 }
        }
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-10px) }
          to   { opacity: 1; transform: translateY(0) }
        }
      `}</style>
    </>
  );
}