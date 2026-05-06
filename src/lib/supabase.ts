import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Cliente público de Supabase (anon key).
 *
 * Devuelve `null` si las variables de entorno NO están seteadas. Eso permite
 * trabajar localmente sin DB y caer al fallback de productos hardcodeados
 * (ver products.server.ts).
 *
 * Las dos variables son `NEXT_PUBLIC_*` para que Next.js las exponga al
 * cliente. La anon key es segura para exponer porque la lectura está
 * protegida por RLS — sólo se permite SELECT, no INSERT/UPDATE/DELETE.
 */
export function createSupabaseAnonClient(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key, {
    auth: { persistSession: false },
  });
}
