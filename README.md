# PreparaT

App para practicar exámenes de forma sencilla desde el celular. El estudiante elige **país → prueba → área → tema**, responde preguntas de selección múltiple, recibe una explicación en cada una, ve su puntaje y repasa las que falló. Se puede instalar en el celular y funciona sin internet.

> **Nombre e ícono:** la app se llama **PreparaT**. En la pantalla de inicio se muestra el logo (`logo.svg`). Los íconos redondos (`icon-redondo-192.png` y `icon-redondo-512.png`) se usan como favicon y como íconos normales de la app; `icon-512.png` es el ícono adaptable (maskable) para Android.

> **Ventana de carga e inicio de sesión (demostración):** al abrir la app aparece una ventana de carga con el logo de PreparaT y, al terminar, la pantalla **Inicia sesión**. Por ahora el acceso es solo por correo y es local (de demostración): correo **ADMIN** y contraseña **juliogod**. La sesión se recuerda en el dispositivo; para volver a la pantalla de inicio de sesión, pulsa **Cerrar sesión** al pie de la página. Cuando la app tenga un servidor real, este acceso se reemplazará por un inicio de sesión seguro.

> **Videos recomendados de YouTube:** cada tema tiene un video de YouTube elegido para ayudar a entenderlo. En **Paso 4 de 4** aparece debajo de cada tema el enlace **¿No entiendes? Mira este video en YouTube**, y dentro de la práctica aparece el video del tema de la pregunta actual. El video se abre en otra pestaña en YouTube y **necesita internet**; las preguntas, explicaciones y el resto de la app siguen funcionando sin conexión.

**Contenido de hoy (edición `preparat-v14`):** 6 países, 11 pruebas, **580 preguntas originales** de selección múltiple con explicación y **96 videos recomendados** para todos los temas del catálogo. **Todas las áreas de Saber 11 tienen 50 preguntas** (400 en total) y las demás áreas tienen 5 preguntas. **Todas las preguntas tienen 4 opciones (A, B, C y D)** y una sola respuesta correcta. Se quitaron los ejercicios de escritura.

| País | Prueba | Áreas (preguntas) |
|---|---|---|
| Colombia | Saber 3° | Lenguaje (5), Matemáticas (5) |
| Colombia | Saber 5° | Lenguaje (5), Matemáticas (5), Ciencias Naturales (5), Competencias Ciudadanas (5) |
| Colombia | Saber 9° | Lenguaje (5), Matemáticas (5), Ciencias Naturales (5), Competencias Ciudadanas (5) |
| Colombia | Saber 11 | Matemáticas (50), Lectura Crítica (50), Sociales y Ciudadanas (50), Biología (50), Física (50), Química (50), Ciencia, Tecnología y Sociedad (50), Inglés (50) |
| Colombia | Saber TyT | Razonamiento Cuantitativo (5), Lectura Crítica (5), Competencias Ciudadanas (5), Inglés (5) |
| Colombia | Saber Pro | Razonamiento Cuantitativo (5), Lectura Crítica (5), Competencias Ciudadanas (5), Inglés (5) |
| Chile | PAES | Competencia Lectora (5), Matemática 1 (5), Matemática 2 (5), Ciencias (5), Historia y Ciencias Sociales (5) |
| México | EXANI-II | Comprensión Lectora (5), Redacción Indirecta (5), Pensamiento Matemático (5) |
| Brasil | ENEM | Lenguajes (5), Ciencias Humanas (5), Ciencias de la Naturaleza (5), Matemáticas (5) |
| España | PAU | Lengua Castellana (5), Historia (5), Lengua Extranjera (5), Materias de Modalidad (5) |
| Estados Unidos | SAT | Reading and Writing (5), Math (5) |

Cada área tiene sus propios **temas** (3 o 4, según la prueba) y se puede practicar **"Practicar todo"** o **tema por tema**. Las preguntas siguen la estructura oficial de cada examen (verificada en las páginas de ICFES, DEMRE, CENEVAL, INEP y College Board), adaptada al nivel de cada prueba:

