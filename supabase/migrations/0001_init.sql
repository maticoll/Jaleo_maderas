-- =============================================================================
-- Jaleo Maderas — Cotizador
-- Migración inicial: tabla products, RLS de lectura pública y seed con la
-- lista de precios al 28 de abril de 2026.
--
-- Para correr esta migración:
--   1. Ir a https://supabase.com/dashboard → tu proyecto → SQL Editor.
--   2. Pegar TODO este archivo y darle "Run".
--   3. Verificar en Table Editor que la tabla `products` tenga 30 filas.
--
-- Si necesitás re-correrla, primero borrá la tabla:
--     drop table if exists public.products cascade;
-- =============================================================================

-- ---------------------------------------------------------------------------
-- 1. Esquema
-- ---------------------------------------------------------------------------

create table if not exists public.products (
  id          text primary key,
  category    text not null,
  name        text not null,
  espesor     text,
  ancho       text,
  largo       text,
  unit        text not null check (unit in ('m', 'm2', 'm3', 'pie', 'unidad')),

  -- Precios — 4 combinaciones (cliente × tier)
  price_construccion_consolidado numeric(10, 2),
  price_construccion_deposito    numeric(10, 2),
  price_barraca_consolidado      numeric(10, 2),
  price_barraca_deposito         numeric(10, 2),

  notes      text,
  sort_order int not null default 0,
  updated_at timestamptz not null default now()
);

create index if not exists products_category_idx
  on public.products (category, sort_order);

-- Trigger para mantener updated_at
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists products_set_updated_at on public.products;
create trigger products_set_updated_at
  before update on public.products
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- 2. Row Level Security
--    Cualquiera con la anon key puede LEER. Sólo el service role (o vos
--    desde el dashboard de Supabase) puede ESCRIBIR.
-- ---------------------------------------------------------------------------

alter table public.products enable row level security;

drop policy if exists "products: anyone can read" on public.products;
create policy "products: anyone can read"
  on public.products
  for select
  using (true);

-- ---------------------------------------------------------------------------
-- 3. Seed — Lista al 28/04/2026 (USD, IVA no incluido).
--    Convención de tiers:
--      - consolidado = precio por mayor / consolidado (más barato).
--      - deposito    = precio levantando de depósito (más caro).
-- ---------------------------------------------------------------------------

insert into public.products (
  id, category, name, espesor, ancho, largo, unit,
  price_construccion_consolidado, price_construccion_deposito,
  price_barraca_consolidado,      price_barraca_deposito,
  notes, sort_order
) values

-- ── BILAMINADOS ────────────────────────────────────────────────────────────
('bil-042-088', 'bilaminados', 'Bilaminado Primera', '0.042 m', '0.088 m', '1 m', 'm',
  2.20, 2.50, 1.80, 2.20, null, 10),
('bil-042-131', 'bilaminados', 'Bilaminado Primera', '0.042 m', '0.131 m', '1 m', 'm',
  3.25, 3.73, 2.65, 3.26, null, 11),
('bil-035-047', 'bilaminados', 'Bilaminado Primera', '0.035 m', '0.047 m', '1 m', 'm',
  1.01, 1.42, 0.83, 1.10, null, 12),
('bil-035-070', 'bilaminados', 'Bilaminado Primera', '0.035 m', '0.07 m',  '1 m', 'm',
  1.49, 1.72, 1.22, 1.50, null, 13),
('bil-048-070', 'bilaminados', 'Bilaminado Primera', '0.048 m', '0.07 m',  '1 m', 'm',
  2.04, 2.34, 1.05, 2.02, null, 14),

-- ── VIGAS FINGUER ──────────────────────────────────────────────────────────
('viga-laminada-finguer', 'vigas_finguer', 'Viga Laminada Finguer', '2" a 6"', '2" a 12"', '12 m', 'm3',
  1168, 1278, 1060, 1168, 'Se puede hacer a medida — consultar.', 20),

-- ── TABLEROS FINGUER ───────────────────────────────────────────────────────
('tab-019-122-3', 'tableros_finguer', 'Tablero A/A', '0.019 m', '1.22 m', '3 m', 'm2',
  55.80, 66.80, 44.80, 55.80, null, 30),
('tab-019-030-3', 'tableros_finguer', 'Tablero A/A', '0.019 m', '0.3 m',  '3 m', 'm2',
  22.00, 24.00, 20.00, 22.00, null, 31),
('tab-030-030-6', 'tableros_finguer', 'Tablero A/A', '0.03 m',  '0.3 m',  '6 m', 'm2',
  34.70, 38.00, 31.50, 34.80, null, 32),
('tab-030-060-6', 'tableros_finguer', 'Tablero A/A', '0.03 m',  '0.6 m',  '6 m', 'm2',
  34.70, 38.00, 31.50, 34.80, null, 33),
('tab-030-122-3', 'tableros_finguer', 'Tablero A/A', '0.03 m',  '1.22 m', '3 m', 'm2',
  34.70, 38.00, 31.50, 34.80, null, 34),
('tab-040-030-6', 'tableros_finguer', 'Tablero A/A', '0.04 m',  '0.3 m',  '6 m', 'm2',
  46.30, 50.70, 42.00, 46.34, null, 35),
