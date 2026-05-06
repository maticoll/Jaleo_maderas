export type Category =
  | "bilaminados"
  | "vigas_finguer"
  | "tableros_finguer"
  | "madera_acerrada"
  | "paneling_ripiado"
  | "machimbre"
  | "deck"
  | "kurupay";

export const CATEGORY_LABELS: Record<Category, string> = {
  bilaminados: "Bilaminados",
  vigas_finguer: "Vigas Finguer",
  tableros_finguer: "Tableros Finguer",
  madera_acerrada: "Madera Aserrada",
  paneling_ripiado: "Paneling / Ripiado",
  machimbre: "Machimbre",
  deck: "Deck",
  kurupay: "Kurupay (Viga Cepillada)",
};

export const CATEGORY_ORDER: Category[] = [
  "bilaminados",
  "vigas_finguer",
  "tableros_finguer",
  "madera_acerrada",
  "paneling_ripiado",
  "machimbre",
  "deck",
  "kurupay",
];

export type CustomerType = "barraca" | "construccion";

export const CUSTOMER_LABELS: Record<CustomerType, string> = {
  barraca: "Barraca",
  construccion: "Construcción",
};

export type PriceTier = "consolidado" | "deposito";

export const TIER_LABELS: Record<PriceTier, string> = {
  consolidado: "Por mayor (consolidado)",
  deposito: "Levantar de depósito",
};

export const TIER_SHORT: Record<PriceTier, string> = {
  consolidado: "Consolidado",
  deposito: "Depósito",
};

export type Unit = "m" | "m2" | "m3" | "pie" | "unidad";

export const UNIT_LABELS: Record<Unit, string> = {
  m: "metro lineal",
  m2: "m²",
  m3: "m³",
  pie: "pie tablar",
  unidad: "unidad",
};

export const UNIT_SHORT: Record<Unit, string> = {
  m: "m",
  m2: "m²",
  m3: "m³",
  pie: "pie",
  unidad: "u",
};

export interface PriceMatrix {
  construccion: { consolidado: number; deposito: number };
  barraca: { consolidado: number; deposito: number };
}

export interface Product {
  id: string;
  category: Category;
  name: string;
  espesor?: string;
  ancho?: string;
  largo?: string;
  unit: Unit;
  prices: PriceMatrix;
  notes?: string;
}

/**
 * Una línea del presupuesto.
 *
 * El usuario ingresa cantidad de tablas + dimensiones; nosotros derivamos
 * la cantidad en la unidad de precio del producto (m², m³, pie tablar, m).
 *
 * Las dimensiones se almacenan SIEMPRE en metros (SI). El usuario puede
 * ingresar en pulgadas o pies en la UI; la conversión se hace al ingresar.
 */
export interface QuoteLine {
  id: string;
  productId: string;
  pieces: number;
  thicknessM?: number;
  widthM?: number;
  lengthM?: number;
}
