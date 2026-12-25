# PreparaT

App para practicar exámenes de forma sencilla desde el celular. El estudiante elige **país → prueba → área → tema**, responde preguntas de selección múltiple, recibe una explicación en cada una, ve su puntaje y repasa las que falló. Se puede instalar en el celular y funciona sin internet.

> **Nombre e ícono:** la app se llama **PreparaT**. En la pantalla de inicio se muestra el logo (`logo.svg`). Los íconos redondos (`icon-redondo-192.png` y `icon-redondo-512.png`) se usan como favicon y como íconos normales de la app; `icon-512.png` es el ícono adaptable (maskable) para Android.

**Contenido de hoy (edición `preparat-v2`):** 6 países, 10 pruebas, **220 preguntas originales** de selección múltiple con explicación y **3 ejercicios de escritura** con lista de autoevaluación.

| País | Prueba | Áreas (preguntas) |
|---|---|---|
| Colombia | Saber 3° | Lenguaje (5), Matemáticas (5) |
| Colombia | Saber 5° | Lenguaje (5), Matemáticas (5), Ciencias Naturales (5), Competencias Ciudadanas (5) |
| Colombia | Saber 9° | Lenguaje (5), Matemáticas (5), Ciencias Naturales (5), Competencias Ciudadanas (5) |
| Colombia | Saber 11 | Matemáticas (20), Lectura Crítica (5), Sociales y Ciudadanas (5), Ciencias Naturales (5), Inglés (5) |
| Colombia | Saber TyT | Razonamiento Cuantitativo (5), Lectura Crítica (5), Competencias Ciudadanas (5), Comunicación Escrita (ejercicio), Inglés (5) |
| Colombia | Saber Pro | Razonamiento Cuantitativo (5), Lectura Crítica (5), Competencias Ciudadanas (5), Comunicación Escrita (ejercicio), Inglés (5) |
| Chile | PAES | Competencia Lectora (5), Matemática 1 (5), Matemática 2 (5), Ciencias (5), Historia y Ciencias Sociales (5) |
| México | EXANI-II | Comprensión Lectora (5), Redacción Indirecta (5), Pensamiento Matemático (5) |
| Brasil | ENEM | Lenguajes (5), Ciencias Humanas (5), Ciencias de la Naturaleza (5), Matemáticas (5), Redacción (ejercicio) |
| España | PAU | Lengua Castellana (5), Historia (5), Lengua Extranjera (5), Materias de Modalidad (5) |
| Estados Unidos | SAT | Reading and Writing (5), Math (5) |

Cada área tiene sus propios **temas** (3 o 4, según la prueba) y se puede practicar **"Practicar todo"** o **tema por tema**. Las preguntas siguen la estructura oficial de cada examen (verificada en las páginas de ICFES, DEMRE, CENEVAL, INEP y College Board), adaptada al nivel de cada prueba:

- **Colombia:** Saber 3°, 5° y 9° usan los componentes de Lenguaje (semántico, sintáctico, pragmático) y de Matemáticas (numérico, geométrico, aleatorio); en 5° y 9° se agregan las competencias de Ciencias Naturales y Ciudadanas. Saber 11 conserva sus 5 áreas y sus 40 preguntas. Saber TyT y Saber Pro tienen los 5 módulos oficiales.
- **Chile (PAES):** las 5 pruebas oficiales, con los ejes de Matemática 1 y 2, Ciencias (Biología, Física y Química) e Historia y Ciencias Sociales (Historia, Formación ciudadana, Economía y sociedad).
- **México (EXANI-II):** las 3 áreas transversales oficiales. Como en el examen real, cada pregunta tiene **3 opciones (A, B y C)**.
- **Brasil (ENEM):** las 4 áreas de selección múltiple y la Redacción. Las preguntas van en **portugués** (como en el ENEM) y la explicación en español.
- **España (PAU):** las materias comunes (Lengua Castellana, Historia y Lengua Extranjera, en inglés) y una muestra de materias de modalidad (Matemáticas II, Historia de la Filosofía y Biología).
- **Estados Unidos (SAT):** Reading and Writing (con sus 4 dominios oficiales) y Math (Álgebra, Advanced Math, Problem-Solving and Data Analysis, Geometry and Trigonometry). Las preguntas van en **inglés** y la explicación en español.

