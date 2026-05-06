"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import type { CustomerType } from "@/lib/types";

const CUSTOMER_KEY = "jaleo:customer";

/**
 * Pantalla home. El usuario elige el tipo de cliente; eso define qué columna
 * de precios se va a usar en el cotizador. La selección queda persistida en
 * sessionStorage así no hay que pasarla por URL.
 */
export default function HomePage() {
  const router = useRouter();
  const [previous, setPrevious] = useState<CustomerType | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const saved = window.sessionStorage.getItem(CUSTOMER_KEY) as CustomerType | null;
    if (saved === "barraca" || saved === "construccion") setPrevious(saved);
  }, []);

  function pick(type: CustomerType) {
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem(CUSTOMER_KEY, type);
    }
    router.push("/cotizador");
  }

  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-between gap-8 px-6 py-10">
      <header className="flex flex-col items-center gap-3 pt-4 text-jaleo-dark">
        <Logo className="h-44 w-auto" />
        <h1 className="sr-only">Jaleo Maderas — Cotizador</h1>
        <p className="text-center text-sm text-jaleo-ink/70">
          Cotizá rápido y pasá medidas a tablas en segundos.
        </p>
      </header>

      <section className="w-full space-y-4">
        <p className="label text-center">¿Para qué cliente cotizás?</p>

        <button
          type="button"
          onClick={() => pick("construccion")}
          className="card w-full px-6 py-6 text-left transition active:scale-[0.99] hover:ring-jaleo/40"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-lg font-semibold text-jaleo-ink">Construcción</p>
              <p className="text-sm text-jaleo-ink/70">
                Precios para constructores y particulares.
              </p>
            </div>
            <span className="text-2xl text-jaleo">→</span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => pick("barraca")}
          className="card w-full px-6 py-6 text-left transition active:scale-[0.99] hover:ring-jaleo/40"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-lg font-semibold text-jaleo-ink">Barraca</p>
              <p className="text-sm text-jaleo-ink/70">
                Precios para barracas (mayorista).
              </p>
            </div>
            <span className="text-2xl text-jaleo">→</span>
          </div>
        </button>

        {previous && (
          <p className="pt-2 text-center text-xs text-jaleo-ink/60">
            Última selección:{" "}
            <span className="font-semibold capitalize">{previous}</span>
          </p>
        )}
      </section>

      <footer className="pb-2 text-center text-xs text-jaleo-ink/50">
        Lista al 28/04/2026 · Precios en USD + IVA
        <br />
        <Link href="/cotizador" className="underline">
          Ir al cotizador
        </Link>
      </footer>
    </main>
  );
}
