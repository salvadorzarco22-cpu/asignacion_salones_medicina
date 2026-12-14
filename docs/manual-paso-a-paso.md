# Manual paso a paso · Asignación de Salones (Facultad de Medicina)

Esta guía explica de forma sencilla cómo usar la aplicación día a día para capturar, revisar, compartir e imprimir los horarios de los salones.

---

## 1. Cómo abrir la aplicación
1. Abre la carpeta **`asignacion_salones_medicina`**.
2. Haz **doble clic** en el archivo **`APLICACION-SALONES.html`**.
3. Se abrirá automáticamente en **Google Chrome** o **Microsoft Edge** (no necesita internet ni instalar programas).

> **Importante:** Si vas a pasarle el programa a otra computadora por primera vez, debes compartir **toda la carpeta `asignacion_salones_medicina`** (por ejemplo en un `.zip` o USB), nunca el archivo `APLICACION-SALONES.html` suelto. Una vez que ambas computadoras tienen la carpeta, en el trabajo diario **solo se envían el archivo `.json`**.

---

## 2. Cómo funcionan los botones de archivos y versiones (`.json`)

Todos los horarios que capturas se guardan en un archivo de datos **`.json`** (por ejemplo, `asignacion-2027-A.json`).

### A) `Abrir archivo (.json)`
Sirve para **cargar un horario existente** (por ejemplo, el archivo de ejemplo `datos/ejemplo-2027-A.json` o el archivo que te acaba de mandar la otra secretaria).
1. Haz clic en **Abrir archivo (.json)** en la barra superior.
2. Si tenías cambios sin guardar en pantalla, el sistema te preguntará si deseas continuar para no perderlos por accidente.
3. Selecciona el archivo `.json` en tu computadora y haz clic en **Abrir**.
4. La aplicación valida el archivo, carga todas las clases, actualiza la **Versión** en la barra superior y deja el estado en **`Sin cambios pendientes`**.

### B) `Guardar archivo (.json)`
Sirve para **descargar y respaldar tu trabajo actual** manteniendo el mismo nombre de versión que estás editando.
1. Haz clic en **Guardar archivo (.json)**.
2. Guarda el archivo dentro de la carpeta **`ARCHIVO/`** (dentro de `asignacion_salones_medicina`) con el nombre `asignacion-<version>.json` (por ejemplo: `asignacion-2027-A.json`).
3. El indicador superior cambiará a verde (**`Sin cambios pendientes`**).

> **Consejo práctico en Windows (para guardar directo en `ARCHIVO/`):** Por defecto, Chrome y Edge guardan las descargas en `Descargas`. Para guardar directo dentro de **`ARCHIVO/`**, activa una sola vez en tu navegador:
> - **Chrome:** Configuración → *Descargas* → activa **"Preguntar dónde guardar cada archivo antes de descargarlo"**.
> - **Edge:** Configuración → *Descargas* → activa **"Preguntar qué hacer con cada descarga"** (o **"Preguntar dónde guardar cada archivo"**).
>
> Así, al guardar o crear una nueva versión, Windows te dejará elegir directamente la carpeta **`ARCHIVO/`**.

### C) `Guardar copia como nueva versión`
Sirve para **conservar intacta la versión anterior y crear una nueva** con todos los horarios actuales (ideal cuando una secretaria termina su parte y quiere generar el siguiente corte, o cuando harán cambios de prueba).
1. Haz clic en **Guardar copia como nueva versión**.
2. Se abrirá una ventana donde el sistema te sugiere automáticamente el siguiente número:
   - Si estabas en `2027-A`, sugerirá **`2027-A-2`**.
   - Si estabas en `2027-A-2`, sugerirá **`2027-A-3`**.
   - También puedes escribir otro nombre, por ejemplo **`2027-B`** o **`2027-A-rev2`**.
3. Opcionalmente escribe quién editó en **Responsable / Secretaría** (ej. `Secretaría 1`).
4. Haz clic en **Aceptar**: se descargará el nuevo archivo (ej. `asignacion-2027-A-2.json`) y la pantalla quedará trabajando ya sobre esa nueva versión.

### D) `Nueva versión`
Sirve para **empezar un semestre desde cero** con todos los salones vacíos. Te pedirá el nombre de la nueva versión (ej. `2027-B`) y limpiará la cuadrícula para comenzar a capturar.

---

## 3. Flujo recomendado entre dos secretarias
1. **Secretaria 1** abre `APLICACION-SALONES.html`, carga el archivo `.json` actual (o inicia una versión), captura o modifica horarios y al terminar hace clic en **Guardar copia como nueva versión** (ej. `asignacion-2027-A-2.json`).
2. **Secretaria 1** envía ese archivo `asignacion-2027-A-2.json` por correo, WhatsApp o carpeta compartida a la **Secretaria 2**.
3. **Secretaria 2** abre `APLICACION-SALONES.html` en su computadora, hace clic en **Abrir archivo (.json)** y selecciona `asignacion-2027-A-2.json`.
4. **Secretaria 2** continúa asignando salones y al terminar guarda su archivo (ej. `asignacion-2027-A-3.json`).