Las preguntas son originales de práctica (no son exámenes oficiales) y son una **muestra de 5 por área** para estudiar por temas, no un examen completo de la duración real.

**Áreas de escritura:** Comunicación Escrita (Saber TyT y Saber Pro) y Redacción (ENEM) no tienen preguntas de selección múltiple. Al entrar, eliges el ejercicio, lees la consigna, escribes tu texto en un cuadro (se guarda como borrador en el dispositivo), pulsas **"Terminar y autoevaluar"** y marcas una **lista de autoevaluación** con los criterios de una buena escritura. La app te muestra cuántos criterios cumples y puedes volver a tu texto para mejorarlo.

---

## 1. Qué hay en esta carpeta

| Archivo o carpeta | Para qué sirve |
|---|---|
| `index.html` | El esqueleto de la página (las pantallas). |
| `estilos.css` | Los colores, tamaños y la apariencia. |
| `app.js` | El cerebro: muestra país → prueba → área → tema, corrige, cuenta el puntaje, arma el repaso y maneja la pantalla de escritura. |
| `datos.js` | **El catálogo:** qué países, pruebas, áreas y temas se pueden elegir y en qué orden. |
| `preguntas.js` | **Las 220 preguntas y los 3 ejercicios de escritura.** Aquí se agregan o cambian preguntas para cualquier país, prueba, área o tema. |
| `manifest.json` | La ficha de la app (nombre, ícono, colores) para que el celular la instale. |
| `sw.js` | La memoria sin internet: guarda una copia de la app en el dispositivo. |
| `logo.svg` | El logo de PreparaT que se muestra en la pantalla de inicio. |
| `iconos/` | Los íconos de la app: los redondos (`icon-redondo-192.png`, `icon-redondo-512.png`), el maskable (`icon-512.png`) y el de iPhone/iPad (`apple-touch-icon.png`). |
| `README.md` | Este archivo con las instrucciones. |

**Regla fácil de recordar:** `datos.js` dice *qué opciones existen* (incluidos los temas de cada área) y `preguntas.js` dice *qué preguntas y ejercicios hay*. La app desbloquea sola las opciones:

- Un **tema** se desbloquea si al menos 1 pregunta de esa área tiene ese `tema`, o si el tema tiene un ejercicio de escritura en `EJERCICIOS_ESCRITURA`.
- Un **área** se desbloquea si al menos uno de sus temas tiene preguntas o un ejercicio de escritura.
- Una **prueba** se desbloquea si al menos una de sus áreas tiene preguntas o un ejercicio de escritura.
- Un **país** se desbloquea si al menos una de sus pruebas tiene preguntas o un ejercicio de escritura.

Lo que no tenga contenido aparece en "Próximamente" y no se puede abrir. Si un área tiene preguntas pero algún tema no, ese tema aparece deshabilitado con "Próximamente" dentro de la pantalla de temas. Las áreas de escritura se marcan en `datos.js` con `tipo: "escritura"` y su contenido va en `EJERCICIOS_ESCRITURA` (al final de `preguntas.js`).

---

## 2. Cómo probarla en tu computador

La app se debe abrir con un pequeño "servidor local" para que el navegador la trate como si estuviera publicada. Tranquilo: es un solo comando.

### Paso 1: abrir una terminal en esta carpeta

1. Abre el Explorador de archivos en `C:\Users\sanx\Desktop\app-icfes`.
2. Haz clic en la barra de direcciones de arriba (donde aparece la ruta de la carpeta), escribe `powershell` y pulsa Enter.

Se abre una ventana (PowerShell) que ya está ubicada en la carpeta.

### Paso 2: encender el servidor local

Escribe esto y pulsa Enter:

