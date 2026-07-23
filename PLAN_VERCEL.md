# Plan: Publicar Checklist Mantenciones en Vercel

## Resumen
Tu archivo `app_informes_mantenci_n.tsx` es un componente React completo con Tailwind CSS, lucide-react e html2pdf.js. Para publicarlo en Vercel necesitas crear un proyecto Next.js alrededor de él.

---

## Paso 1: Crear proyecto Next.js
```bash
npx create-next-app@latest check-list-mantenciones --typescript --tailwind --eslint --app --src-dir --no-import-alias
```

## Paso 2: Instalar dependencias
```bash
cd check-list-mantenciones
npm install lucide-react
```
*(html2pdf.js se carga por CDN, no necesita instalación)*

## Paso 3: Reemplazar el componente principal
- Copiar tu archivo `app_informes_mantenci_n.tsx` como `src/app/page.tsx`
- La función `App` debe ser la exportación default de la página

## Paso 4: Verificar configuración
- `tailwind.config.ts` debe incluir los paths correctos (Next.js lo hace automáticamente)
- `next.config.ts` sin cambios especiales necesarios

## Paso 5: Probar localmente
```bash
npm run dev
```

## Paso 6: Subir a GitHub
```bash
git init
git add .
git commit -m "Checklist MP 87 puntos"
git remote add origin <tu-repo-url>
git push -u origin main
```

## Paso 7: Desplegar en Vercel
1. Ir a [vercel.com](https://vercel.com) → Importar repositorio
2. Seleccionar el repo de GitHub
3. Framework: **Next.js** (detectado automáticamente)
4. Click **Deploy**
5. Vercel genera una URL pública (ej: `check-list-mantenciones.vercel.app`)

---

## Notas Técnicas
- **Framework**: Next.js 14+ con App Router
- **Styling**: Tailwind CSS (configurado automáticamente por create-next-app)
- **Iconos**: lucide-react (instalado vía npm)
- **PDF**: html2pdf.js (cargado dinámicamente por CDN en useEffect)
- **Componente principal**: `src/app/page.tsx` (reemplaza el default)
