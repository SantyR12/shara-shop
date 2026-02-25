"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase";

type Props = {
  user: { id: string; email: string; nombre: string; apellido: string };
  direccion: {
    calle: string;
    ciudad: string;
    departamento: string;
    codigo_postal: string;
  };
  pedidos: Array<{
    id: string;
    created_at: string;
    total: number;
    estado: string;
    items?: number;
  }>;
};

export type { Props };

type Tab = "perfil" | "pedidos" | "direccion";

export default function CuentaClient({ user, direccion, pedidos }: Props) {
  const [tab, setTab]       = useState<Tab>("perfil");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved]   = useState(false);

  const [nombre,      setNombre]      = useState(user.nombre);
  const [apellido,    setApellido]    = useState(user.apellido);
  const [calle,       setCalle]       = useState(direccion.calle);
  const [ciudad,      setCiudad]      = useState(direccion.ciudad);
  const [departamento,setDepartamento]= useState(direccion.departamento);
  const [codigoPostal,setCodigoPostal]= useState(direccion.codigo_postal);

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    window.location.href = "/login";
  }

  async function handleSavePerfil(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const supabase = createClient();
    await supabase.from("profiles").upsert({
      id: user.id, nombre, apellido,
      updated_at: new Date().toISOString(),
    });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  async function handleSaveDireccion(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const supabase = createClient();
    await supabase.from("profiles").upsert({
      id: user.id,
      direccion_calle: calle,
      direccion_ciudad: ciudad,
      direccion_departamento: departamento,
      direccion_codigo_postal: codigoPostal,
      updated_at: new Date().toISOString(),
    });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  const estadoBadge: Record<string, { label: string; color: string }> = {
    pendiente: { label: "Pendiente", color: "#C4956A" },
    enviado:   { label: "Enviado",   color: "#1C2B4A" },
    entregado: { label: "Entregado", color: "#4B5240" },
    cancelado: { label: "Cancelado", color: "#9CA3AF" },
  };

  const initials =
    (nombre || user.email)[0].toUpperCase() +
    (apellido ? apellido[0].toUpperCase() : "");

  return (
    <>
      <style>{`
        .cuenta-page { min-height:100vh; background:#FAF8F5; font-family:'Georgia',serif; }

        .cuenta-hero { background:#1C2B4A; padding:48px 24px 0; position:relative; overflow:hidden; }
        .cuenta-hero::before {
          content:''; position:absolute; inset:0;
          background:url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
          pointer-events: none;
          }
        .cuenta-hero-inner { max-width:860px; margin:0 auto; display:flex; align-items:flex-end; justify-content:space-between; gap:24px; }
        .cuenta-avatar { width:72px; height:72px; border-radius:50%; background:linear-gradient(135deg,#C4956A,#E5D9C3); display:flex; align-items:center; justify-content:center; font-size:24px; font-weight:600; color:#1C2B4A; letter-spacing:1px; flex-shrink:0; border:3px solid rgba(255,255,255,0.15); }
        .cuenta-hero-info { flex:1; padding-bottom:24px; }
        .cuenta-hero-name { font-size:22px; color:#FAF8F5; letter-spacing:0.03em; margin-bottom:4px; font-weight:normal; }
        .cuenta-hero-email { font-size:12px; color:rgba(255,255,255,0.45); font-family:'Courier New',monospace; letter-spacing:0.05em; }
        .cuenta-logout-btn { padding-bottom:24px; }
        .logout-link { display:flex; align-items:center; gap:6px; font-size:11px; letter-spacing:0.12em; text-transform:uppercase; color:rgba(255,255,255,0.4); background:none; border:1px solid rgba(255,255,255,0.12); padding:8px 14px; border-radius:2px; cursor:pointer; transition:all 0.2s; font-family:'Georgia',serif; }
        .logout-link:hover { color:rgba(255,255,255,0.8); border-color:rgba(255,255,255,0.3); }

        .cuenta-tabs { background:#1C2B4A; border-bottom:1px solid rgba(255,255,255,0.08); }
        .cuenta-tabs-inner { max-width:860px; margin:0 auto; display:flex; padding:0 24px; }
        .tab-btn { padding:14px 20px; font-size:11px; letter-spacing:0.12em; text-transform:uppercase; color:rgba(255,255,255,0.35); border:none; background:none; cursor:pointer; border-bottom:2px solid transparent; margin-bottom:-1px; transition:all 0.2s; font-family:'Georgia',serif; }
        .tab-btn:hover { color:rgba(255,255,255,0.7); }
        .tab-btn.active { color:#E5D9C3; border-bottom-color:#C4956A; }

        .cuenta-content { max-width:860px; margin:0 auto; padding:40px 24px; }

        .cuenta-card { background:#fff; border:1px solid #EDE8E0; padding:36px; }
        .card-eyebrow { font-size:10px; letter-spacing:0.2em; text-transform:uppercase; color:#C4956A; margin-bottom:8px; font-family:'Courier New',monospace; }
        .card-title { font-size:20px; color:#1C2B4A; font-weight:normal; margin-bottom:28px; letter-spacing:0.02em; padding-bottom:20px; border-bottom:1px solid #EDE8E0; }

        .form-grid-2 { display:grid; grid-template-columns:1fr 1fr; gap:20px; }
        .form-group { display:flex; flex-direction:column; gap:8px; margin-bottom:20px; }
        .form-label { font-size:10px; letter-spacing:0.15em; text-transform:uppercase; color:#9CA3AF; font-family:'Courier New',monospace; }
        .form-input { border:none; border-bottom:1px solid #DDD8D0; padding:10px 0; font-size:14px; color:#1C2B4A; background:transparent; outline:none; transition:border-color 0.2s; font-family:'Georgia',serif; width:100%; }
        .form-input:focus { border-bottom-color:#C4956A; }
        .form-input:disabled { color:#C4B8A8; cursor:not-allowed; }
        .form-hint { font-size:10px; color:#C4B8A8; letter-spacing:0.05em; font-family:'Courier New',monospace; }
        .form-actions { display:flex; align-items:center; gap:16px; margin-top:8px; padding-top:24px; border-top:1px solid #EDE8E0; }
        .btn-save { background:#1C2B4A; color:#E5D9C3; border:none; padding:12px 28px; font-size:11px; letter-spacing:0.15em; text-transform:uppercase; cursor:pointer; transition:background 0.2s; font-family:'Georgia',serif; }
        .btn-save:hover { background:#2d3f63; }
        .btn-save:disabled { opacity:0.5; cursor:not-allowed; }
        .saved-msg { font-size:11px; color:#4B5240; letter-spacing:0.1em; text-transform:uppercase; font-family:'Courier New',monospace; }

        .pedidos-empty { text-align:center; padding:60px 20px; }
        .pedidos-empty-icon { font-size:36px; margin-bottom:16px; opacity:0.4; }
        .pedidos-empty-text { font-size:14px; color:#9CA3AF; margin-bottom:20px; }
        .btn-catalogo { font-size:11px; letter-spacing:0.15em; text-transform:uppercase; color:#1C2B4A; text-decoration:none; border-bottom:1px solid #1C2B4A; padding-bottom:2px; transition:opacity 0.2s; font-family:'Courier New',monospace; }
        .btn-catalogo:hover { opacity:0.6; }
        .pedido-row { display:flex; justify-content:space-between; align-items:center; padding:20px 0; border-bottom:1px solid #EDE8E0; gap:16px; }
        .pedido-ref { font-size:11px; letter-spacing:0.1em; color:#1C2B4A; font-family:'Courier New',monospace; margin-bottom:4px; }
        .pedido-date { font-size:12px; color:#9CA3AF; }
        .pedido-right { display:flex; align-items:center; gap:16px; }
        .estado-badge { font-size:10px; letter-spacing:0.1em; text-transform:uppercase; padding:4px 10px; border:1px solid currentColor; font-family:'Courier New',monospace; }
        .pedido-total { font-size:15px; color:#1C2B4A; font-weight:normal; min-width:90px; text-align:right; }

        @media (max-width:640px) {
          .cuenta-hero-inner { flex-wrap:wrap; }
          .form-grid-2 { grid-template-columns:1fr; }
          .cuenta-card { padding:24px; }
          .pedido-right { flex-direction:column; align-items:flex-end; gap:8px; }
        }
      `}</style>

      <div className="cuenta-page">

        {/* ── Hero ── */}
        <div className="cuenta-hero">
          <div className="cuenta-hero-inner">
            <div style={{ display:"flex", alignItems:"flex-end", gap:"20px" }}>
              <div className="cuenta-avatar">{initials}</div>
              <div className="cuenta-hero-info">
                <h1 className="cuenta-hero-name">
                  {nombre && apellido ? `${nombre} ${apellido}` : "Mi Cuenta"}
                </h1>
                <p className="cuenta-hero-email">{user.email}</p>
              </div>
            </div>
            <div className="cuenta-logout-btn">
              <form method="POST" action="/api/logout" >
                <button type="submit" className="logout-link">
                  <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"
                      d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  Salir
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* ── Tabs ── */}
        <div className="cuenta-tabs">
          <div className="cuenta-tabs-inner">
            {(["perfil", "pedidos", "direccion"] as Tab[]).map((t) => (
              <button
                key={t}
                className={`tab-btn ${tab === t ? "active" : ""}`}
                onClick={() => setTab(t)}
              >
                {t === "perfil" ? "Mis datos" : t === "pedidos" ? "Pedidos" : "Dirección"}
              </button>
            ))}
          </div>
        </div>

        {/* ── Content ── */}
        <div className="cuenta-content">

          {/* PERFIL */}
          {tab === "perfil" && (
            <div className="cuenta-card">
              <p className="card-eyebrow">Información Personal</p>
              <h2 className="card-title">Datos de la cuenta</h2>
              <form onSubmit={handleSavePerfil}>
                <div className="form-grid-2">
                  <div className="form-group">
                    <label className="form-label">Nombre</label>
                    <input className="form-input" value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Tu nombre" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Apellido</label>
                    <input className="form-input" value={apellido} onChange={(e) => setApellido(e.target.value)} placeholder="Tu apellido" />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Correo electrónico</label>
                  <input className="form-input" value={user.email} disabled />
                  <span className="form-hint">El correo no puede modificarse</span>
                </div>
                <div className="form-actions">
                  <button type="submit" className="btn-save" disabled={saving}>
                    {saving ? "Guardando..." : "Guardar cambios"}
                  </button>
                  {saved && <span className="saved-msg">✓ Guardado</span>}
                </div>
              </form>
            </div>
          )}

          {/* PEDIDOS */}
          {tab === "pedidos" && (
            <div className="cuenta-card">
              <p className="card-eyebrow">Historial</p>
              <h2 className="card-title">Mis pedidos</h2>
              {pedidos.length === 0 ? (
                <div className="pedidos-empty">
                  <div className="pedidos-empty-icon">✦</div>
                  <p className="pedidos-empty-text">Aún no tienes pedidos registrados.</p>
                  <a href="/catalogo" className="btn-catalogo">Explorar colección</a>
                </div>
              ) : (
                <div>
                  {pedidos.map((pedido) => {
                    const badge = estadoBadge[pedido.estado] ?? { label: pedido.estado, color: "#9CA3AF" };
                    return (
                      <div key={pedido.id} className="pedido-row">
                        <div>
                          <p className="pedido-ref">#{pedido.id.slice(0, 8).toUpperCase()}</p>
                          <p className="pedido-date">
                            {new Date(pedido.created_at).toLocaleDateString("es-CO", {
                              year: "numeric", month: "long", day: "numeric",
                            })}
                            {pedido.items ? ` · ${pedido.items} artículo${pedido.items !== 1 ? "s" : ""}` : ""}
                          </p>
                        </div>
                        <div className="pedido-right">
                          <span className="estado-badge" style={{ color: badge.color }}>{badge.label}</span>
                          <span className="pedido-total">${pedido.total?.toLocaleString("es-CO")}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* DIRECCIÓN */}
          {tab === "direccion" && (
            <div className="cuenta-card">
              <p className="card-eyebrow">Envíos</p>
              <h2 className="card-title">Dirección de entrega</h2>
              <form onSubmit={handleSaveDireccion}>
                <div className="form-group">
                  <label className="form-label">Calle / Dirección</label>
                  <input className="form-input" value={calle} onChange={(e) => setCalle(e.target.value)} placeholder="Calle 45 # 12-34, Apto 201" />
                </div>
                <div className="form-grid-2">
                  <div className="form-group">
                    <label className="form-label">Ciudad</label>
                    <input className="form-input" value={ciudad} onChange={(e) => setCiudad(e.target.value)} placeholder="Bogotá" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Departamento</label>
                    <input className="form-input" value={departamento} onChange={(e) => setDepartamento(e.target.value)} placeholder="Cundinamarca" />
                  </div>
                </div>
                <div className="form-group" style={{ maxWidth:"200px" }}>
                  <label className="form-label">Código postal</label>
                  <input className="form-input" value={codigoPostal} onChange={(e) => setCodigoPostal(e.target.value)} placeholder="110111" />
                </div>
                <div className="form-actions">
                  <button type="submit" className="btn-save" disabled={saving}>
                    {saving ? "Guardando..." : "Guardar dirección"}
                  </button>
                  {saved && <span className="saved-msg">✓ Guardado</span>}
                </div>
              </form>
            </div>
          )}

        </div>
      </div>
    </>
  );
}