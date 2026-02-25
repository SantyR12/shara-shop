"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setError("Correo o contraseña incorrectos.");
      setLoading(false);
      return;
    }
    window.location.href = "/cuenta";
  }

  return (
    <>
      <style>{`
        .auth-page {
          min-height: 100vh;
          display: grid;
          grid-template-columns: 1fr 1fr;
          font-family: 'Georgia', serif;
        }

        /* Panel izquierdo — decorativo */
        .auth-panel-left {
          background: #1C2B4A;
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 48px;
        }
        .auth-panel-left::before {
          content: '';
          position: absolute;
          inset: 0;
          background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
          pointer-events: none;
        }
        .auth-panel-left::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 50%;
          background: linear-gradient(to top, rgba(196,149,106,0.12), transparent);
          pointer-events: none;
        }
        .auth-logo {
          font-size: 22px;
          color: #E5D9C3;
          letter-spacing: 0.1em;
          text-decoration: none;
          position: relative;
          z-index: 1;
        }
        .auth-logo em { color: #C4956A; font-style: italic; }
        .auth-panel-quote {
          position: relative;
          z-index: 1;
        }
        .auth-quote-mark {
          font-size: 64px;
          color: #C4956A;
          opacity: 0.4;
          line-height: 1;
          margin-bottom: -16px;
          display: block;
        }
        .auth-quote-text {
          font-size: 18px;
          color: #E5D9C3;
          line-height: 1.6;
          letter-spacing: 0.02em;
          font-style: italic;
          margin-bottom: 16px;
        }
        .auth-quote-author {
          font-size: 10px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.3);
          font-family: 'Courier New', monospace;
        }

        /* Panel derecho — formulario */
        .auth-panel-right {
          background: #FAF8F5;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 48px;
        }
        .auth-form-wrap {
          width: 100%;
          max-width: 380px;
        }
        .auth-eyebrow {
          font-size: 10px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #C4956A;
          margin-bottom: 10px;
          font-family: 'Courier New', monospace;
        }
        .auth-title {
          font-size: 28px;
          color: #1C2B4A;
          font-weight: normal;
          letter-spacing: 0.02em;
          margin-bottom: 6px;
        }
        .auth-subtitle {
          font-size: 13px;
          color: #9CA3AF;
          margin-bottom: 36px;
          line-height: 1.5;
        }
        .auth-subtitle a {
          color: #1C2B4A;
          border-bottom: 1px solid #C4956A;
          text-decoration: none;
          padding-bottom: 1px;
          transition: opacity 0.2s;
        }
        .auth-subtitle a:hover { opacity: 0.6; }

        .auth-form-group {
          margin-bottom: 24px;
        }
        .auth-label {
          display: block;
          font-size: 10px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #9CA3AF;
          font-family: 'Courier New', monospace;
          margin-bottom: 8px;
        }
        .auth-input {
          width: 100%;
          border: none;
          border-bottom: 1px solid #DDD8D0;
          padding: 10px 0;
          font-size: 15px;
          color: #1C2B4A;
          background: transparent;
          outline: none;
          transition: border-color 0.2s;
          font-family: 'Georgia', serif;
        }
        .auth-input:focus { border-bottom-color: #C4956A; }

        .auth-error {
          font-size: 12px;
          color: #b45309;
          background: #fef3c7;
          border-left: 3px solid #C4956A;
          padding: 10px 14px;
          margin-bottom: 20px;
          font-family: 'Courier New', monospace;
          letter-spacing: 0.03em;
        }

        .auth-btn {
          width: 100%;
          background: #1C2B4A;
          color: #E5D9C3;
          border: none;
          padding: 15px;
          font-size: 11px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          cursor: pointer;
          transition: background 0.2s;
          font-family: 'Georgia', serif;
          margin-top: 8px;
        }
        .auth-btn:hover { background: #2d3f63; }
        .auth-btn:disabled { opacity: 0.5; cursor: not-allowed; }

        .auth-divider {
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 28px 0;
        }
        .auth-divider-line { flex: 1; height: 1px; background: #EDE8E0; }
        .auth-divider-text { font-size: 10px; color: #C4B8A8; letter-spacing: 0.1em; font-family: 'Courier New', monospace; }

        @media (max-width: 768px) {
          .auth-page { grid-template-columns: 1fr; }
          .auth-panel-left { display: none; }
          .auth-panel-right { padding: 32px 24px; }
        }
      `}</style>

      <div className="auth-page">
        {/* Panel izquierdo */}
        <div className="auth-panel-left">
          <Link href="/" className="auth-logo">Shara <em>Shop</em></Link>
          <div className="auth-panel-quote">
            <span className="auth-quote-mark">&ldquo;</span>
            <p className="auth-quote-text">
              El estilo es una forma de decir quién eres sin tener que hablar.
            </p>
            <span className="auth-quote-author">— Rachel Zoe</span>
          </div>
        </div>

        {/* Panel derecho */}
        <div className="auth-panel-right">
          <div className="auth-form-wrap">
            <p className="auth-eyebrow">Bienvenido de vuelta</p>
            <h1 className="auth-title">Iniciar sesión</h1>
            <p className="auth-subtitle">
              ¿No tienes cuenta?{" "}
              <Link href="/register">Regístrate aquí</Link>
            </p>

            <form onSubmit={handleLogin}>
              <div className="auth-form-group">
                <label className="auth-label">Correo electrónico</label>
                <input
                  type="email" required
                  className="auth-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tu@correo.com"
                />
              </div>
              <div className="auth-form-group">
                <label className="auth-label">Contraseña</label>
                <input
                  type="password" required
                  className="auth-input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                />
              </div>

              {error && <div className="auth-error">{error}</div>}

              <button type="submit" className="auth-btn" disabled={loading}>
                {loading ? "Ingresando..." : "Iniciar sesión"}
              </button>
            </form>

            <div className="auth-divider">
              <div className="auth-divider-line" />
              <span className="auth-divider-text">Shara Shop · Col</span>
              <div className="auth-divider-line" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}