```
python -m http.server 8000
```

Debe aparecer un mensaje parecido a `Serving HTTP on 0.0.0.0 port 8000`. **Deja esa ventana abierta** mientras pruebas la app.

### Paso 3: abrir la app en el navegador

Abre Chrome o Edge y escribe en la barra de direcciones:

```
http://localhost:8000
```

Prueba este recorrido completo:

1. Pulsa **Empezar práctica**.
2. En **Paso 1 de 4** elige un país: **Colombia, Chile, México, Brasil, España o Estados Unidos**. Los seis están disponibles.
3. En **Paso 2 de 4** elige una prueba. En Colombia están **Saber 3°, Saber 5°, Saber 9°, Saber 11, Saber TyT y Saber Pro**; en los demás países, PAES, EXANI-II, ENEM, PAU y SAT. Cada tarjeta dice cuántas áreas, preguntas y ejercicios de escritura tiene.
4. En **Paso 3 de 4** elige un área. Cada tarjeta dice cuántas preguntas y temas tiene; si ya practicaste, muestra tu mejor puntaje del área.
5. En **Paso 4 de 4** elige **Practicar todo** o un tema específico. Por ejemplo, en Saber 11 · Matemáticas puedes elegir Álgebra y cálculo, Geometría o Estadística; en PAES · Ciencias, Biología, Física o Química. "Practicar todo" usa todas las preguntas del área.
6. En cada pregunta elige una opción y pulsa **Comprobar respuesta**. Revisa que muestre si acertaste o fallaste, cuál era la correcta y la explicación. En las áreas de lectura verás el texto antes de la pregunta.
7. Al final mira tu puntaje, el porcentaje, tu mejor puntaje y la lista de preguntas falladas (en una práctica por tema, la numeración empieza en 1 dentro de ese tema).
8. Pulsa **Repasar las falladas** y responde solo esas. El repaso no cambia tu mejor puntaje.
9. Vuelve con **← Temas** (o **Volver al inicio**). En la pantalla de temas verás el mejor puntaje de "Practicar todo" y el de cada tema; al volver a **← Áreas**, la tarjeta del área muestra el mejor puntaje de "Practicar todo".
10. **Prueba la escritura:** ve a **Colombia · Saber TyT · Comunicación Escrita** (o Saber Pro · Comunicación Escrita, o Brasil · ENEM · Redacción). Elige el ejercicio, lee la consigna, escribe al menos 20 palabras y pulsa **Terminar y autoevaluar**. Marca los criterios que ya cumples, prueba **Volver a mi texto**, y verifica que al salir y volver a entrar tu borrador sigue guardado. Con **Terminar** o **← Temas** vuelves a la lista de ejercicios.
11. Prueba los botones **atrás** de cada pantalla: Países → Inicio, Pruebas → Países, Áreas → Pruebas, Temas → Áreas, Escritura → Temas, Práctica → Temas (pide confirmación si ya empezaste a responder) y Resultado → Temas.

**Para verla como en un celular:** en Chrome o Edge pulsa `F12`, luego el ícono de celular (o `Ctrl + Shift + M`) y elige un modelo.

### Paso 4: probar el modo sin internet

1. Con la app abierta, pulsa `F12` y entra a la pestaña **Network** (Red).
2. En la lista desplegable que dice **No throttling** elige **Offline** (Sin conexión).
3. Recarga la página con `F5`. La app debe seguir funcionando igual.
4. Al terminar, vuelve a poner **No throttling** para que todo siga normal.

También puedes probarlo así: responde una pregunta, apaga el servidor en la ventana de PowerShell con `Ctrl + C`, recarga la página con `F5` y verás que la app sigue funcionando.

> **Nota:** si haces doble clic en `index.html` la app se abre, pero el modo sin internet y la instalación solo funcionan con `http://localhost:8000` o con una dirección `https://` (como la de Netlify).

### Para apagar el servidor

En la ventana de PowerShell pulsa `Ctrl + C` (o cierra la ventana).

---

