"use client";

import type { CustomerType, PriceTier, Product, QuoteLine } from "@/lib/types";
import { UNIT_SHORT } from "@/lib/types";
import { fmtNum, fmtUsd } from "@/lib/format";
import { lineQuantity, M_TO_IN, M_TO_FT } from "@/lib/calc";

interface Props {
  line: QuoteLine;
  product: Product;
  customer: CustomerType;
  tier: PriceTier;
  onChangePieces: (pieces: number) => void;
  onRemove: () => void;
}

/** Formato amigable de las dimensiones de la línea, mezclando unidades. */
function describeDims(line: QuoteLine, product: Product): string {
  const parts: string[] = [];
  // Para "pie", mostramos en pulg/pies. Para el resto, en m.
  const useImperial = product.unit === "pie";
  if (line.thicknessM) {
    parts.push(
      useImperial
        ? `${fmtNum(line.thicknessM * M_TO_IN, 2)}"`
        : `${fmtNum(line.thicknessM, 3)} m`
    );
  }
  if (line.widthM) {
    parts.push(
      useImperial
        ? `${fmtNum(line.widthM * M_TO_IN, 2)}"`
        : `${fmtNum(line.widthM, 3)} m`
    );
  }
  if (line.lengthM) {
    parts.push(
      useImperial
        ? `${fmtNum(line.lengthM * M_TO_FT, 2)}'`
        : `${fmtNum(line.lengthM, 2)} m`
    );
  }
  return parts.join(" × ");
}

export function QuoteLineRow({
  line,
  product,
  customer,
  tier,
  onChangePieces,
  onRemove,
}: Props) {
  const unitPrice = product.prices[customer][tier];
  const totalQty = lineQuantity(line, product);
  const subtotal = unitPrice * totalQty;
  const dims = describeDims(line, product);

  return (
    <div className="card p-3">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">{product.name}</p>
          {dims && (
            <p className="text-xs text-jaleo-ink/60">{dims} (cada tabla)</p>
          )}
          <p className="mt-1 text-xs text-jaleo-ink/60">
            {fmtUsd(unitPrice)} / {UNIT_SHORT[product.unit]}
          </p>
        </div>
        <button
          type="button"
          onClick={onRemove}
          className="text-jaleo-ink/40 hover:text-red-700"
          aria-label="Quitar línea"
        >
          ✕
        </button>
      </div>

      <div className="mt-3 flex items-end gap-3">
        <div className="flex-1">
          <label className="label">Tablas / piezas</label>
          <input
            inputMode="numeric"
            className="input"
            value={Number.isFinite(line.pieces) ? line.pieces : 0}
            onChange={(e) => {
              const v = Math.max(0, Math.floor(Number(e.target.value) || 0));
              onChangePieces(v);
            }}
          />
        </div>
        <div className="text-right">
          <p className="text-[10px] uppercase tracking-wide text-jaleo-ink/50">
            Subtotal
          </p>
          <p className="text-base font-semibold">{fmtUsd(subtotal)}</p>
          <p className="text-[10px] text-jaleo-ink/50">
            {fmtNum(totalQty, 3)} {UNIT_SHORT[product.unit]}
          </p>
        </div>
      </div>
    </div>
  );
}