- **Colombia:** Saber 3°, 5° y 9° usan los componentes de Lenguaje (semántico, sintáctico, pragmático) y de Matemáticas (numérico, geométrico, aleatorio); en 5° y 9° se agregan las competencias de Ciencias Naturales y Ciudadanas. **Saber 11** tiene las áreas de Matemáticas, Lectura Crítica, Sociales y Ciudadanas, Biología, Física, Química, Ciencia, Tecnología y Sociedad e Inglés. Saber TyT y Saber Pro tienen sus módulos oficiales.
- **Chile (PAES):** las 5 pruebas oficiales, con los ejes de Matemática 1 y 2, Ciencias (Biología, Física y Química) e Historia y Ciencias Sociales (Historia, Formación ciudadana, Economía y sociedad).
- **México (EXANI-II):** las 3 áreas transversales oficiales. Todas las preguntas de la app tienen **4 opciones (A, B, C y D)**.
- **Brasil (ENEM):** las 4 áreas de selección múltiple. Las preguntas van en **portugués** (como en el ENEM) y la explicación en español.
- **España (PAU):** las materias comunes (Lengua Castellana, Historia y Lengua Extranjera, en inglés) y una muestra de materias de modalidad (Matemáticas II, Historia de la Filosofía y Biología).
- **Estados Unidos (SAT):** Reading and Writing (con sus 4 dominios oficiales) y Math (Álgebra, Advanced Math, Problem-Solving and Data Analysis, Geometry and Trigonometry). Las preguntas van en **inglés** y la explicación en español.

Las preguntas son originales de práctica (no son exámenes oficiales). **Cada área de Saber 11 tiene 50 preguntas** (400 en total) y las demás áreas tienen una **muestra de 5 preguntas** para estudiar por temas; no es un examen completo de la duración real.

**Saber 11 · Lectura Crítica:** 50 preguntas organizadas en Comprensión (16), Inferencia (19) y Argumentos (15). Siguen los tres procesos oficiales de la prueba (identificar información local, relacionar e interpretar, y evaluar y reflexionar). La mayoría de las preguntas nuevas usan **textos largos originales** (cuentos breves, fragmentos históricos, problemáticas sociales, ambientales y científicas, columnas de opinión y casos cotidianos) que obligan a **pensar e inferir**; además conserva los textos discontinuos: infografía, caricatura, afiche publicitario y etiqueta de producto.

**Saber 11 · Sociales y Ciudadanas:** 50 preguntas organizadas en Historia (16), Geografía (16) y Constitución (18). Siguen las tres competencias oficiales de la prueba (Pensamiento social, Interpretación y análisis de perspectivas y Pensamiento reflexivo y sistémico), con situaciones y casos para analizar, y conservan una tabla, una línea de tiempo y dos infografías.

**Saber 11 · Inglés:** 50 preguntas organizadas en Vocabulario (16), Gramática (17) y Lectura (17). Siguen las siete partes oficiales de la prueba (conocimiento lexical, pragmático, comunicativo y gramatical, y comprensión de lectura literal e inferencial), con textos en inglés y explicaciones en español; conservan una tabla, un aviso, una conversación por mensajes y un afiche.

**Saber 11 · Ciencias Naturales:** se divide en **Biología** (Célula, Genética, Evolución y Ecología; 13, 13, 12 y 12 preguntas; 50 en total), **Física** (Movimiento, Energía, Ondas y Electricidad; 13, 13, 12 y 12 preguntas; 50 en total), **Química** (Materia, Átomo, Enlaces y Reacciones; 13, 13, 12 y 12 preguntas; 50 en total) y **Ciencia, Tecnología y Sociedad (CTS)** (50 preguntas sobre ciencia, tecnología, ambiente, salud, energía, biotecnología y decisiones informadas; evalúa las competencias oficiales de Uso comprensivo, Explicación de fenómenos e Indagación).