---

## 4. Cómo asignar clases paso a paso

### Paso 1: Elegir un salón en el Mapa
1. En la pestaña **Mapa de Salones**, verás el plano completo de Edificio B (Planta Baja, Primer Piso, Segundo Piso) y Edificio C.
2. Puedes usar **Buscar salón** (ej. `Aula 9`, `Digital`, `Auditorio`) o el filtro **Piso / Edificio** para localizar rápido un espacio.
3. Pasa el cursor sobre cualquier salón para ver en el recuadro flotante cuántas clases tiene, sus horas semanales, licenciaturas y su **Foro** (`Foro pequeño`, `Foro mediano` o `Foro grande` en rojo).
4. **Haz clic** sobre el salón que deseas editar; se abrirá automáticamente la pestaña **Horario por Salón**.

### Paso 2: Capturar una clase en el Horario por Salón
1. En la parte superior verás el nombre del salón, su piso y su etiqueta roja de **Foro** (`FORO PEQUEÑO`, `FORO MEDIANO`, `FORO GRANDE`).
2. Si necesitas capturar bloques de media hora (ej. `08:30` a `10:00`), cambia el selector **Bloques** de `1 hora` a `30 minutos`.
3. Haz clic directamente sobre una **celda vacía** del día y hora deseados (o en el botón **+ Agregar clase**).
4. Completa los campos del formulario:
   - **Salón** y **Día** (`Lunes` a `Sábado`).
   - **Hora de inicio** y **Hora de fin** (entre `07:00` y `19:00`).
   - **Materia**, **Maestro** y **Grupo** (al escribir, el autocompletado te sugerirá materias, maestros y grupos que ya hayas capturado antes).
   - **Licenciatura** (asigna color y etiqueta automáticos):
     - **Médico Cirujano (`MED`)**: Oro UAEMex
     - **Nutrición (`NUT`)**: Verde
     - **Bioingeniería Médica (`BIO`)**: Azul
5. Haz clic en **Guardar clase**.

### Paso 3: Entender las validaciones automáticas
- **Choque en el mismo salón (Alerta roja — NO permite guardar):** Si el salón ya tiene una clase en ese día y horario, el sistema bloquea el guardado para evitar encimar dos grupos en el mismo aula.
- **Choque de maestro o de grupo en otro salón (Alerta amarilla — SÍ avisa):** Si ese maestro o ese grupo ya tiene clase a esa hora en *otro* salón, aparecerá una alerta amarilla indicando el salón y horario en conflicto. Si realmente deseas conservar esa asignación excepcional, marca la casilla de confirmación antes de guardar.

### Paso 4: Editar o eliminar una clase
1. En el horario del salón, haz clic sobre cualquier bloque de clase ya capturado.
2. Modifica los datos y presiona **Guardar clase**, o presiona **Eliminar clase** (pedirá confirmación).

---

## 5. Consultar todo en la Vista General
1. Haz clic en la pestaña **Vista General**.
2. Arriba verás el resumen de clases totales, salones ocupados y conteo por licenciatura (`MED`, `NUT`, `BIO`).
3. Usa los filtros por **Salón**, **Día**, **Licenciatura**, **Maestro** o **Materia** para encontrar rápidamente cualquier clase.
4. En la columna **Acciones** puedes hacer clic en **Ver salón** para ir al horario completo de ese aula o en **Editar** para modificar la clase al instante.

---

## 6. Cómo imprimir o guardar en PDF para las puertas de las aulas
1. **Para imprimir un solo salón:**
   - Selecciona el salón deseado en el mapa o en **Horario por Salón**.
   - Haz clic en **Imprimir hoja de horarios** en la barra superior.
2. **Para imprimir todos los salones (1 salón por página):**
   - Haz clic en **Imprimir todas las hojas** en la barra superior.
3. **Configuración recomendada en el cuadro de impresión de Chrome / Edge:**
   - **Destino:** Tu impresora o **Guardar como PDF**.
   - **Diseño / Orientación:** **Vertical** (ya viene configurado automáticamente).
   - **Tamaño de papel:** **Carta (Letter)**.
   - **Escala:** **Predeterminada (100%)**.
   - **Opciones:** Activa **Gráficos de fondo** para que salgan los recuadros de color (`MED`, `NUT`, `BIO`) y el resaltado rojo del **Foro**.

---

## 7. Respaldo temporal y aviso al cerrar
- Cada cambio que realizas se guarda automáticamente de forma temporal en la memoria del navegador (`localStorage`). Si cierras por error o recargas la página, al abrir `APLICACION-SALONES.html` de nuevo en esa misma computadora recuperarás tu avance con un aviso azul arriba.
- Si intentas cerrar la pestaña teniendo **`Cambios sin guardar en archivo`**, el navegador te mostrará una advertencia para recordarte descargar tu `.json`.
- **Recuerda:** el respaldo en el navegador es solo local; para pasarlo a otra computadora siempre debes descargar el archivo `.json`.
