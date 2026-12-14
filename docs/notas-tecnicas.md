# Notas técnicas · Asignación de Salones (Facultad de Medicina)

## 1. Cómo entregar y usar la aplicación (para las secretarias)
1. Copia la carpeta completa `asignacion_salones_medicina/` en una memoria USB o carpeta compartida.
2. En cada computadora con Windows, abre la carpeta y haz **doble clic en `APLICACION-SALONES.html`** (se abrirá en Google Chrome o Microsoft Edge sin necesidad de internet ni programas adicionales).
3. Para continuar el trabajo de otra computadora:
   - Haz clic en **Abrir archivo (.json)** y selecciona el archivo más reciente (por ejemplo `asignacion-2027-A.json`).
   - Captura o modifica los horarios.
   - Al terminar, haz clic en **Guardar archivo (.json)** (o **Guardar copia como nueva versión** si deseas conservar la versión anterior) y envía ese archivo `.json` a la otra secretaria.
4. Para imprimir o generar PDF:
   - **Imprimir hoja de horarios**: imprime únicamente el salón seleccionado en 1 hoja tamaño carta vertical.
   - **Imprimir todas las hojas**: genera un documento con todos los salones (1 salón por página). En el cuadro de impresión de Chrome/Edge puedes elegir **Guardar como PDF**.

> **Importante:** Cada navegador guarda un respaldo temporal automático en `localStorage`, pero el respaldo definitivo para compartir entre computadoras siempre es el archivo `.json` descargado.

---

## 2. Cómo cambiar el logo institucional
Reemplaza el archivo `assets/logo-facultad.png` por el escudo oficial de la Facultad de Medicina conservando exactamente ese nombre (`logo-facultad.png`).

---

## 3. Cómo actualizar el plano SVG (`salones.svg`)
El plano de `salones.svg` ya está integrado dentro de `js/mapa-svg.js` (y guardado como referencia en `assets/plano-editable.svg`).

Si en el futuro agregas o cambias salones en tu plano SVG:
1. Abre `js/config.js` y verifica o agrega el salón en el arreglo `SALONES` con su `id` único (por ejemplo `aula-29`).
2. Abre `js/mapa-svg.js` y ubica la constante `PLANTILLA_PLANO_SVG` (entre las líneas marcadas con `/* === INICIO DEL CONTENIDO SVG DE salones.svg === */` y `/* === FIN DEL CONTENIDO SVG DE salones.svg === */`).
3. Pega el nuevo `<svg ...>...</svg>` (sin etiquetas `<metadata>` pesadas si no las necesitas) y envuelve cada salón clicable en un grupo `<g>` con estos atributos:
   ```xml
   <g class="salon-interactivo"
      id="salon-aula-29"
      data-salon-id="aula-29"
      data-piso="Edificio C"
      data-bx="939"
      data-by="900"
      data-bw="106"
      tabindex="0"
      role="button"
      aria-label="Aula 29">
     <!-- Contenido visual del salón; agrega class="salon-marco" al <rect> principal -->
   </g>
   ```
   Los atributos `data-bx`, `data-by` y `data-bw` indican la coordenada X, Y y ancho del salón para colocar automáticamente la insignia con el número de clases y los puntos de color por licenciatura.