**Tablas, gráficas y figuras:** las preguntas de Saber 11 pueden incluir una tabla (`tabla`) o una gráfica, figura o infografía (`visual`) dibujada por la propia app con HTML y SVG, sin imágenes de internet. Así funcionan sin conexión y se leen bien en el celular. Cada recurso es necesario para responder y sus datos coinciden con la respuesta correcta y la explicación. Matemáticas incluye 12 de sus 50 preguntas con tabla, gráfica o figura (4 con tabla y 8 con gráficas o figuras SVG). Lectura Crítica incluye 4 de sus 50 preguntas con textos discontinuos (tres infografías en HTML y una caricatura en SVG). Sociales y Ciudadanas incluye 4 de sus 50 preguntas con recurso (una tabla sobre las ramas del poder público, una línea de tiempo en SVG y dos infografías en HTML). Ciencia, Tecnología y Sociedad incluye 4 de sus 50 preguntas con tabla, gráfica de barras, esquema y gráfica de líneas. Inglés incluye 4 de sus 50 preguntas con recurso (una tabla con el horario de clubes y tres infografías en HTML: un aviso, una conversación por mensajes y un afiche). Biología, Física y Química incluyen 8 de sus 50 preguntas con tabla cada una. Las demás áreas irán sumando recursos poco a poco.

---

## 1. Qué hay en esta carpeta

| Archivo o carpeta | Para qué sirve |
|---|---|
| `index.html` | El esqueleto de la página (la ventana de carga, el inicio de sesión y las pantallas). |
| `estilos.css` | Los colores, tamaños y la apariencia (incluida la ventana de carga). |
| `app.js` | El cerebro: ventana de carga, inicio de sesión local, país → prueba → área → tema, corrige, cuenta el puntaje y arma el repaso. |
| `datos.js` | **El catálogo:** qué países, pruebas, áreas y temas se pueden elegir y en qué orden. |
| `preguntas.js` | **Las 580 preguntas.** Aquí se agregan o cambian preguntas para cualquier país, prueba, área o tema. |
| `videos.js` | **Los 96 videos recomendados de YouTube**, uno por cada tema del catálogo. Aquí se cambia el video de un tema. |
| `manifest.json` | La ficha de la app (nombre, ícono, colores) para que el celular la instale. |
| `sw.js` | La memoria sin internet: guarda una copia de la app en el dispositivo. |
| `logo.svg` | El logo de PreparaT que se muestra en la pantalla de inicio. |
| `iconos/` | Los íconos de la app: los redondos (`icon-redondo-192.png`, `icon-redondo-512.png`), el maskable (`icon-512.png`) y el de iPhone/iPad (`apple-touch-icon.png`). |
| `README.md` | Este archivo con las instrucciones. |

**Regla fácil de recordar:** `datos.js` dice *qué opciones existen* (incluidos los temas de cada área) y `preguntas.js` dice *qué preguntas hay*. La app desbloquea sola las opciones:

- Un **tema** se desbloquea si al menos 1 pregunta de esa área tiene ese `tema`.
- Un **área** se desbloquea si al menos uno de sus temas tiene preguntas.
- Una **prueba** se desbloquea si al menos una de sus áreas tiene preguntas.
- Un **país** se desbloquea si al menos una de sus pruebas tiene preguntas.

Lo que no tenga contenido aparece en "Próximamente" y no se puede abrir. Si un área tiene preguntas pero algún tema no, ese tema aparece deshabilitado con "Próximamente" dentro de la pantalla de temas.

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

