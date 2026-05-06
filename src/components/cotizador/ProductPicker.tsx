"use client";

import { useEffect, useMemo, useState } from "react";
import type {
  Category,
  CustomerType,
  PriceTier,
  Product,
} from "@/lib/types";
import {
  CATEGORY_LABELS,
  CATEGORY_ORDER,
  UNIT_SHORT,
} from "@/lib/types";
import { fmtNum, fmtUsd } from "@/lib/format";
import { piecePricedQuantity } from "@/lib/calc";
import { DimensionInput, type DimensionUnit } from "./DimensionInput";

interface Props {
  /** Catálogo completo. Lo recibe del Server Component padre. */
  products: Product[];
  customer: CustomerType;
  tier: PriceTier;
  open: boolean;
  onClose: () => void;
  onAdd: (line: {
    productId: string;
    pieces: number;
    thicknessM?: number;
    widthM?: number;
    lengthM?: number;
  }) => void;
}

/**
 * Bottom sheet para elegir un producto.
 *
 *   1. Elegir categoría
 *   2. Elegir variante
 *   3. Ingresar cantidad de tablas + dimensiones (con toggle m / pulg / pies).
 *      La app calcula automáticamente la cantidad en la unidad de precio
 *      (m², m³, pie tablar, m lineal) y el subtotal.
 */
