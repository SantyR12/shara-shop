import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

export async function POST(req: NextRequest) {
  try {
    const { nombre, apellido, email, telefono, items, total } = await req.json();

    const publicKey = process.env.WOMPI_PUBLIC_KEY;
    const privateKey = process.env.WOMPI_PRIVATE_KEY;
    const currency = "COP";
    const amountInCents = Math.round(total * 100);

    // Referencia única para este pedido
    const reference = `SHARA-${Date.now()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;

    // Firma de integridad (SHA256)
    // Formato: reference + amount_in_cents + currency + integrity_secret
    const integritySecret = process.env.WOMPI_INTEGRITY_SECRET!;
    const signatureString = `${reference}${amountInCents}${currency}${integritySecret}`;
    const signature = crypto
      .createHash("sha256")
      .update(signatureString, "utf-8")
      .digest("hex");
    console.log("Signature string:", signatureString)
    console.log("Signature:", signature)
    console.log("Amount in cents:", amountInCents)

    const redirectUrl = `${process.env.NEXT_PUBLIC_SITE_URL}/checkout/confirmacion?ref=${reference}`;

    // URL del widget de Wompi (modo sandbox o producción)
    const wompiBase =
      process.env.WOMPI_ENV === "production"
        ? "https://checkout.wompi.co/p/"
        : "https://checkout.wompi.co/p/"; // Wompi usa la misma URL, cambia según la clave pública

    const params = new URLSearchParams({
      "public-key": publicKey!,
      currency,
      "amount-in-cents": String(amountInCents),
      reference,
      "signature:integrity": signature,
      "redirect-url": redirectUrl,
      "customer-data:email": email,
      "customer-data:full-name": `${nombre} ${apellido}`,
      "customer-data:phone-number": telefono,
    });

    const checkoutUrl = `${wompiBase}?${params.toString()}`;
    return NextResponse.json({ url: checkoutUrl, reference });

    
    // Opcional: guardar el pedido en Supabase antes de redirigir
    // const supabase = await createServerSupabaseClient();
    // await supabase.from("orders").insert({ reference, email, total, items, estado: "pendiente" });

  } catch (err: any) {
    console.error("Wompi error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
  
}

