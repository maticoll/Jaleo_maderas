import type { Product } from "@/lib/types";

/**
 * Catálogo de productos de Jaleo Maderas — al 28 de abril de 2026.
 * Precios en USD, IVA NO incluido.
 *
 * Convención de tiers (validar con cliente):
 *   - "consolidado" = precio por mayor / consolidado (camión completo).
 *   - "deposito"    = precio levantando de depósito (más caro).
 *
 * Nota sobre el orden de columnas en los PDFs:
 *   - En la lista de Kurupay las columnas vienen explícitamente etiquetadas:
 *     col 1 = "PRECIO CONSOLIDADO", col 2 = "PRECIO A LEVANTAR DEPOSITO".
 *   - En el resto de las categorías las dos columnas no están etiquetadas, pero
 *     numéricamente la columna 1 es siempre MÁS CARA que la columna 2.
 *     Por consistencia con el orden por mayor (más barato) / depósito (más caro),
 *     mapeamos: col 1 → deposito, col 2 → consolidado en todas las categorías
 *     EXCEPTO Kurupay, donde respetamos la etiqueta explícita.
 *
 * Si esto está al revés según el cliente, basta con intercambiar las claves
 * `consolidado` y `deposito` de cada categoría.
 */

export const PRODUCTS: Product[] = [
  // ───────────────────── BILAMINADOS ─────────────────────
  // Construcción: col1 / col2  →  Barraca: col1 / col2
  // BIL 0.042 × 0.088 × 1m :  C 2.5/2.2  ·  B 2.2/1.8
  // BIL 0.042 × 0.131 × 1m :  C 3.73/3.25 ·  B 3.26/2.65
  // BIL 0.035 × 0.047 × 1m :  C 1.42/1.01 ·  B 1.10/0.83
  // BIL 0.035 × 0.07  × 1m :  C 1.72/1.49 ·  B 1.50/1.22
  // BIL 0.048 × 0.07  × 1m :  C 2.34/2.04 ·  B 2.02/1.05
  {
    id: "bil-042-088",
    category: "bilaminados",
    name: "Bilaminado Primera",
    espesor: "0.042 m",
    ancho: "0.088 m",
    largo: "1 m",
    unit: "m",
    prices: {
      construccion: { deposito: 2.5, consolidado: 2.2 },
      barraca: { deposito: 2.2, consolidado: 1.8 },
    },
  },
  {
    id: "bil-042-131",
    category: "bilaminados",
    name: "Bilaminado Primera",
    espesor: "0.042 m",
    ancho: "0.131 m",
    largo: "1 m",
    unit: "m",
    prices: {
      construccion: { deposito: 3.73, consolidado: 3.25 },
      barraca: { deposito: 3.26, consolidado: 2.65 },
    },
  },
  {
    id: "bil-035-047",
    category: "bilaminados",
    name: "Bilaminado Primera",
    espesor: "0.035 m",
    ancho: "0.047 m",
    largo: "1 m",
    unit: "m",
    prices: {
      construccion: { deposito: 1.42, consolidado: 1.01 },
      barraca: { deposito: 1.10, consolidado: 0.83 },
    },
  },
  {
    id: "bil-035-070",
    category: "bilaminados",
    name: "Bilaminado Primera",
    espesor: "0.035 m",
    ancho: "0.07 m",
    largo: "1 m",
    unit: "m",
    prices: {
      construccion: { deposito: 1.72, consolidado: 1.49 },
      barraca: { deposito: 1.50, consolidado: 1.22 },
    },
  },
  {
    id: "bil-048-070",
    category: "bilaminados",
    name: "Bilaminado Primera",
    espesor: "0.048 m",
    ancho: "0.07 m",
    largo: "1 m",
    unit: "m",
    prices: {
      construccion: { deposito: 2.34, consolidado: 2.04 },
      barraca: { deposito: 2.02, consolidado: 1.05 },
    },
  },

  // ───────────────────── VIGAS FINGUER ─────────────────────
  // Construcción 1278/1168, Barraca 1168/1060 — precio por m³
  {
    id: "viga-laminada-finguer",
    category: "vigas_finguer",
    name: "Viga Laminada Finguer",
    espesor: '2" a 6"',
    ancho: '2" a 12"',
    largo: "12 m",
    unit: "m3",
    prices: {
      construccion: { deposito: 1278, consolidado: 1168 },
      barraca: { deposito: 1168, consolidado: 1060 },
    },
    notes: "Se puede hacer a medida — consultar.",
  },

  // ───────────────────── TABLEROS FINGUER ─────────────────────
  {
    id: "tab-019-122-3",
    category: "tableros_finguer",
    name: "Tablero A/A",
    espesor: "0.019 m",
    ancho: "1.22 m",
    largo: "3 m",
    unit: "m2",
    prices: {
      construccion: { deposito: 66.8, consolidado: 55.8 },
      barraca: { deposito: 55.8, consolidado: 44.8 },
    },
  },
  {
    id: "tab-019-030-3",
    category: "tableros_finguer",
    name: "Tablero A/A",
    espesor: "0.019 m",
    ancho: "0.3 m",
    largo: "3 m",
    unit: "m2",
    prices: {
      construccion: { deposito: 24, consolidado: 22 },
      barraca: { deposito: 22, consolidado: 20 },
    },
  },
  {
    id: "tab-030-030-6",
    category: "tableros_finguer",
    name: "Tablero A/A",
    espesor: "0.03 m",
    ancho: "0.3 m",
    largo: "6 m",
    unit: "m2",
    prices: {
      construccion: { deposito: 38, consolidado: 34.7 },
      barraca: { deposito: 34.8, consolidado: 31.5 },
    },
  },
  {
    id: "tab-030-060-6",
    category: "tableros_finguer",
    name: "Tablero A/A",
    espesor: "0.03 m",
    ancho: "0.6 m",
    largo: "6 m",
    unit: "m2",
    prices: {
      construccion: { deposito: 38, consolidado: 34.7 },
      barraca: { deposito: 34.8, consolidado: 31.5 },
    },
  },
  {
    id: "tab-030-122-3",
    category: "tableros_finguer",
    name: "Tablero A/A",
    espesor: "0.03 m",
    ancho: "1.22 m",
    largo: "3 m",
    unit: "m2",
    prices: {
      construccion: { deposito: 38, consolidado: 34.7 },
      barraca: { deposito: 34.8, consolidado: 31.5 },
    },
  },
  {
    id: "tab-040-030-6",
    category: "tableros_finguer",
    name: "Tablero A/A",
    espesor: "0.04 m",
    ancho: "0.3 m",
    largo: "6 m",
    unit: "m2",
    prices: {
      construccion: { deposito: 50.7, consolidado: 46.3 },
      barraca: { deposito: 46.34, consolidado: 42 },
    },
  },
  {
    id: "tab-040-060-6",
    category: "tableros_finguer",
    name: "Tablero A/A",
    espesor: "0.04 m",
    ancho: "0.6 m",
    largo: "6 m",
    unit: "m2",
    prices: {
      construccion: { deposito: 50.7, consolidado: 46.3 },
      barraca: { deposito: 46.34, consolidado: 42 },
    },
  },
  {
    id: "tab-040-122-6",
    category: "tableros_finguer",
    name: "Tablero A/A",
    espesor: "0.04 m",
    ancho: "1.22 m",
    largo: "6 m",
    unit: "m2",
    prices: {
      construccion: { deposito: 50.7, consolidado: 46.3 },
      barraca: { deposito: 46.34, consolidado: 42 },
    },
  },

  // ───────────────────── MADERA ACERRADA (PIE TABLAR) ─────────────────────
  {
    id: "tabla-seca-clear",
    category: "madera_acerrada",
    name: "Tabla Seca Clear",
    espesor: '1"',
    ancho: '3" a 6"',
    largo: "6' a 13'",
    unit: "pie",
    prices: {
      construccion: { deposito: 2.13, consolidado: 1.87 },
      barraca: { deposito: 1.87, consolidado: 1.7 },
    },
    notes: "Madera clear — sin nudo.",
  },
  {
    id: "tabla-seca-grado-1",
    category: "madera_acerrada",
    name: "Tabla Seca Grado 1",
    espesor: '1"',
    ancho: '3" a 6"',
    largo: "6' a 13'",
    unit: "pie",
    prices: {
      construccion: { deposito: 1.96, consolidado: 1.7 },
      barraca: { deposito: 1.7, consolidado: 1.5 },
    },
    notes: "Hasta 1,5 nudos por metro.",
  },
  {
    id: "tabla-seca-grado-2",
    category: "madera_acerrada",
    name: "Tabla Seca Grado 2",
    espesor: '1"',
    ancho: '3" a 6"',
    largo: "6' a 13'",
    unit: "pie",
    prices: {
      construccion: { deposito: 1.8, consolidado: 1.54 },
      barraca: { deposito: 1.55, consolidado: 1.43 },
    },
    notes: "Madera de uso estructural.",
  },
  {
    id: "tirantes-grado-1",
    category: "madera_acerrada",
    name: "Tirantes Grado 1",
    espesor: '2"',
    ancho: '6"',
    largo: "6' a 13'",
    unit: "pie",
    prices: {
      construccion: { deposito: 1.96, consolidado: 1.7 },
      barraca: { deposito: 1.7, consolidado: 1.5 },
    },
  },

  // ───────────────────── PANELING / RIPIADO (M²) ─────────────────────
  {
    id: "paneling-premium",
    category: "paneling_ripiado",
    name: "Paneling / Ripiado Premium",
    espesor: "20 mm",
    ancho: '8"',
    largo: "8' a 10'",
    unit: "m2",
    prices: {
      construccion: { deposito: 26.5, consolidado: 23.7 },
      barraca: { deposito: 23.7, consolidado: 20.9 },
    },
  },
  {
    id: "paneling-finguer",
    category: "paneling_ripiado",
    name: "Paneling / Ripiado Finguer",
    espesor: "20 mm",
    ancho: '5"',
    largo: "8' a 10'",
    unit: "m2",
    prices: {
      construccion: { deposito: 25, consolidado: 22.1 },
      barraca: { deposito: 22.1, consolidado: 19.31 },
    },
  },
  {
    id: "paneling-segunda",
    category: "paneling_ripiado",
    name: "Paneling / Ripiado Segunda",
    espesor: "20 mm",
    ancho: '5"',
    largo: "8' a 10'",
    unit: "m2",
    prices: {
      construccion: { deposito: 19.8, consolidado: 17 },
      barraca: { deposito: 17, consolidado: 14.2 },
    },
  },

  // ───────────────────── MACHIMBRE (M²) ─────────────────────
  {
    id: "machimbre-premium-12-3",
    category: "machimbre",
    name: "Machimbre Premium",
    espesor: '1/2"',
    ancho: '3"',
    largo: "6' a 13'",
    unit: "m2",
    prices: {
      construccion: { deposito: 13, consolidado: 11.7 },
      barraca: { deposito: 11.7, consolidado: 10.3 },
    },
  },
  {
    id: "machimbre-premium-12-5",
    category: "machimbre",
    name: "Machimbre Premium",
    espesor: '1/2"',
    ancho: '5"',
    largo: "6' a 13'",
    unit: "m2",
    prices: {
      construccion: { deposito: 14.3, consolidado: 13 },
      barraca: { deposito: 13, consolidado: 11.5 },
    },
  },
  {
    id: "machimbre-premium-34",
    category: "machimbre",
    name: "Machimbre Premium",
    espesor: '3/4"',
    ancho: '5" a 6"',
    largo: "6' a 13'",
    unit: "m2",
    prices: {
      construccion: { deposito: 19.8, consolidado: 17.7 },
      barraca: { deposito: 17.7, consolidado: 16.6 },
    },
  },
  {
    id: "machimbre-premium-1",
    category: "machimbre",
    name: "Machimbre Premium",
    espesor: '1"',
    ancho: '5" a 6"',
    largo: "6' a 13'",
    unit: "m2",
    prices: {
      construccion: { deposito: 24, consolidado: 23.3 },
      barraca: { deposito: 23.3, consolidado: 20.5 },
    },
  },
  {
    id: "machimbre-finguer-12",
    category: "machimbre",
    name: "Machimbre Finguer",
    espesor: '1/2"',
    ancho: '5"',
    largo: "6' a 13'",
    unit: "m2",
    prices: {
      construccion: { deposito: 16, consolidado: 13 },
      barraca: { deposito: 13.3, consolidado: 10.5 },
    },
  },

  // ───────────────────── DECK (M²) ─────────────────────
  {
    id: "deck-premium-3",
    category: "deck",
    name: "Deck Premium",
    espesor: '1"',
    ancho: '3"',
    largo: "6' a 13'",
    unit: "m2",
    prices: {
      construccion: { deposito: 24, consolidado: 22.7 },
      barraca: { deposito: 22.7, consolidado: 19.9 },
    },
  },
  {
    id: "deck-premium-456",
    category: "deck",
    name: "Deck Premium",
    espesor: '1"',
    ancho: '4" - 5" - 6"',
    largo: "6' a 13'",
    unit: "m2",
    prices: {
      construccion: { deposito: 26, consolidado: 23.5 },
      barraca: { deposito: 23.55, consolidado: 20.7 },
    },
  },

  // ───────────────────── KURUPAY (PIE) — etiquetado explícito en PDF ─────────────────────
  // En este caso el PDF dice claramente: col1 = CONSOLIDADO, col2 = DEPOSITO.
  // Ej. Construcción: 3.2 / 4.1  → consolidado 3.2, depósito 4.1.
  {
    id: "kurupay-viga-cep-4",
    category: "kurupay",
    name: 'Viga Cepillada 2"×6"',
    espesor: '2"',
    ancho: '6"',
    largo: "hasta 4 m",
    unit: "pie",
    prices: {
      construccion: { consolidado: 3.2, deposito: 4.1 },
      barraca: { consolidado: 3.2, deposito: 4.1 },
    },
    notes: "Mismo precio para barraca y construcción según lista.",
  },
  {
    id: "kurupay-viga-cep-5",
    category: "kurupay",
    name: 'Viga Cepillada 2"×6"',
    espesor: '2"',
    ancho: '6"',
    largo: "más de 4 m, hasta 5 m",
    unit: "pie",
    prices: {
      construccion: { consolidado: 3.7, deposito: 4.6 },
      barraca: { consolidado: 3.7, deposito: 4.6 },
    },
    notes: "Mismo precio para barraca y construcción según lista.",
  },
];

export function getProduct(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function productsByCategory(): Record<string, Product[]> {
  return PRODUCTS.reduce<Record<string, Product[]>>((acc, p) => {
    (acc[p.category] ||= []).push(p);
    return acc;
  }, {});
}