1. Al abrir la app espera un momento: primero verás la **ventana de carga** con el logo de PreparaT y la barra de carga.
2. Cuando termine la carga aparece **Inicia sesión**. Escribe en **Correo** `ADMIN` y en **Contraseña** `juliogod`, y pulsa **Entrar**. Si escribes mal los datos verás un aviso de error y no pasarás a la app.
3. Pulsa **Empezar práctica**.
4. En **Paso 1 de 4** elige un país: **Colombia, Chile, México, Brasil, España o Estados Unidos**. Los seis están disponibles.
5. En **Paso 2 de 4** elige una prueba. En Colombia están **Saber 3°, Saber 5°, Saber 9°, Saber 11, Saber TyT y Saber Pro**; en los demás países, PAES, EXANI-II, ENEM, PAU y SAT. Cada tarjeta dice cuántas áreas y preguntas tiene.
6. En **Paso 3 de 4** elige un área. Cada tarjeta dice cuántas preguntas y temas tiene; si ya practicaste, muestra tu mejor puntaje del área. En Saber 11 verás disponibles las 8 áreas con **50 preguntas cada una**: Matemáticas, Lectura Crítica, Sociales y Ciudadanas, Biología, Física, Química, Ciencia, Tecnología y Sociedad e Inglés.
7. En **Paso 4 de 4** elige **Practicar todo** o un tema específico. Por ejemplo, en Saber 11 · Matemáticas puedes elegir Estadística y probabilidad, Geometría o Álgebra y cálculo; en Saber 11 · Biología, Célula, Genética, Evolución o Ecología; en Saber 11 · Física, Movimiento, Energía, Ondas o Electricidad; en Saber 11 · Química, Materia, Átomo, Enlaces o Reacciones; en Saber 11 · Inglés, Vocabulario, Gramática o Lectura. "Practicar todo" usa todas las preguntas del área. Debajo de cada tema verás su video recomendado de YouTube; si un tema no lo entiendes, pulsa ese enlace (se abre en otra pestaña y necesita internet).
8. En cada pregunta elige una opción (A, B, C o D) y pulsa **Comprobar respuesta**. Revisa que muestre si acertaste o fallaste, cuál era la correcta y la explicación. En las áreas de lectura verás el texto antes de la pregunta; en algunas preguntas verás una tabla, una gráfica/figura (de barras, líneas, circular o geométrica) o una infografía, caricatura, afiche, aviso, mensaje o etiqueta dibujada por la app. Si el tema de la pregunta tiene video, también verás su enlace de YouTube debajo de la barra de progreso.
9. Al final mira tu puntaje, el porcentaje, tu mejor puntaje y la lista de preguntas falladas (en una práctica por tema, la numeración empieza en 1 dentro de ese tema).
10. Pulsa **Repasar las falladas** y responde solo esas. El repaso no cambia tu mejor puntaje.
11. Vuelve con **← Temas** (o **Volver al inicio**). En la pantalla de temas verás el mejor puntaje de "Practicar todo" y el de cada tema; al volver a **← Áreas**, la tarjeta del área muestra el mejor puntaje de "Practicar todo".
12. Prueba los botones **atrás** de cada pantalla: Países → Inicio, Pruebas → Países, Áreas → Pruebas, Temas → Áreas, Práctica → Temas (pide confirmación si ya empezaste a responder) y Resultado → Temas.
13. Al pie de la página verás **Sesión iniciada como ADMIN** y el botón **Cerrar sesión**: al pulsarlo vuelves a la pantalla de inicio de sesión. Si cierras la app y la vuelves a abrir, la sesión se recuerda y entras directo a la pantalla de inicio.

**Para verla como en un celular:** en Chrome o Edge pulsa `F12`, luego el ícono de celular (o `Ctrl + Shift + M`) y elige un modelo.

### Paso 4: probar el modo sin internet

1. Con la app abierta, pulsa `F12` y entra a la pestaña **Network** (Red).
2. En la lista desplegable que dice **No throttling** elige **Offline** (Sin conexión).
3. Recarga la página con `F5`. La app debe seguir funcionando igual: verás la ventana de carga con el logo y entrarás directo a la pantalla de inicio (la sesión se recuerda). También puedes cerrar sesión y volver a entrar sin internet, porque la pantalla de inicio de sesión también queda guardada.
4. Al terminar, vuelve a poner **No throttling** para que todo siga normal.

