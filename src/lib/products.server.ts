import "server-only";
import type { Product, Category, Unit } from "./types";
import { createSupabaseAnonClient } from "./supabase";
import { PRODUCTS as FALLBACK } from "@/data/products";

/** Forma esperada de cada fila en la tabla `products` de Supabase. */
interface ProductRow {
  id: string;
  category: string;
  name: string;
  espesor: string | null;
  ancho: string | null;
  largo: string | null;
  unit: string;
  price_construccion_consolidado: number | string | null;
  price_construccion_deposito: number | string | null;
  price_barraca_consolidado: number | string | null;
  price_barraca_deposito: number | string | null;
  notes: string | null;
  sort_order: number;
}

/**
 * Trae el catálogo de productos.
 *
 * Orden de preferencia:
 *   1. Si hay env vars de Supabase y la query funciona → datos de la DB.
 *   2. Si no, fallback a `src/data/products.ts` (lo hardcodeado).
 *
 * Esto permite trabajar local sin DB, y también funciona como red de
 * seguridad si Supabase está caído.
 */
export async function getProducts(): Promise<Product[]> {
  const supabase = createSupabaseAnonClient();
  if (!supabase) {
    return FALLBACK;
  }

  const { data, error } = await supabase
    .from("products")
    .select(
      "id, category, name, espesor, ancho, largo, unit, " +
        "price_construccion_consolidado, price_construccion_deposito, " +
        "price_barraca_consolidado, price_barraca_deposito, notes, sort_order"
    )
    .order("sort_order", { ascending: true })
    .returns<ProductRow[]>();

  if (error) {
    console.error("[Supabase] error leyendo products, usando fallback:", error.message);
    return FALLBACK;
  }
  if (!data || data.length === 0) {
    console.warn("[Supabase] tabla products vacía, usando fallback.");
    return FALLBACK;
  }

  return data.map((row): Product => ({
    id: row.id,
    category: row.category as Category,
    name: row.name,
    espesor: row.espesor ?? undefined,
    ancho: row.ancho ?? undefined,
    largo: row.largo ?? undefined,
    unit: row.unit as Unit,
    notes: row.notes ?? undefined,
    prices: {
      construccion: {
        consolidado: Number(row.price_construccion_consolidado),
        deposito: Number(row.price_construccion_deposito),
      },
      barraca: {
        consolidado: Number(row.price_barraca_consolidado),
        deposito: Number(row.price_barraca_deposito),
      },
    },
  }));
}
