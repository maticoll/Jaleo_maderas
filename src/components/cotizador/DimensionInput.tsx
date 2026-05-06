"use client";

import { useEffect, useState } from "react";
import { IN_TO_M, FT_TO_M, M_TO_IN, M_TO_FT } from "@/lib/calc";

/** Unidades soportadas por el input. */
export type DimensionUnit = "m" | "in" | "ft";

const UNIT_LABEL: Record<DimensionUnit, string> = {
  m: "m",
  in: "pulg",
  ft: "pies",
};

interface Props {
  label: string;
  /** Valor actual en METROS (siempre SI internamente). */
  valueM: number;
  /** Llamado con el nuevo valor en METROS. */
  onChangeM: (m: number) => void;
  /** Lista de unidades a ofrecer. La primera es la default. */
  units: DimensionUnit[];
  /** Texto de ayuda opcional (ej. "según la tabla del PDF: 1\"" ). */
  hint?: string;
  placeholder?: string;
}

function toUnit(m: number, u: DimensionUnit): number {
  if (u === "m") return m;
  if (u === "in") return m * M_TO_IN;
  return m * M_TO_FT;
}

function fromUnit(v: number, u: DimensionUnit): number {
  if (u === "m") return v;
  if (u === "in") return v * IN_TO_M;
  return v * FT_TO_M;
}

function trim(n: number): string {
  if (!n) return "";
  // 4 decimales y sacar ceros sobrantes.
  return Number(n.toFixed(4)).toString();
}

/**
 * Input numérico con toggle de unidad. Internamente almacena en metros y
 * notifica al padre via `onChangeM`. La selección de unidad es local del
 * componente — el padre no la ve, sólo recibe metros.
 */
export function DimensionInput({
  label,
  valueM,
  onChangeM,
  units,
  hint,
  placeholder,
}: Props) {
  const [unit, setUnit] = useState<DimensionUnit>(units[0]);
  const [text, setText] = useState<string>(() => trim(toUnit(valueM, units[0])));

  // Cuando el padre cambia valueM (ej. reset / cambio de producto), o cambia
  // la unidad seleccionada, re-calculamos el texto a mostrar.
  useEffect(() => {
    setText(trim(toUnit(valueM, unit)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unit]);
  useEffect(() => {
    // sólo sincronizamos si el valor que mostramos no representa al
    // valueM actual (esto evita pisar lo que el usuario está tipeando).
    const current = parseFloat(text.replace(",", "."));
    const reflected = Number.isFinite(current) ? fromUnit(current, unit) : 0;
    if (Math.abs(reflected - valueM) > 1e-6) {
      setText(trim(toUnit(valueM, unit)));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [valueM]);

  function handleInput(raw: string) {
    setText(raw);
    const cleaned = raw.replace(",", ".").trim();
    if (cleaned === "") {
      onChangeM(0);
      return;
    }
    const n = parseFloat(cleaned);
    if (!Number.isFinite(n) || n < 0) return;
    onChangeM(fromUnit(n, unit));
  }

  return (
    <div>
      <label className="label">{label}</label>
      <div className="flex gap-2">
        <input
          inputMode="decimal"
          className="input flex-1"
          value={text}
          onChange={(e) => handleInput(e.target.value)}
          placeholder={placeholder ?? "0"}
        />
        <div
          role="radiogroup"
          aria-label={`Unidad de ${label}`}
          className="flex shrink-0 rounded-lg bg-jaleo-cream p-0.5 ring-1 ring-jaleo/15"
        >
          {units.map((u) => {
            const active = u === unit;
            return (
              <button
                key={u}
                role="radio"
                aria-checked={active}
                type="button"
                onClick={() => setUnit(u)}
                className={
                  "rounded-md px-2 py-1 text-xs font-semibold transition " +
                  (active
                    ? "bg-jaleo text-white shadow-sm"
                    : "text-jaleo-ink/60 hover:text-jaleo-ink")
                }
              >
                {UNIT_LABEL[u]}
              </button>
            );
          })}
        </div>
      </div>
      {hint && <p className="mt-1 text-[11px] text-jaleo-ink/50">{hint}</p>}
    </div>
  );
}
