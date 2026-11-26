# web-afc
Sitio web de la Asociación de fotógrafos de Cañete - FESTIVAL ENFOCOSUR 2026

## Gestión fotográfica

Las fotografías del sitio serán seleccionadas y preparadas manualmente por la asociación con FOTOPRINT. Los originales y el archivo fotográfico completo se conservarán bajo administración institucional, fuera del repositorio. GitHub contendrá únicamente las fotografías seleccionadas y preparadas para publicar; no se utilizará como respaldo general del archivo.

La asociación decidirá la resolución, calidad y formato de cada imagen según su uso. Las fotografías destacadas de ENFOCOSUR podrán publicarse con alta calidad y compresión adecuada; las imágenes documentales, institucionales y los retratos podrán utilizar resoluciones más moderadas. Se podrán incorporar WebP, JPG, JPEG, PNG y AVIF.

WEB AFC no detectará originales ni generará, convertirá o duplicará fotografías automáticamente. Al implementar las galerías, estas deberán mostrar las imágenes de forma adaptable a dispositivos móviles, con ampliación cuando corresponda y carga eficiente.

Cada fotografía publicada deberá conservar su autoría o crédito fotográfico, título, descripción y texto alternativo.

## Configuración técnica

El sitio se genera con Astro y TypeScript como un sitio estático. Requiere Node.js 22.23.4 o superior y pnpm 11.25.0, fijado en `package.json` y en `pnpm-lock.yaml`.

### Preparar Windows 11

1. Instala Node.js 24 LTS desde [nodejs.org](https://nodejs.org/). En una ventana nueva de PowerShell, confirma que está disponible:

   ```powershell
   node --version
   npm --version
   ```

2. Instala la versión de pnpm usada por este proyecto:

   ```powershell
   npm install --global pnpm@11.25.0
   ```

3. Abre PowerShell en la carpeta del repositorio y descarga las dependencias declaradas en el lockfile:

   ```powershell
   pnpm install --frozen-lockfile
   ```

### Desarrollo y compilación local

Desde la raíz del repositorio:

```powershell
pnpm dev
```

Abre la dirección local que muestra Astro en la terminal (con la configuración actual: `http://localhost:4321/web-afc/`). Para validar los tipos y los esquemas de contenido:

```powershell
pnpm run check
```

Para comprobar la compilación estática:

```powershell
pnpm run build
```

Si termina correctamente, Astro genera el sitio en `dist/`. Se puede previsualizar esa compilación con `pnpm preview`; este paso también es local y no publica el sitio.

## GitHub Pages

`astro.config.mjs` usa `https://afccanete.github.io` como `site` y `/web-afc` como `base`, que corresponde al prefijo público `/web-afc/` para el repositorio institucional `afccanete/web-afc`. Los enlaces internos que se implementen deberán respetar la base de Astro.

El workflow `.github/workflows/build.yml` instala las dependencias, comprueba tipos y esquemas y compila el sitio en las solicitudes de cambio y al actualizar `main`. Solo tiene permiso de lectura del repositorio: no carga artefactos de Pages ni ejecuta un despliegue.

Cuando se configure un dominio propio, se podrá definir `AFC_SITE_URL` con la URL HTTPS del dominio y `AFC_SITE_BASE` vacío en el entorno de compilación; con `AFC_SITE_BASE` vacío, Astro omitirá la base `/web-afc`. La configuración de DNS, el dominio en GitHub Pages y cualquier workflow de publicación quedan para una etapa posterior autorizada.