('tab-040-060-6', 'tableros_finguer', 'Tablero A/A', '0.04 m',  '0.6 m',  '6 m', 'm2',
  46.30, 50.70, 42.00, 46.34, null, 36),
('tab-040-122-6', 'tableros_finguer', 'Tablero A/A', '0.04 m',  '1.22 m', '6 m', 'm2',
  46.30, 50.70, 42.00, 46.34, null, 37),

-- ── MADERA ACERRADA (PIE TABLAR) ───────────────────────────────────────────
('tabla-seca-clear',   'madera_acerrada', 'Tabla Seca Clear',   '1"', '3" a 6"', '6'' a 13''', 'pie',
  1.87, 2.13, 1.70, 1.87, 'Madera clear — sin nudo.', 40),
('tabla-seca-grado-1', 'madera_acerrada', 'Tabla Seca Grado 1', '1"', '3" a 6"', '6'' a 13''', 'pie',
  1.70, 1.96, 1.50, 1.70, 'Hasta 1,5 nudos por metro.', 41),
('tabla-seca-grado-2', 'madera_acerrada', 'Tabla Seca Grado 2', '1"', '3" a 6"', '6'' a 13''', 'pie',
  1.54, 1.80, 1.43, 1.55, 'Madera de uso estructural.', 42),
('tirantes-grado-1',   'madera_acerrada', 'Tirantes Grado 1',   '2"', '6"',      '6'' a 13''', 'pie',
  1.70, 1.96, 1.50, 1.70, null, 43),

-- ── PANELING / RIPIADO (M²) ────────────────────────────────────────────────
('paneling-premium', 'paneling_ripiado', 'Paneling / Ripiado Premium', '20 mm', '8"', '8'' a 10''', 'm2',
  23.70, 26.50, 20.90, 23.70, null, 50),
('paneling-finguer', 'paneling_ripiado', 'Paneling / Ripiado Finguer', '20 mm', '5"', '8'' a 10''', 'm2',
  22.10, 25.00, 19.31, 22.10, null, 51),
('paneling-segunda', 'paneling_ripiado', 'Paneling / Ripiado Segunda', '20 mm', '5"', '8'' a 10''', 'm2',
  17.00, 19.80, 14.20, 17.00, null, 52),

-- ── MACHIMBRE (M²) ─────────────────────────────────────────────────────────
('machimbre-premium-12-3', 'machimbre', 'Machimbre Premium', '1/2"', '3"',      '6'' a 13''', 'm2',
  11.70, 13.00, 10.30, 11.70, null, 60),
('machimbre-premium-12-5', 'machimbre', 'Machimbre Premium', '1/2"', '5"',      '6'' a 13''', 'm2',
  13.00, 14.30, 11.50, 13.00, null, 61),
('machimbre-premium-34',   'machimbre', 'Machimbre Premium', '3/4"', '5" a 6"', '6'' a 13''', 'm2',
  17.70, 19.80, 16.60, 17.70, null, 62),
('machimbre-premium-1',    'machimbre', 'Machimbre Premium', '1"',   '5" a 6"', '6'' a 13''', 'm2',
  23.30, 24.00, 20.50, 23.30, null, 63),
('machimbre-finguer-12',   'machimbre', 'Machimbre Finguer', '1/2"', '5"',      '6'' a 13''', 'm2',
  13.00, 16.00, 10.50, 13.30, null, 64),

-- ── DECK (M²) ──────────────────────────────────────────────────────────────
('deck-premium-3',   'deck', 'Deck Premium', '1"', '3"',           '6'' a 13''', 'm2',
  22.70, 24.00, 19.90, 22.70, null, 70),
('deck-premium-456', 'deck', 'Deck Premium', '1"', '4" - 5" - 6"', '6'' a 13''', 'm2',
  23.50, 26.00, 20.70, 23.55, null, 71),

-- ── KURUPAY (PIE) — etiquetado explícito en el PDF ─────────────────────────
('kurupay-viga-cep-4', 'kurupay', 'Viga Cepillada 2"×6"', '2"', '6"', 'hasta 4 m',                     'pie',
  3.20, 4.10, 3.20, 4.10, 'Mismo precio para barraca y construcción según lista.', 80),
('kurupay-viga-cep-5', 'kurupay', 'Viga Cepillada 2"×6"', '2"', '6"', 'más de 4 m, hasta 5 m',         'pie',
  3.70, 4.60, 3.70, 4.60, 'Mismo precio para barraca y construcción según lista.', 81)

on conflict (id) do update set
  category    = excluded.category,
  name        = excluded.name,
  espesor     = excluded.espesor,
  ancho       = excluded.ancho,
  largo       = excluded.largo,
  unit        = excluded.unit,
  price_construccion_consolidado = excluded.price_construccion_consolidado,
  price_construccion_deposito    = excluded.price_construccion_deposito,
  price_barraca_consolidado      = excluded.price_barraca_consolidado,
  price_barraca_deposito         = excluded.price_barraca_deposito,
  notes      = excluded.notes,
  sort_order = excluded.sort_order;