## 3. Cómo agregar o cambiar preguntas

Todas las preguntas viven en `preguntas.js`, organizadas por una clave con la forma `"pais/prueba/area"`. Por ejemplo:

```
"colombia/saber11/matematicas": [
  { ...pregunta 1... },
  { ...pregunta 2... }
],
```

Cada pregunta pertenece a un **tema** del área. Los ids de los temas están en `datos.js`, dentro de la lista `temas` del área correspondiente (por ejemplo: `algebra`, `geometria`, `estadistica` para Matemáticas de Saber 11).

### Para agregar preguntas a un área y un tema que ya existen (por ejemplo, más Matemáticas de Álgebra)

1. Haz clic derecho sobre `preguntas.js` → **Abrir con** → **Bloc de notas**.
2. Busca la clave `"colombia/saber11/matematicas"` y copia un bloque completo, desde `{` hasta `},` (incluida la coma).
3. Pégalo antes del `]` que cierra esa lista y edita los textos:

```
  {
    tema: "algebra",
    habilidad: "Porcentajes",
    dificultad: "Fácil",
    pregunta: "Aquí va el enunciado de la pregunta.",
    opciones: ["Opción A", "Opción B", "Opción C", "Opción D"],
    correcta: 2,
    explicacion: "Aquí va la explicación paso a paso."
  },
```

- `tema` es el **id** de un tema que ya exista en `datos.js` para esa área (sin espacios ni tildes).
- `habilidad` es el texto corto que se muestra como etiqueta junto al tema (por ejemplo "Porcentajes").
- `opciones` debe tener **4 respuestas** (o **3** si es una pregunta de México · EXANI-II, donde el examen oficial usa A, B y C).
- `correcta` indica cuál es la buena: **0 = A**, **1 = B**, **2 = C**, **3 = D**. En el ejemplo, `2` es la opción C.
- `dificultad` puede ser `"Fácil"`, `"Medio"` o `"Difícil"`.
- `texto` es **opcional**: se usa para el texto de lectura que aparece antes de la pregunta (mira una pregunta de Lectura Crítica o de Inglés como ejemplo). Para separar párrafos usa `\n` dentro de las comillas.
- `tabla` es **opcional**: si la pregunta necesita una tabla (mira la pregunta 13 de Matemáticas como ejemplo).
- Después de guardar, recarga la página. Si hay algún error, la app te mostrará un aviso que dice el país, la prueba, el área y el número de pregunta con el problema.
- El número total de preguntas y los temas disponibles se actualizan solos en la app.

### Para agregar un tema nuevo (por ejemplo, Probabilidad dentro de Matemáticas)

1. En `datos.js`, busca el área dentro de Saber 11 y agrega el tema a su lista `temas`:

```
{ id: "probabilidad", nombre: "Probabilidad" },
```

2. En `preguntas.js`, escribe `tema: "probabilidad"` en las preguntas que pertenezcan a ese tema.
3. Guarda y recarga. La tarjeta del tema aparecerá sola en la pantalla de temas (si todavía no tiene preguntas, aparecerá deshabilitada con "Próximamente"). No hay que tocar `app.js` ni `index.html`.

### Para desbloquear otra área (por ejemplo, Colombia · Saber 11 · Filosofía)

1. Si el área no existe en `AREAS` dentro de `datos.js`, agrégala con su nombre y su sigla.
2. En `datos.js`, agrega el área a la prueba con sus temas. Por ejemplo:

```
{
  id: "filosofia",
  temas: [
    { id: "epistemologia", nombre: "Epistemología" },
    { id: "etica", nombre: "Ética" }
  ]
},
```

3. En `preguntas.js`, crea una lista nueva antes del último `};` con la clave `"colombia/saber11/filosofia"` y al menos una pregunta con un `tema` de los anteriores. No olvides la coma después de la lista anterior.
4. Guarda y recarga. La tarjeta del área dejará de decir "Próximamente" y mostrará "N preguntas · N temas".

### Para agregar o cambiar un ejercicio de escritura

