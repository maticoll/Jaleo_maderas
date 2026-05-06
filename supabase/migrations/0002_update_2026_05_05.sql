-- =============================================================================
-- Jaleo Maderas — Actualización de catálogo (2026-05-05)
--
-- Cambios contra la lista del 28/04/2026 (migración 0001):
--   • Viga Laminada Finguer: ancho pasa de '2" a 6"' a '2" a 12"'.
--   • Precios sin cambios.
--
-- Para correrla:
--   Supabase Dashboard → SQL Editor → New query → pegar TODO esto → Run.
-- =============================================================================

update public.products
set ancho = '2" a 12"'
where id = 'viga-laminada-finguer';

-- Verificación rápida (opcional):
-- select id, name, espesor, ancho, largo from public.products
-- where id = 'viga-laminada-finguer';
