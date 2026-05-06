# Setup — Supabase + Vercel

Guía paso a paso para conectar la app a Supabase y deployarla en Vercel. Si saltás Supabase y solo deployás a Vercel, la app igual funciona usando los precios hardcodeados como fallback.

## 1. Supabase — crear el proyecto

1. Ir a https://supabase.com y crear cuenta (free tier sobra para esto).
2. Click en "New project". Elegir:
   - **Name**: `jaleo-cotizador` (o lo que quieras)
   - **Database password**: generala fuerte y guardala — la usás solo si te conectás directo por SQL desde otro lado. Para esta app no hace falta.
   - **Region**: la más cercana (South America East — São Paulo si está disponible).
3. Esperar 1-2 minutos a que termine de provisionar.

## 2. Supabase — correr la migración

1. En el dashboard del proyecto, ir a **SQL Editor** (en el sidebar izquierdo).
2. Click en "New query".
3. Abrir `supabase/migrations/0001_init.sql` de este repo y pegar TODO el contenido.
4. Click en "Run" (abajo a la derecha) o `Ctrl+Enter`.
5. Debería decir "Success. No rows returned." (los INSERT no devuelven filas).
6. Para verificar: ir a **Table Editor** → tabla `products`. Tenés que ver las 30 filas con todos los precios.

> **Para editar un precio**: Table Editor → click en la celda → cambiar valor → Enter. La app lo refresca cada 60 segundos (configurable en `src/app/cotizador/page.tsx`, constante `revalidate`).

## 3. Supabase — copiar las credenciales

1. En el sidebar: **Project Settings** (engranaje abajo) → **API**.
2. Vas a ver dos cosas que necesitás:
   - **Project URL** — algo como `https://abcdefghij.supabase.co`
   - **Project API keys** → **anon public** (la primera). Es un JWT largo.
3. La key `service_role` NO la uses en la app — esa permite escribir y nunca la querés en el frontend.

## 4. Local — configurar `.env.local`

```bash
cp .env.local.example .env.local
```

Editá `.env.local` y pegá los valores de arriba:

```
NEXT_PUBLIC_SUPABASE_URL=https://abcdefghij.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
```

Probá local:

```bash
npm install      # primera vez, o si agregás dependencias
npm run dev
```

Abrir http://localhost:3000. Si los precios cargan, la conexión a Supabase está OK. Cambiá un precio en Table Editor para confirmar que la app refleja el cambio (esperá hasta 60s o reiniciá `npm run dev`).

> Si no seteás las env vars, la app cae al fallback local (`src/data/products.ts`) — es seguro hacer dev así.

## 5. Vercel — primer deploy

### Opción A: vía Git (recomendado)

1. Crear un repo en GitHub (privado o público, da igual).
2. En la carpeta del proyecto:

   ```bash
   git init
   git add .
   git commit -m "Primera versión del cotizador"
   git branch -M main
   git remote add origin git@github.com:USUARIO/jaleo-cotizador.git
   git push -u origin main
   ```

3. Ir a https://vercel.com → "Add New..." → "Project".
4. Importar el repo recién creado. Vercel detecta automáticamente que es Next.js.
5. **Antes de darle Deploy**, expandir **Environment Variables** y agregar:
   - `NEXT_PUBLIC_SUPABASE_URL` = (la misma URL de Supabase)
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = (la misma anon key)
6. Click en "Deploy". Tarda ~1-2 minutos.

Vercel te da una URL `*.vercel.app`. Cada push a `main` redeploya automáticamente.

### Opción B: vía CLI

```bash
npm install -g vercel
vercel login
cd C:\Users\Usuario\OneDrive\Desktop\CLAUDIO\jaleo
vercel               # primera vez: te pide settings
# Después de configurar:
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
vercel --prod        # deploy a producción
```

## 6. Dominio propio (opcional)

En Vercel, dentro del proyecto: **Settings → Domains → Add**. Pegás un dominio que tengas (ej. `cotizador.jaleomaderas.com.uy`) y Vercel te dice qué CNAME agregar en tu registrador.

---

## Cómo cambiar precios en producción

1. Supabase Dashboard → Table Editor → `products`.
2. Editar la celda → Enter.
3. La app pública refresca automáticamente al pasar el `revalidate` (60s por default).

Si querés que un cambio aparezca al instante: en Vercel, **Deployments → ⋯ → Redeploy** (sin rebuild) lo refresca de una.

## Cómo agregar productos nuevos

Hoy: por ahora insertarlos a mano vía SQL Editor o Table Editor en Supabase. Cuando armemos el panel admin (fase 2), va a haber un formulario para crear/editar productos desde la app misma.

## Troubleshooting

- **"products vacío" en consola**: ¿Corriste el SQL del paso 2? Verificá en Table Editor que existan filas.
- **Datos viejos**: el cache de `revalidate=60` puede darte hasta 60s de delay. Para invalidar al instante en prod, redeploy desde Vercel.
- **Errores de CORS o 401**: revisá que estés usando la `anon` key (no `service_role`) y que la policy de RLS `products: anyone can read` esté activa (Auth → Policies en Supabase).
- **Vercel falla en el build**: si pasaste `next build` localmente sin errores, el problema más común son env vars faltantes en Vercel.
