/** Formato moneda USD para presupuestos. */
export function fmtUsd(n: number): string {
  if (!Number.isFinite(n)) return "$ 0,00";
  return new Intl.NumberFormat("es-UY", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(n);
}

/** Formato número con 2 decimales (para cantidades). */
export function fmtNum(n: number, decimals = 2): string {
  if (!Number.isFinite(n)) return "0";
  return new Intl.NumberFormat("es-UY", {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  }).format(n);
}
