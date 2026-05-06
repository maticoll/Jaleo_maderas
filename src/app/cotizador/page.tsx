import { CotizadorClient } from "./CotizadorClient";
import { getProducts } from "@/lib/products.server";

/**
 * El cotizador ahora es un Server Component que hace fetch del catálogo
 * (Supabase si está configurado, fallback local si no) y se lo pasa al
 * Client Component que tiene toda la interactividad.
 *
 * `revalidate = 60` hace que Next.js cachee la respuesta por 60 segundos.
 * Subilo (300, 3600) si querés menos hits a la DB; bajalo a 0 si querés
 * siempre fresco. También se puede usar `revalidatePath('/cotizador')` desde
 * un endpoint admin cuando se edite un precio.
 */
export const revalidate = 60;

export default async function CotizadorPage() {
  const products = await getProducts();
  return <CotizadorClient products={products} />;
}
