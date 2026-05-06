import type { Product, QuoteLine } from "./types";

/**
 * Conversiones útiles para el cotizador.
 *
 * Convenciones:
 *  - 1 pulgada = 0.0254 m
 *  - 1 pie     = 0.3048 m
 *  - 1 pie tablar (board foot) = 144 pulgadas³ = 12" × 12" × 1" de espesor
 *      → BF = (espesor_pulg × ancho_pulg × largo_pies) / 12
 */

export const IN_TO_M = 0.0254;
export const FT_TO_M = 0.3048;
export const M_TO_FT = 1 / FT_TO_M;
export const M_TO_IN = 1 / IN_TO_M;

/** Pies tablares de una pieza dadas sus dimensiones en pulgadas y pies. */
export function boardFeet(thicknessIn: number, widthIn: number, lengthFt: number): number {
  if (![thicknessIn, widthIn, lengthFt].every(Number.isFinite)) return 0;
  return (thicknessIn * widthIn * lengthFt) / 12;
}

/** Pies tablares dadas dimensiones en metros (todo en m). */
export function boardFeetFromMeters(thicknessM: number, widthM: number, lengthM: number): number {
  return boardFeet(thicknessM * M_TO_IN, widthM * M_TO_IN, lengthM * M_TO_FT);
}

/** Metros cuadrados de una tabla dada por ancho × largo. */
export function squareMeters(widthM: number, lengthM: number): number {
  if (![widthM, lengthM].every(Number.isFinite)) return 0;
  return widthM * lengthM;
}

/** m² desde dimensiones en pulgadas (ancho) y pies (largo). */
export function squareMetersFromImperial(widthIn: number, lengthFt: number): number {
  return squareMeters(widthIn * IN_TO_M, lengthFt * FT_TO_M);
}

/** Metros cúbicos de una pieza. */
export function cubicMeters(thicknessM: number, widthM: number, lengthM: number): number {
  if (![thicknessM, widthM, lengthM].every(Number.isFinite)) return 0;
  return thicknessM * widthM * lengthM;
}

/** Pies a metros. */
export const ftToM = (ft: number) => ft * FT_TO_M;
/** Metros a pies. */
export const mToFt = (m: number) => m * M_TO_FT;
/** Pulgadas a metros. */
export const inToM = (inch: number) => inch * IN_TO_M;
/** Metros a pulgadas. */
export const mToIn = (m: number) => m * M_TO_IN;

/**
 * Calcula la cantidad de UNA pieza en la unidad de precio del producto.
 * Las dimensiones vienen en metros (como están en QuoteLine).
 */
export function piecePricedQuantity(
  product: Pick<Product, "unit">,
  thicknessM: number,
  widthM: number,
  lengthM: number
): number {
  switch (product.unit) {
    case "m":
      return lengthM || 0;
    case "m2":
      return (widthM || 0) * (lengthM || 0);
    case "m3":
      return (thicknessM || 0) * (widthM || 0) * (lengthM || 0);
    case "pie":
      // BF = (esp_pulg × ancho_pulg × largo_pies) / 12
      return boardFeetFromMeters(thicknessM || 0, widthM || 0, lengthM || 0);
    case "unidad":
      return 1;
  }
}

/**
 * Cantidad TOTAL de una línea, en la unidad de precio del producto.
 * Multiplica `pieces` por la cantidad por pieza.
 */
export function lineQuantity(line: QuoteLine, product: Pick<Product, "unit">): number {
  const per = piecePricedQuantity(
    product,
    line.thicknessM ?? 0,
    line.widthM ?? 0,
    line.lengthM ?? 0
  );
  return per * (line.pieces || 0);
}

/**
 * Cuántas piezas hacen falta para cubrir un área m² objetivo, dada la dimensión
 * de cada tabla. Útil para cuando el usuario sabe el área que quiere cubrir.
 */
export function piecesForArea(targetM2: number, pieceWidthM: number, pieceLengthM: number): number {
  const perPiece = squareMeters(pieceWidthM, pieceLengthM);
  if (perPiece <= 0) return 0;
  return Math.ceil(targetM2 / perPiece);
}