export function ProductPicker({
  products,
  customer,
  tier,
  open,
  onClose,
  onAdd,
}: Props) {
  const [category, setCategory] = useState<Category | null>(null);
  const [product, setProduct] = useState<Product | null>(null);
  const [pieces, setPieces] = useState<string>("1");
  const [thicknessM, setThicknessM] = useState(0);
  const [widthM, setWidthM] = useState(0);
  const [lengthM, setLengthM] = useState(0);

  const productsForCat = useMemo(
    () => (category ? products.filter((p) => p.category === category) : []),
    [category, products]
  );

  // Reset de dimensiones al elegir un producto.
  useEffect(() => {
    setPieces("1");
    setThicknessM(0);
    setWidthM(0);
    setLengthM(0);
  }, [product?.id]);

  function reset() {
    setCategory(null);
    setProduct(null);
    setPieces("1");
    setThicknessM(0);
    setWidthM(0);
    setLengthM(0);
  }

  function close() {
    reset();
    onClose();
  }

  if (!open) return null;

  const piecesN = Math.max(0, Math.floor(Number(pieces) || 0));
  const unitPrice = product ? product.prices[customer][tier] : 0;

  // Qué dimensiones se piden según la unidad de precio del producto.
  const need = product ? dimsNeeded(product.unit) : { t: false, w: false, l: false };

  const perPiece = product
    ? piecePricedQuantity(product, thicknessM, widthM, lengthM)
    : 0;
  const totalQty = perPiece * piecesN;
  const subtotal = totalQty * unitPrice;

  // Validaciones para habilitar "Agregar".
  const dimsOk =
    !product ||
    ((!need.t || thicknessM > 0) &&
      (!need.w || widthM > 0) &&
      (!need.l || lengthM > 0));
  const canAdd = !!product && piecesN > 0 && dimsOk && totalQty > 0;

  function confirm() {
    if (!product || !canAdd) return;
    onAdd({
      productId: product.id,
      pieces: piecesN,
      thicknessM: need.t ? thicknessM : undefined,
      widthM: need.w ? widthM : undefined,
      lengthM: need.l ? lengthM : undefined,
    });
    close();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/40"
      onClick={close}
    >
      <div
        className="max-h-[92dvh] w-full max-w-md overflow-y-auto rounded-t-3xl bg-white p-5 pb-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-2 h-1.5 w-12 rounded-full bg-jaleo-ink/15" />

        {!category && (
          <>
            <h2 className="text-lg font-semibold">Elegí categoría</h2>
            <p className="text-sm text-jaleo-ink/60">
              ¿Qué tipo de producto querés cotizar?
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {CATEGORY_ORDER.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCategory(c)}
                  className="card p-3 text-left text-sm font-semibold hover:ring-jaleo/40"
                >
                  {CATEGORY_LABELS[c]}
                </button>
              ))}
            </div>
            <button
              onClick={close}
              className="mt-4 w-full text-sm text-jaleo-ink/60 underline"
            >
              Cancelar
            </button>
          </>
        )}

        {category && !product && (
          <>
            <button
              onClick={() => setCategory(null)}
              className="mb-2 text-xs text-jaleo-ink/60 underline"
            >
              ← Categorías
            </button>
            <h2 className="text-lg font-semibold">{CATEGORY_LABELS[category]}</h2>
            <p className="text-sm text-jaleo-ink/60">Elegí la variante.</p>
            <div className="mt-3 space-y-2">
              {productsForCat.map((p) => {
                const price = p.prices[customer][tier];
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setProduct(p)}
                    className="card flex w-full items-center justify-between p-3 text-left hover:ring-jaleo/40"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-semibold">{p.name}</p>
                      <p className="text-xs text-jaleo-ink/60">
                        {[p.espesor, p.ancho, p.largo]
                          .filter(Boolean)
                          .join(" × ")}
                      </p>
                    </div>
                    <div className="ml-3 shrink-0 text-right">
                      <p className="text-sm font-semibold">{fmtUsd(price)}</p>
                      <p className="text-[10px] uppercase text-jaleo-ink/50">
                        x {UNIT_SHORT[p.unit]}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </>
        )}

        {product && (
          <>
            <button
              onClick={() => setProduct(null)}
              className="mb-2 text-xs text-jaleo-ink/60 underline"
            >
              ← Variantes
            </button>
            <h2 className="text-lg font-semibold">{product.name}</h2>
            <p className="text-xs text-jaleo-ink/60">
              {[product.espesor, product.ancho, product.largo]
                .filter(Boolean)
                .join(" × ")}{" "}
              · {fmtUsd(unitPrice)} / {UNIT_SHORT[product.unit]}
            </p>
            {product.notes && (
              <p className="mt-1 text-xs italic text-jaleo-ink/50">
                {product.notes}
              </p>
            )}

            <div className="mt-4 space-y-3">
              <div>
                <label className="label">Cantidad de tablas / piezas</label>
                <input
                  autoFocus
                  inputMode="numeric"
                  className="input"
                  value={pieces}
                  onChange={(e) => setPieces(e.target.value)}
                  placeholder="Ej. 10"
                />
              </div>

              {need.t && (
                <DimensionInput
                  label="Espesor de cada tabla"
                  valueM={thicknessM}
                  onChangeM={setThicknessM}
                  units={["in", "m"] satisfies DimensionUnit[]}
                  hint={product.espesor ? `Según lista: ${product.espesor}` : undefined}
                />
              )}
              {need.w && (
                <DimensionInput
                  label="Ancho de cada tabla"
                  valueM={widthM}
                  onChangeM={setWidthM}
                  units={["in", "m"] satisfies DimensionUnit[]}
                  hint={product.ancho ? `Según lista: ${product.ancho}` : undefined}
                />
              )}
              {need.l && (
                <DimensionInput
                  label="Largo de cada tabla"
                  valueM={lengthM}
                  onChangeM={setLengthM}
                  units={["ft", "m"] satisfies DimensionUnit[]}
                  hint={product.largo ? `Según lista: ${product.largo}` : undefined}
                />
              )}
            </div>

            {/* Resumen del cálculo */}
            <div className="mt-5 rounded-xl bg-jaleo-cream px-4 py-3 ring-1 ring-jaleo/10">
              <div className="flex items-baseline justify-between">
                <span className="text-xs text-jaleo-ink/70">Total</span>
                <span className="text-lg font-bold text-jaleo-dark">
                  {fmtUsd(subtotal)}
                </span>
              </div>
              <p className="mt-1 text-[11px] text-jaleo-ink/60">
                {piecesN > 0
                  ? `${piecesN} ${piecesN === 1 ? "tabla" : "tablas"} · ${fmtNum(
                      totalQty,
                      3
                    )} ${UNIT_SHORT[product.unit]} × ${fmtUsd(unitPrice)}`
                  : "Cargá las dimensiones para ver el total."}
              </p>
            </div>

            <button
              onClick={confirm}
              disabled={!canAdd}
              className="btn-primary mt-3 w-full py-3 text-base"
            >
              Agregar al presupuesto
            </button>
            <button
              onClick={close}
              className="mt-2 w-full text-center text-sm text-jaleo-ink/60 underline"
            >
              Cancelar
            </button>
          </>
        )}
      </div>
    </div>
  );
}

/**
 * Qué dimensiones (espesor / ancho / largo) hace falta pedirle al usuario,
 * según la unidad de precio del producto.
 */
function dimsNeeded(unit: Product["unit"]) {
  switch (unit) {
    case "m":
      return { t: false, w: false, l: true };
    case "m2":
      return { t: false, w: true, l: true };
    case "m3":
      return { t: true, w: true, l: true };
    case "pie":
      return { t: true, w: true, l: true };
    case "unidad":
      return { t: false, w: false, l: false };
  }
}
