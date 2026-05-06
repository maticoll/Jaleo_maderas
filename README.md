# Jaleo Maderas — Cotizador

App web responsive (mobile-first) para presupuestar productos de Jaleo Maderas.

## Stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS
- Datos: Supabase (con fallback a `src/data/products.ts` si no hay env vars).
- Deploy: Vercel.

Para el setup completo (Supabase + Vercel) ver [SETUP.md](./SETUP.md).

## Cómo correrlo

```bash
npm install
npm run dev
```

Abrir http://localhost:3000.

## Funcionalidades de la primera versión (MVP)

1. **Selector de cliente**: en el home, el usuario elige `Barraca` o `Construcción`. Esto define qué columna de precios aplica.
2. **Tier de precio**: dentro del cotizador hay un toggle entre `Consolidado` y `Levantar de depósito`.
3. **Cotizador**: agregar líneas, elegir producto y variante, ingresar cantidad (en la unidad natural del producto: m², m³, pie tablar, o unidades), ver subtotal y total acumulado.
4. **Conversor de unidades**: helper para pasar de m²/dimensiones a cantidad de tablas / pies tablares.

## Estructura

```
src/
  app/                            Pantallas (App Router)
    page.tsx                      Home — elegir cliente
    cotizador/
      page.tsx                    Server Component (fetch a Supabase)
      CotizadorClient.tsx         Client Component (UI interactiva)
  components/                     UI
  data/products.ts                Catálogo fallback / seed
  lib/
    types.ts                      Tipos compartidos
    calc.ts                       Conversiones m²/pies/m³
    format.ts                     Format de USD y números
    supabase.ts                   Cliente de Supabase (anon)
    products.server.ts            Fetch de productos con fallback
supabase/
  migrations/
    0001_init.sql                 Schema + seed inicial
```

## Próximos pasos

- Panel admin con login (Supabase Auth) para que Jaleo edite precios desde la app.
- Generar PDF del presupuesto con el logo.
- Guardar historial de presupuestos por cliente.
- Búsqueda / filtro en el ProductPicker cuando crezca el catálogo.

## Datos

Los precios provienen de las dos listas que el cliente proveyó (al 28/04/2026):

- `LISTA GENERAL DE PRECIOS PARA CONSTRUCCION` — para constructores / particulares.
- `LISTA PRECIOS PRODUCTOS BARRACA` — para barracas (mayorista).

Cada producto tiene 4 precios:
- Construcción + Consolidado
- Construcción + Levantar Depósito
- Barraca + Consolidado
- Barraca + Levantar Depósito

Precios expresados en USD, IVA no incluido.