También puedes probarlo así: responde una pregunta, apaga el servidor en la ventana de PowerShell con `Ctrl + C`, recarga la página con `F5` y verás que la app sigue funcionando.

> **Videos sin internet:** los enlaces de YouTube se ven y se pueden pulsar, pero el video solo se reproduce si tienes conexión. La app no descarga los videos para uso sin conexión.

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
- `opciones` debe tener **4 respuestas** (A, B, C y D), siempre.
- `correcta` indica cuál es la buena: **0 = A**, **1 = B**, **2 = C**, **3 = D**. En el ejemplo, `2` es la opción C.
- `dificultad` puede ser `"Fácil"`, `"Medio"` o `"Difícil"`.
- `texto` es **opcional**: se usa para el texto de lectura o la situación que aparece antes de la pregunta (mira una pregunta de Lectura Crítica, de Sociales y Ciudadanas, de Biología, de Física, de Química o de Inglés como ejemplo). Para separar párrafos usa `\n` dentro de las comillas.
- `tabla` es **opcional**: si la pregunta necesita una tabla con datos (mira las preguntas de Matemáticas, Sociales y Ciudadanas, Biología, Física, Química, CTS o Inglés como ejemplo).
- `visual` es **opcional**: si la pregunta necesita una gráfica, figura o infografía dibujada dentro de la app (mira las preguntas nuevas de Matemáticas, de Lectura Crítica, de Sociales y Ciudadanas, de CTS y de Inglés). Lleva `tipo`, `titulo`, `descripcion` y los datos para dibujarla. Los tipos son `barras`, `lineas`, `circular`, `figura` (SVG) e `infografia` (HTML). La infografía lleva `bloques` con `titulo` y `texto` (y opcionalmente `dato` para una cifra destacada), además de `subtitulo`, `nota` y `estilo` (`infografia`, `afiche`, `aviso`, `etiqueta` o `mensaje`) si se quieren usar. No se usan imágenes de internet.
- Después de guardar, recarga la página. Si hay algún error, la app te mostrará un aviso que dice el país, la prueba, el área y el número de pregunta con el problema.
- El número total de preguntas y los temas disponibles se actualizan solos en la app.

### Para agregar un tema nuevo (por ejemplo, Probabilidad dentro de Matemáticas)

1. En `datos.js`, busca el área dentro de Saber 11 y agrega el tema a su lista `temas`:

```
{ id: "probabilidad", nombre: "Probabilidad" },
```

2. En `preguntas.js`, escribe `tema: "probabilidad"` en las preguntas que pertenezcan a ese tema.
3. Guarda y recarga. La tarjeta del tema aparecerá sola en la pantalla de temas (si todavía no tiene preguntas, aparecerá deshabilitada con "Próximamente"). No hay que tocar `app.js` ni `index.html`.

### Para cambiar o agregar un video recomendado de YouTube

Todos los videos viven en `videos.js`, dentro de `VIDEOS_TEMA`. La clave tiene la forma `"areaId/temaId"` (por ejemplo `"matematicas/algebra"` o `"biologia/celula"`) y cada entrada se ve así:

```
"matematicas/algebra": { id: "sicLZegG2eY", titulo: "Entiende todo el álgebra en solo 13 minutos", canal: "Aula FICMA", duracion: "13:18" },
```

- `id` es el código de 11 caracteres del video en YouTube (lo que va después de `watch?v=` en su enlace). Debe tener exactamente 11 caracteres.
- `titulo` y `canal` son el nombre real del video y del canal en YouTube; se muestran en el enlace.
- `duracion` es opcional (por ejemplo `"8:06"` o `"1:02:10"`). Si no la sabes, puedes quitarla.
- Para cambiar un video, reemplaza `id`, `titulo`, `canal` y `duracion` por los del nuevo video. El enlace se abre en otra pestaña de YouTube y necesita internet.
- Si un tema no tiene entrada en `videos.js`, la app sigue funcionando y simplemente no muestra enlace de video para ese tema.
- Después de cambiar `videos.js`, recuerda subir `VERSION` en `sw.js` (por ejemplo de `preparat-v14` a `preparat-v15`).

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

