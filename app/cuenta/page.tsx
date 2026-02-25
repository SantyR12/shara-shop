import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import CuentaClient from "./CuentaClient";

export default async function CuentaPage() {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  // Intentar obtener perfil de la tabla profiles (si existe)
  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  // Intentar obtener pedidos (si existe la tabla)
  const { data: pedidos } = await supabase
    .from("orders")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(10);

  return (
    <CuentaClient
      user={{
        id: user.id,
        email: user.email ?? "",
        nombre: profile?.nombre ?? user.user_metadata?.nombre ?? "",
        apellido: profile?.apellido ?? user.user_metadata?.apellido ?? "",
      }}
      direccion={{
        calle: profile?.direccion_calle ?? "",
        ciudad: profile?.direccion_ciudad ?? "",
        departamento: profile?.direccion_departamento ?? "",
        codigo_postal: profile?.direccion_codigo_postal ?? "",
      }}
      pedidos={pedidos ?? []}
    />
  );
}