Los ejercicios de escritura están al final de `preguntas.js`, dentro de `EJERCICIOS_ESCRITURA`. Cada uno se guarda con la clave `"pais/prueba/area/tema"` (por ejemplo `"colombia/sabertyt/comunicacion-escrita/ejercicio"`) y tiene esta forma:

```
"colombia/sabertyt/comunicacion-escrita/ejercicio": {
  titulo: "Título del ejercicio",
  genero: "Carta formal",                 // opcional
  consigna: "Lo que el estudiante debe escribir.",
  minPalabras: 150,
  maxPalabras: 250,
  tiempoSugerido: "35 minutos",           // opcional
  recomendaciones: ["Consejo 1", "Consejo 2"],   // opcional
  criterios: [
    { id: "proposito", texto: "Criterio 1", ayuda: "Explicación opcional" },
    { id: "estructura", texto: "Criterio 2" },
    { id: "lenguaje", texto: "Criterio 3" }
  ]
},
```

- El área debe estar marcada en `datos.js` con `tipo: "escritura"` (como Comunicación Escrita y Redacción) y **no** debe tener preguntas en `BANCO_PREGUNTAS`.
- Cada tema del área de escritura necesita su ejercicio. La app revisa que existan todos (al menos 3 criterios por ejercicio) y avisa si falta alguno.
- La clave del borrador se guarda en el dispositivo como `preparaT:borrador:pais/prueba/area/tema`.

### Para desbloquear una prueba o un país que ya aparecen en la lista

- **Prueba** (por ejemplo una prueba nueva de Chile): en `datos.js`, agrega a su lista `areas` las áreas que tendrá, cada una con sus `temas` (como en el ejemplo de Filosofía). Luego crea las listas de preguntas en `preguntas.js` con las claves `"chile/paes/matematicas"`, etc., y el `tema` correspondiente en cada pregunta.
- **Área nueva** (por ejemplo `fisica`): primero agrégala en `AREAS` dentro de `datos.js`, después escríbela con sus temas en la prueba y por último crea su lista de preguntas en `preguntas.js`.
- **País nuevo** (por ejemplo Perú): copia un bloque de país en `CATALOGO` dentro de `datos.js` y cámbiale `id`, `nombre`, `sigla` y `pruebas`.
- **Prueba nueva** dentro de un país: copia un bloque de prueba dentro de `pruebas` y cámbiale `id`, `nombre`, `sigla` y `areas`.

Los **ids** (`colombia`, `saber11`, `matematicas`, `algebra`...) deben escribirse exactamente igual en `datos.js` y en `preguntas.js`. El archivo `datos.js` tiene al inicio un resumen de estas instrucciones, y `preguntas.js` también explica los campos de cada pregunta y de cada ejercicio de escritura.

**Importante cuando cambies preguntas, el catálogo o la app:** abre `sw.js` con el Bloc de notas y sube la línea de versión, por ejemplo de `const VERSION = "preparat-v2";` a `const VERSION = "preparat-v3";`. Piensa en ese número como la "edición" de la app: si no lo cambias, los celulares que ya la tienen instalada seguirán mostrando la versión anterior.

---

## 4. Cómo publicarla gratis (Netlify Drop)

Netlify es un servicio gratuito que guarda tu app en internet y te da un enlace `https://`. Ese enlace es el que abrirás en el celular. No necesitas saber programar ni usar comandos.

1. Abre Chrome y entra a: `https://app.netlify.com/drop`
2. Si te pide iniciar sesión o crear cuenta, hazlo con tu cuenta de Google o con un correo. Es gratis.
3. En la página verás una zona que dice **Drag and drop your site folder here** (arrastra y suelta aquí la carpeta de tu sitio).
4. Arrastra desde el Escritorio la **carpeta `app-icfes`** completa y suéltala en esa zona.
5. Espera unos segundos. Netlify te mostrará un enlace parecido a `https://nombre-aleatorio.netlify.app`. **Ese es el enlace de tu app.**
6. Opcional: dentro del sitio, en **Site configuration** → **Change site name**, puedes cambiar el nombre por uno más bonito, por ejemplo `practica-tu-examen-tunombre`.

