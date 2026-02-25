"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase";

export default function RegisterPage() {
  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [confirm,  setConfirm]  = useState("");
  const [error,    setError]    = useState<string | null>(null);
  const [success,  setSuccess]  = useState(false);
  const [loading,  setLoading]  = useState(false);

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (password !== confirm) { setError("Las contraseñas no coinciden."); return; }
    if (password.length < 6)  { setError("La contraseña debe tener al menos 6 caracteres."); return; }
    setLoading(true);
    const supabase = createClient();
    const { error } = await supabase.auth.signUp({
      email, password,
      options: { emailRedirectTo: `${window.location.origin}/cuenta` },
    });
    if (error) { setError(error.message); setLoading(false); return; }
    setSuccess(true);
    setLoading(false);
  }

  if (success) {
    return (
      <>
        <style>{`
          .auth-success {
            min-height: 100vh;
            background: #FAF8F5;
            display: flex;
            align-items: center;
            justify-content: center;
            font-family: 'Georgia', serif;
            padding: 24px;
          }
          .success-card {
            max-width: 420px;
            width: 100%;
            text-align: center;
          }
          .success-ornament {
            font-size: 32px;
            color: #C4956A;
            margin-bottom: 24px;
            display: block;
            letter-spacing: 8px;
          }
          .success-title {
            font-size: 24px;
            color: #1C2B4A;
            font-weight: normal;
            margin-bottom: 12px;
            letter-spacing: 0.02em;
          }
          .success-text {
            font-size: 14px;
            color: #9CA3AF;
            line-height: 1.7;
            margin-bottom: 32px;
          }
          .success-text strong { color: #1C2B4A; }
          .success-link {
            font-size: 11px;
            letter-spacing: 0.15em;
            text-transform: uppercase;
            color: #1C2B4A;
            text-decoration: none;
            border-bottom: 1px solid #C4956A;
            padding-bottom: 2px;
            font-family: 'Courier New', monospace;
          }
        `}</style>
        <div className="auth-success">
          <div className="success-card">
            <span className="success-ornament">✦ ✦ ✦</span>
            <h1 className="success-title">Revisa tu correo</h1>
            <p className="success-text">
              Enviamos un enlace de confirmación a{" "}
              <strong>{email}</strong>.<br />
              Haz clic en el enlace para activar tu cuenta y comenzar.
            </p>
            <Link href="/login" className="success-link">Volver al inicio de sesión</Link>
          </div>
        </div>
      </>
    );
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
        .auth-perks {
          position: relative;
          z-index: 1;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .auth-perk {
          display: flex;
          align-items: flex-start;
          gap: 14px;
        }
        .auth-perk-icon {
          width: 32px;
          height: 32px;
          border: 1px solid rgba(196,149,106,0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #C4956A;
          flex-shrink: 0;
          font-size: 13px;
        }
        .auth-perk-text {
          font-size: 13px;
          color: rgba(255,255,255,0.5);
          line-height: 1.5;
        }
        .auth-perk-title {
          display: block;
          color: #E5D9C3;
          font-size: 13px;
          margin-bottom: 2px;
        }

        .auth-panel-right {
          background: #FAF8F5;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 48px;
        }
        .auth-form-wrap { width: 100%; max-width: 380px; }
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
        .auth-form-group { margin-bottom: 24px; }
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
          <div className="auth-perks">
            {[
              { icon: "✦", title: "Envío gratis", text: "En pedidos superiores a $250.000 COP" },
              { icon: "◈", title: "Devoluciones fáciles", text: "30 días para cambios sin preguntas" },
              { icon: "◇", title: "Pago seguro", text: "Procesado por Wompi con encriptación SSL" },
              { icon: "❋", title: "Colecciones exclusivas", text: "Prendas atemporales seleccionadas" },
            ].map((p) => (
              <div key={p.title} className="auth-perk">
                <div className="auth-perk-icon">{p.icon}</div>
                <div>
                  <span className="auth-perk-title">{p.title}</span>
                  <span className="auth-perk-text">{p.text}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Panel derecho */}
        <div className="auth-panel-right">
          <div className="auth-form-wrap">
            <p className="auth-eyebrow">Únete a Shara Shop</p>
            <h1 className="auth-title">Crear cuenta</h1>
            <p className="auth-subtitle">
              ¿Ya tienes cuenta?{" "}
              <Link href="/login">Inicia sesión</Link>
            </p>

            <form onSubmit={handleRegister}>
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
                  placeholder="Mínimo 6 caracteres"
                />
              </div>
              <div className="auth-form-group">
                <label className="auth-label">Confirmar contraseña</label>
                <input
                  type="password" required
                  className="auth-input"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  placeholder="Repite tu contraseña"
                />
              </div>

              {error && <div className="auth-error">{error}</div>}

              <button type="submit" className="auth-btn" disabled={loading}>
                {loading ? "Creando cuenta..." : "Crear cuenta"}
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