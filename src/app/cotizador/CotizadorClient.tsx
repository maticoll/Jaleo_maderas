"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ProductPicker } from "@/components/cotizador/ProductPicker";
import { QuoteLineRow } from "@/components/cotizador/QuoteLineRow";
import { TierToggle } from "@/components/cotizador/TierToggle";
import { Logo } from "@/components/Logo";
import { fmtUsd } from "@/lib/format";
import { lineQuantity } from "@/lib/calc";
import type {
  CustomerType,
  PriceTier,
  Product,
  QuoteLine,
} from "@/lib/types";
import { CUSTOMER_LABELS } from "@/lib/types";

const CUSTOMER_KEY = "jaleo:customer";
const TIER_KEY = "jaleo:tier";
const LINES_KEY = "jaleo:lines:v2"; // bump al cambiar el shape de QuoteLine

function uid() {
  return Math.random().toString(36).slice(2, 10);
}

function isValidLine(x: unknown): x is QuoteLine {
  if (!x || typeof x !== "object") return false;
  const o = x as Record<string, unknown>;
  return (
    typeof o.id === "string" &&
    typeof o.productId === "string" &&
    typeof o.pieces === "number"
  );
}

interface Props {
  products: Product[];
}

export function CotizadorClient({ products }: Props) {
  const [customer, setCustomer] = useState<CustomerType>("construccion");
  const [tier, setTier] = useState<PriceTier>("consolidado");
  const [lines, setLines] = useState<QuoteLine[]>([]);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  const productById = useMemo(() => {
    const map = new Map<string, Product>();
    for (const p of products) map.set(p.id, p);
    return map;
  }, [products]);

  // Hidratamos una sola vez desde sessionStorage para evitar flicker.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const c = window.sessionStorage.getItem(CUSTOMER_KEY);
    if (c === "construccion" || c === "barraca") setCustomer(c);
    const t = window.sessionStorage.getItem(TIER_KEY);
    if (t === "consolidado" || t === "deposito") setTier(t);
    const l = window.sessionStorage.getItem(LINES_KEY);
    if (l) {
      try {
        const parsed = JSON.parse(l);
        if (Array.isArray(parsed)) {
          const valid = parsed
            .filter(isValidLine)
            .filter((line) => productById.has(line.productId));
          setLines(valid);
        }
      } catch {
        /* ignorar */
      }
    }
    setHydrated(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!hydrated || typeof window === "undefined") return;
    window.sessionStorage.setItem(TIER_KEY, tier);
  }, [tier, hydrated]);

  useEffect(() => {
    if (!hydrated || typeof window === "undefined") return;
    window.sessionStorage.setItem(LINES_KEY, JSON.stringify(lines));
  }, [lines, hydrated]);

  const total = useMemo(
    () =>
      lines.reduce((sum, line) => {
        const p = productById.get(line.productId);
        if (!p) return sum;
        return sum + p.prices[customer][tier] * lineQuantity(line, p);
      }, 0),
    [lines, customer, tier, productById]
  );

  function addLine(input: {
    productId: string;
    pieces: number;
    thicknessM?: number;
    widthM?: number;
    lengthM?: number;
  }) {
    setLines((prev) => [...prev, { id: uid(), ...input }]);
  }

  function removeLine(id: string) {
    setLines((prev) => prev.filter((l) => l.id !== id));
  }

  function updatePieces(id: string, pieces: number) {
    setLines((prev) =>
      prev.map((l) => (l.id === id ? { ...l, pieces } : l))
    );
  }

  function clearAll() {
    if (lines.length === 0) return;
    if (typeof window !== "undefined" && !window.confirm("¿Vaciar el presupuesto?")) return;
    setLines([]);
  }

  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col px-4 py-4">
      <header className="flex items-center justify-between gap-3">
        <Link
          href="/"
          className="flex items-center gap-2 text-jaleo-dark"
          aria-label="Volver al inicio"
        >
          <Logo full={false} className="h-9 w-9" />
          <span className="text-sm font-semibold">Jaleo</span>
        </Link>
        <Link
          href="/"
          className="rounded-full bg-jaleo-cream px-3 py-1 text-xs font-semibold text-jaleo-dark ring-1 ring-jaleo/20"
        >
          Cliente: {CUSTOMER_LABELS[customer]} ↻
        </Link>
      </header>

      <section className="mt-4">
        <p className="label mb-1">Tier de precio</p>
        <TierToggle value={tier} onChange={setTier} />
      </section>

      <section className="mt-4 flex-1 space-y-3 pb-44">
        {lines.length === 0 && (
          <div className="card flex flex-col items-center gap-2 p-6 text-center">
            <p className="text-sm text-jaleo-ink/70">Tu presupuesto está vacío.</p>
            <p className="text-xs text-jaleo-ink/50">
              Tocá &quot;Agregar producto&quot; para empezar.
            </p>
          </div>
        )}

        {lines.map((line) => {
          const product = productById.get(line.productId);
          if (!product) return null;
          return (
            <QuoteLineRow
              key={line.id}
              line={line}
              product={product}
              customer={customer}
              tier={tier}
              onChangePieces={(p) => updatePieces(line.id, p)}
              onRemove={() => removeLine(line.id)}
            />
          );
        })}

        {lines.length > 0 && (
          <button
            onClick={clearAll}
            className="mx-auto block pt-2 text-xs text-jaleo-ink/50 underline"
          >
            Vaciar presupuesto
          </button>
        )}
      </section>

      <div className="fixed inset-x-0 bottom-0 z-30 mx-auto max-w-md border-t border-jaleo/10 bg-white/95 px-4 py-3 backdrop-blur">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-wide text-jaleo-ink/60">Total</p>
            <p className="text-2xl font-bold text-jaleo-dark">{fmtUsd(total)}</p>
            <p className="text-[10px] text-jaleo-ink/50">USD + IVA · {lines.length} línea(s)</p>
          </div>
          <button onClick={() => setPickerOpen(true)} className="btn-primary px-5 py-3 text-base">
            + Agregar producto
          </button>
        </div>
      </div>

      <ProductPicker
        products={products}
        customer={customer}
        tier={tier}
        open={pickerOpen}
        onClose={() => setPickerOpen(false)}
        onAdd={addLine}
      />
    </main>
  );
}