### Cómo actualizarla cuando agregues preguntas

1. Recuerda subir el número de `VERSION` en `sw.js` (por ejemplo de `preparat-v1` a `preparat-v2`).
2. Entra a `https://app.netlify.com`, abre tu sitio y ve a la pestaña **Deploys**.
3. Arrastra otra vez la carpeta `app-icfes` a la zona de carga. El mismo enlace quedará actualizado.

---

## 5. Cómo instalarla en tu celular Android

1. Abre el enlace de Netlify en **Chrome** (si lo abres desde WhatsApp, primero toca el menú ⋮ y elige **Abrir en Chrome**).
2. Espera unos segundos: la app necesita internet **la primera vez** para guardar su copia.
3. Verás que en la pantalla de inicio de la app aparece el botón **Instalar en el celular**. Tócalo. Si no aparece, toca el menú de Chrome **⋮** y elige **Instalar app** (en algunos celulares dice **Agregar a pantalla de inicio**).
4. Confirma la instalación. Aparecerá el ícono **PreparaT** (el logo azul con el visto dorado) en tu pantalla de inicio.
5. Ábrela desde ese ícono. Para comprobar que funciona sin internet: activa el **modo avión**, abre la app y responde preguntas.

Cuando publiques una versión nueva (con el número de `VERSION` cambiado), abre la app con internet, ciérrala y vuelve a abrirla para que descargue los cambios.

---

## 6. Si algo no funciona

- **Al encender el servidor dice que el puerto ya está en uso:** usa otro número, por ejemplo `python -m http.server 8001`, y abre `http://localhost:8001`.
- **La app sigue mostrando preguntas viejas después de editarlas:** revisa que hayas cambiado el número de `VERSION` en `sw.js` y recarga con `Ctrl + F5`. En el computador también puedes hacer `F12` → pestaña **Application** → **Storage** → **Clear site data** y recargar.
- **Un tema, área, prueba o país dice "Próximamente" y no se abre:** todavía no tiene preguntas. Revisa que exista en `preguntas.js` una lista con la clave exacta `"pais/prueba/area"` y que al menos una pregunta tenga el `tema` escrito igual que en `datos.js` (para un tema nuevo, revisa que el id esté en la lista `temas` del área).
- **Una pregunta no aparece en ningún tema:** su campo `tema` no coincide con ningún id de la lista `temas` de esa área en `datos.js`. La app muestra un aviso de error al abrir.
- **No aparece el botón "Instalar en el celular":** debe ser Chrome en Android, con el enlace `https://` de Netlify, y la app debe haberse abierto al menos una vez con internet. Mientras tanto, usa el menú ⋮ → **Instalar app** o **Agregar a pantalla de inicio**.
- **Aparece un recuadro rojo al abrir la app:** hay un error en `datos.js` o en `preguntas.js`. El mismo recuadro dice qué país, prueba, área y número de pregunta tiene el problema; corrige lo que indica (casi siempre son comillas o comas).

---

## 7. Dónde se guarda el mejor puntaje

El mejor puntaje se guarda en el propio celular (no se envía a internet) y se guarda por separado:

- **Por área**, cuando eliges "Practicar todo". Se muestra en la tarjeta del área y en el resultado como "Tu mejor puntaje en esta área".
- **Por tema**, cuando practicas un solo tema. Se muestra en la tarjeta del tema y en el resultado como "Tu mejor puntaje en este tema".

Solo cuentan las rondas completas (no el repaso). Un primer intento con 0 aciertos no se guarda, y solo se reemplaza el récord si el nuevo porcentaje es más alto. El récord de un tema no cambia el del área, ni al contrario.

**Si venías de la versión anterior de la app:** tu mejor puntaje de Saber 11 · Matemáticas se conserva automáticamente como el mejor puntaje del área de Matemáticas ("Practicar todo").