### Para desbloquear una prueba o un país que ya aparecen en la lista

- **Prueba** (por ejemplo una prueba nueva de Chile): en `datos.js`, agrega a su lista `areas` las áreas que tendrá, cada una con sus `temas` (como en el ejemplo de Filosofía). Luego crea las listas de preguntas en `preguntas.js` con las claves `"chile/paes/matematicas"`, etc., y el `tema` correspondiente en cada pregunta.
- **Área nueva** (por ejemplo `fisica`): primero agrégala en `AREAS` dentro de `datos.js`, después escríbela con sus temas en la prueba y por último crea su lista de preguntas en `preguntas.js`.
- **País nuevo** (por ejemplo Perú): copia un bloque de país en `CATALOGO` dentro de `datos.js` y cámbiale `id`, `nombre`, `sigla` y `pruebas`.
- **Prueba nueva** dentro de un país: copia un bloque de prueba dentro de `pruebas` y cámbiale `id`, `nombre`, `sigla` y `areas`.

Los **ids** (`colombia`, `saber11`, `matematicas`, `algebra`...) deben escribirse exactamente igual en `datos.js` y en `preguntas.js`. El archivo `datos.js` tiene al inicio un resumen de estas instrucciones, y `preguntas.js` también explica los campos de cada pregunta.

**Importante cuando cambies preguntas, videos, el catálogo o la app:** abre `sw.js` con el Bloc de notas y sube la línea de versión, por ejemplo de `const VERSION = "preparat-v14";` a `const VERSION = "preparat-v15";`. Piensa en ese número como la "edición" de la app: si no lo cambias, los celulares que ya la tienen instalada seguirán mostrando la versión anterior.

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

1. Recuerda subir el número de `VERSION` en `sw.js` (por ejemplo de `preparat-v14` a `preparat-v15`).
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
- **No puedo entrar con ADMIN / juliogod:** escribe el correo `ADMIN` y la contraseña `juliogod` (la contraseña distingue mayúsculas y minúsculas). Si quieres cambiar estos datos de demostración, busca `CREDENCIALES` al inicio de `app.js`. Recuerda que este inicio de sesión es local (de demostración): todavía no hay un servidor que valide usuarios.
- **Quiero ver otra vez la pantalla de inicio de sesión:** pulsa **Cerrar sesión** al pie de la página. Si no la ves, baja hasta el final de la pantalla.
- **No aparece el enlace del video de un tema:** revisa que en `videos.js` exista una entrada con la clave exacta `"areaId/temaId"` y que su `id` tenga 11 caracteres. También puede faltar internet: el enlace se ve, pero YouTube necesita conexión para reproducir el video.

---

## 7. Dónde se guarda el mejor puntaje

El mejor puntaje se guarda en el propio celular (no se envía a internet) y se guarda por separado:

- **Por área**, cuando eliges "Practicar todo". Se muestra en la tarjeta del área y en el resultado como "Tu mejor puntaje en esta área".
- **Por tema**, cuando practicas un solo tema. Se muestra en la tarjeta del tema y en el resultado como "Tu mejor puntaje en este tema".

Solo cuentan las rondas completas (no el repaso). Un primer intento con 0 aciertos no se guarda, y solo se reemplaza el récord si el nuevo porcentaje es más alto. El récord de un tema no cambia el del área, ni al contrario.

**Si venías de la versión anterior de la app:** tu mejor puntaje de Saber 11 · Matemáticas se conserva automáticamente como el mejor puntaje del área de Matemáticas ("Practicar todo").
