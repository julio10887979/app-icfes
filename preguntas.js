/* ============================================================
   BANCO DE PREGUNTAS
   ============================================================

   Aquí viven las preguntas. Cada lista está guardada bajo una
   clave con la forma:

        "pais/prueba/area"

   Por ejemplo:

        "colombia/saber11/matematicas"

   Esa clave debe coincidir EXACTAMENTE con los ids que están en
   datos.js (país, prueba y área). Dentro de cada lista, cada
   pregunta indica a cuál TEMA del área pertenece con el campo
   "tema" (el id del tema que está en datos.js).

   CONTENIDO ACTUAL (edición preparat-v14)
   --------------------------------------
   - Colombia: Saber 3°, Saber 5°, Saber 9°, Saber 11, Saber TyT
     y Saber Pro.
   - Chile: PAES. México: EXANI-II. Brasil: ENEM.
   - España: PAU. Estados Unidos: SAT.

   Todas las preguntas son de selección múltiple con única
   respuesta y tienen 4 opciones (A, B, C y D). Cada una de las
   8 áreas de Saber 11 tiene 50 preguntas (400 en total). Las
   demás áreas tienen 5 preguntas cada una (580 en total). No
   hay ejercicios de escritura.

   CAMPOS DE CADA PREGUNTA
   -----------------------
        tema:        id del tema del área (debe existir en datos.js).
                     Ejemplos: "algebra", "comprension", "celula".
        habilidad:   texto corto que se muestra como etiqueta en la
                     pregunta (ej: "Porcentajes", "Idea principal").
        dificultad:  "Fácil", "Medio" o "Difícil".
        pregunta:    el enunciado de la pregunta.
        texto:       (OPCIONAL) lectura, situación o contexto que
                     acompaña a la pregunta. Usa \n para separar
                     párrafos.
        opciones:    4 respuestas posibles (A, B, C y D).
        correcta:    cuál es la correcta:
                     0 = A, 1 = B, 2 = C, 3 = D.
        explicacion: por qué esa es la correcta, paso a paso.
        tabla:       (OPCIONAL) si la pregunta necesita una tabla,
                     como varias de Biología, Física, Química, CTS o Matemáticas.
        visual:      (OPCIONAL) gráfica, figura o infografía dibujada por
                     la app sin internet (barras, lineas, circular, figura
                     o infografia). Cada recurso lleva titulo, descripcion
                     y los datos para dibujarlo. La infografia lleva
                     "bloques" (titulo y texto, opcionalmente "dato") y
                     puede usar "estilo": infografia, afiche, aviso,
                     etiqueta o mensaje.

   CÓMO AGREGAR PREGUNTAS A UN ÁREA Y UN TEMA QUE YA EXISTEN
   ---------------------------------------------------------
   1. Busca abajo la clave del área (por ejemplo
      "colombia/saber11/matematicas").
   2. Copia un bloque completo, desde { hasta }, (incluida la coma).
   3. Pégalo antes del corchete "]" que cierra esa lista.
   4. Cambia los textos y escribe en "tema" el id de uno de los
      temas del área (los ves en datos.js).

   CÓMO AGREGAR UN TEMA NUEVO O DESBLOQUEAR OTRA ÁREA
   --------------------------------------------------
   1. En datos.js, agrega el tema a la lista "temas" del área (si
      el tema todavía no existe). El "id" no debe tener espacios
      ni tildes.
   2. En este archivo, agrega las preguntas con ese "tema" dentro
      de la lista del área. Si el área es nueva, crea una lista
      nueva antes del último "};" (no olvides la coma después de
      la lista anterior).
   3. Guarda y recarga. La app desbloquea sola el tema, el área,
      la prueba y el país. No hay que tocar app.js ni index.html.

   CONSEJOS
   --------
   - Usa comillas dobles " " para abrir y cerrar cada texto.
   - Si dentro de un texto necesitas comillas, usa « » o ' '.
   - Cuida las comas: cada campo termina en coma, menos el último.
   - Después de cambiar este archivo, sube el número de VERSION
     en sw.js (por ejemplo, de preparat-v13 a preparat-v14) para que
     los celulares que ya tienen la app descarguen los cambios.
   - Si te equivocas en algo, la app mostrará un aviso que dice
     el país, la prueba, el área y el número de la pregunta con
     el problema.
   ============================================================ */

const BANCO_PREGUNTAS = {
  "colombia/saber11/matematicas": [
    {
      tema: "estadistica",
      habilidad: "Probabilidad con tablas",
      dificultad: "Medio",
      texto: "La tabla muestra la cantidad de estudiantes de dos jornadas que participan en un campeonato deportivo, según el deporte que practican.",
      tabla: {
        encabezados: ["Jornada", "Fútbol", "Baloncesto", "Voleibol", "Total"],
        filas: [
          ["Mañana", "15", "5", "5", "25"],
          ["Tarde", "10", "10", "5", "25"],
          ["Total", "25", "15", "10", "50"]
        ]
      },
      pregunta: "Si se elige al azar uno de los 50 estudiantes, ¿cuál es la probabilidad de que sea de la jornada de la tarde y practique baloncesto?",
      opciones: ["1/5", "2/5", "1/10", "3/10"],
      correcta: 0,
      explicacion: "Para calcular la probabilidad se dividen los casos favorables entre los casos totales. En la tabla, la jornada de la tarde tiene 10 estudiantes que practican baloncesto y el total es 50. La probabilidad es 10/50. Al simplificar dividiendo numerador y denominador entre 10 se obtiene 1/5. Las demás fracciones no corresponden a esa razón: 2/5 equivale a 20 de 50 y 1/10 equivale a 5 de 50."
    },
    {
      tema: "estadistica",
      habilidad: "Promedio e interpretación de gráficas de barras",
      dificultad: "Fácil",
      texto: "La gráfica de barras muestra la cantidad de visitantes que recibió una biblioteca comunitaria de lunes a viernes.",
      visual: {
        tipo: "barras",
        titulo: "Visitantes a la biblioteca por día",
        descripcion: "Gráfica de barras. Visitantes por día: lunes 20, martes 50, miércoles 40, jueves 60 y viernes 30.",
        ejeX: "Día",
        ejeY: "Visitantes",
        categorias: ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"],
        series: [
          {
            nombre: "Visitantes",
            valores: [20, 50, 40, 60, 30]
          }
        ],
        yMax: 60,
        yPaso: 10,
        mostrarValores: false
      },
      pregunta: "¿Cuál fue el promedio de visitantes por día durante esos cinco días?",
      opciones: ["30 visitantes", "40 visitantes", "50 visitantes", "60 visitantes"],
      correcta: 1,
      explicacion: "El promedio se obtiene sumando los visitantes de los cinco días y dividiendo entre 5. Al leer las barras: lunes 20, martes 50, miércoles 40, jueves 60 y viernes 30. La suma es 20 + 50 + 40 + 60 + 30 = 200; entonces 200 ÷ 5 = 40 visitantes por día. El valor 50 es solo la cantidad del martes, no el promedio."
    },
    {
      tema: "estadistica",
      habilidad: "Interpretación de gráficas de líneas",
      dificultad: "Difícil",
      texto: "La gráfica de líneas muestra el volumen de agua que contiene un tanque durante 6 horas.",
      visual: {
        tipo: "lineas",
        titulo: "Volumen de agua en el tanque",
        descripcion: "Gráfica de líneas. Volumen de agua en litros por hora: hora 0: 0; hora 1: 10; hora 2: 20; hora 3: 50; hora 4: 60; hora 5: 70; hora 6: 80.",
        ejeX: "Tiempo (horas)",
        ejeY: "Volumen (litros)",
        categorias: ["0", "1", "2", "3", "4", "5", "6"],
        series: [
          {
            nombre: "Volumen",
            valores: [0, 10, 20, 50, 60, 70, 80]
          }
        ],
        yMax: 80,
        yPaso: 10,
        mostrarValores: false
      },
      pregunta: "¿Cuál fue el mayor aumento de volumen, en litros por hora, entre dos horas consecutivas?",
      opciones: ["10 L/h", "20 L/h", "30 L/h", "50 L/h"],
      correcta: 2,
      explicacion: "Cada aumento entre horas consecutivas se obtiene restando el volumen de una hora menos el de la hora anterior: 10 − 0 = 10 L; 20 − 10 = 10 L; 50 − 20 = 30 L; 60 − 50 = 10 L; 70 − 60 = 10 L; 80 − 70 = 10 L. El mayor aumento ocurrió entre la hora 2 y la hora 3: 30 litros en una hora, es decir, 30 L/h. El valor 50 L de la hora 3 es el volumen acumulado, no el aumento."
    },
    {
      tema: "estadistica",
      habilidad: "Interpretación de gráficas circulares",
      dificultad: "Medio",
      texto: "La gráfica circular muestra el medio de transporte que utilizan 240 estudiantes para llegar a su colegio.",
      visual: {
        tipo: "circular",
        titulo: "Medio de transporte de 240 estudiantes",
        descripcion: "Gráfica circular. Bus: 35 %; caminando: 25 %; bicicleta: 20 %; transporte escolar: 15 %; moto: 5 %.",
        unidad: "%",
        datos: [
          {
            etiqueta: "Bus",
            valor: 35
          },
          {
            etiqueta: "Caminando",
            valor: 25
          },
          {
            etiqueta: "Bicicleta",
            valor: 20
          },
          {
            etiqueta: "Transporte escolar",
            valor: 15
          },
          {
            etiqueta: "Moto",
            valor: 5
          }
        ]
      },
      pregunta: "¿Cuántos estudiantes más usan bus que bicicleta?",
      opciones: ["12 estudiantes", "24 estudiantes", "48 estudiantes", "36 estudiantes"],
      correcta: 3,
      explicacion: "El bus lo usa el 35 % de 240 estudiantes: 0,35 × 240 = 84. La bicicleta la usa el 20 %: 0,20 × 240 = 48. La diferencia es 84 − 48 = 36 estudiantes. También se puede calcular directamente con la diferencia de porcentajes: 35 % − 20 % = 15 % y 0,15 × 240 = 36 estudiantes."
    },
    {
      tema: "geometria",
      habilidad: "Área de figuras compuestas",
      dificultad: "Medio",
      texto: "El plano muestra el terreno que heredó una familia; está formado por un rectángulo y un triángulo que comparten la misma base. Las medidas están en metros.",
      visual: {
        tipo: "figura",
        titulo: "Terreno formado por un rectángulo y un triángulo",
        descripcion: "Figura geométrica: un terreno formado por un rectángulo de 12 m de base y 8 m de altura, y un triángulo sobre esa misma base de 12 m con una altura de 5 m.",
        ancho: 320,
        alto: 250,
        elementos: [
          {
            tipo: "poligono",
            puntos: [
              [76, 224],
              [244, 224],
              [244, 112],
              [160, 42],
              [76, 112]
            ],
            relleno: "#dbeafe",
            borde: "#1d4ed8",
            anchoBorde: 2.5
          },
          {
            tipo: "linea",
            x1: 160,
            y1: 42,
            x2: 160,
            y2: 112,
            borde: "#475569",
            anchoBorde: 1.5,
            discontinuo: true
          },
          {
            tipo: "poligono",
            puntos: [
              [160, 104],
              [168, 104],
              [168, 112]
            ],
            cerrado: false,
            relleno: "none",
            borde: "#475569",
            anchoBorde: 1.2
          },
          {
            tipo: "texto",
            x: 160,
            y: 243,
            texto: "12 m",
            tamano: 14,
            peso: 700,
            ancla: "middle"
          },
          {
            tipo: "texto",
            x: 252,
            y: 174,
            texto: "8 m",
            tamano: 14,
            peso: 700,
            ancla: "start"
          },
          {
            tipo: "texto",
            x: 166,
            y: 80,
            texto: "5 m",
            tamano: 14,
            peso: 700,
            ancla: "start"
          }
        ]
      },
      pregunta: "¿Cuál es el área total del terreno?",
      opciones: ["126 m²", "156 m²", "108 m²", "96 m²"],
      correcta: 0,
      explicacion: "El terreno se divide en un rectángulo y un triángulo. El área del rectángulo es base × altura = 12 m × 8 m = 96 m². El triángulo tiene la misma base de 12 m y una altura de 5 m: su área es (base × altura) ÷ 2 = (12 m × 5 m) ÷ 2 = 60 ÷ 2 = 30 m². El área total es 96 + 30 = 126 m². El valor 156 m² resultaría de no dividir entre 2 el área del triángulo."
    },
    {
      tema: "algebra",
      habilidad: "Porcentajes",
      dificultad: "Fácil",
      pregunta: "En una tienda, una chaqueta que cuesta $80.000 tiene un descuento del 20 %. ¿Cuánto debe pagar una persona por la chaqueta?",
      opciones: ["$16.000", "$60.000", "$64.000", "$72.000"],
      correcta: 2,
      explicacion: "El 20 % de $80.000 se calcula como 0,20 × 80.000 = $16.000. Ese es el valor del descuento, así que se le resta al precio original: 80.000 − 16.000 = $64.000. Otra forma de verlo es pagar el 80 % del precio: 80.000 × 0,80 = $64.000."
    },
    {
      tema: "algebra",
      habilidad: "Proporcionalidad",
      dificultad: "Fácil",
      pregunta: "Para preparar jugo, una receta usa 3 vasos de agua por cada 2 cucharadas de azúcar. Si se quieren preparar 12 vasos de agua manteniendo la misma proporción, ¿cuántas cucharadas de azúcar se necesitan?",
      opciones: ["6 cucharadas", "8 cucharadas", "18 cucharadas", "24 cucharadas"],
      correcta: 1,
      explicacion: "12 vasos son 4 veces 3 vasos (porque 12 ÷ 3 = 4). Entonces se necesita 4 veces la cantidad de azúcar: 4 × 2 = 8 cucharadas. Es una proporción directa: al multiplicar por 4 los vasos, también se multiplica por 4 el azúcar."
    },
    {
      tema: "algebra",
      habilidad: "Proporcionalidad inversa",
      dificultad: "Medio",
      pregunta: "Cuatro obreros construyen un muro en 12 días. Si todos trabajan al mismo ritmo, ¿cuántos días tardarán seis obreros en construir el mismo muro?",
      opciones: ["8 días", "18 días", "6 días", "10 días"],
      correcta: 0,
      explicacion: "Al haber más obreros, se necesita menos tiempo: es una proporción inversa. El trabajo total equivale a 4 × 12 = 48 jornadas de un solo obrero. Si esas 48 jornadas se reparten entre 6 obreros, cada uno trabaja 48 ÷ 6 = 8 días."
    },
    {
      tema: "estadistica",
      habilidad: "Estadística",
      dificultad: "Fácil",
      pregunta: "Las notas de cinco exámenes de Matemáticas fueron 3,0; 4,0; 4,5; 3,5 y 5,0. ¿Cuál es el promedio de las cinco notas?",
      opciones: ["3,8", "4,0", "4,2", "4,5"],
      correcta: 1,
      explicacion: "El promedio se calcula sumando todos los datos y dividiendo entre la cantidad de datos. La suma es 3,0 + 4,0 + 4,5 + 3,5 + 5,0 = 20,0. Como son 5 notas, el promedio es 20,0 ÷ 5 = 4,0."
    },
    {
      tema: "estadistica",
      habilidad: "Estadística",
      dificultad: "Medio",
      pregunta: "Las edades de los siete estudiantes de un equipo son 14, 15, 14, 16, 15, 14 y 17 años. ¿Cuál es la mediana de estas edades?",
      opciones: ["14 años", "15 años", "16 años", "15,5 años"],
      correcta: 1,
      explicacion: "La mediana es el valor que queda en el centro cuando los datos se ordenan de menor a mayor: 14, 14, 14, 15, 15, 16, 17. Como hay 7 datos (una cantidad impar), el del centro es el cuarto: 15 años. Ojo: 14 años es la moda, es decir, el dato que más se repite, no la mediana."
    },
    {
      tema: "estadistica",
      habilidad: "Probabilidad",
      dificultad: "Fácil",
      pregunta: "En una bolsa hay 5 canicas rojas, 3 azules y 2 verdes. Si se saca una canica al azar, ¿cuál es la probabilidad de que sea azul?",
      opciones: ["3/10", "1/3", "3/7", "7/10"],
      correcta: 0,
      explicacion: "En total hay 5 + 3 + 2 = 10 canicas. Los casos favorables son las 3 canicas azules. La probabilidad es casos favorables ÷ casos totales = 3/10. Las 7 canicas que no son azules dan la probabilidad de que NO sea azul (7/10), no la de que sí lo sea."
    },
    {
      tema: "geometria",
      habilidad: "Geometría",
      dificultad: "Fácil",
      pregunta: "Un terreno tiene forma rectangular y mide 12 m de largo por 8 m de ancho. ¿Cuál es su área?",
      opciones: ["20 m²", "40 m²", "96 m²", "48 m²"],
      correcta: 2,
      explicacion: "El área de un rectángulo se calcula multiplicando el largo por el ancho: 12 m × 8 m = 96 m². Cuidado con la opción 40 m²: 2 × (12 + 8) = 40 m es el perímetro (la suma de los cuatro lados), no el área."
    },
    {
      tema: "geometria",
      habilidad: "Geometría",
      dificultad: "Medio",
      pregunta: "Una escalera de 5 m de largo está apoyada contra una pared. La base de la escalera está a 3 m de la pared. ¿A qué altura de la pared llega la parte superior de la escalera?",
      opciones: ["2 m", "5,8 m", "6 m", "4 m"],
      correcta: 3,
      explicacion: "La escalera, la pared y el piso forman un triángulo rectángulo. Por el teorema de Pitágoras: (cateto)² + (cateto)² = (hipotenusa)². Aquí la hipotenusa es la escalera: 3² + altura² = 5², es decir, 9 + altura² = 25. Entonces altura² = 25 − 9 = 16 y altura = 4 m. La escalera es la hipotenusa porque está al frente del ángulo recto que forman la pared con el piso."
    },
    {
      tema: "algebra",
      habilidad: "Álgebra",
      dificultad: "Fácil",
      pregunta: "Si 3x − 7 = 20, ¿cuál es el valor de x?",
      opciones: ["4", "9", "13", "27"],
      correcta: 1,
      explicacion: "Para despejar x, primero se pasa el −7 al otro lado sumando 7: 3x = 20 + 7 = 27. Después se divide entre 3: x = 27 ÷ 3 = 9. Se puede comprobar: 3 × 9 − 7 = 27 − 7 = 20. El resultado es correcto."
    },
    {
      tema: "algebra",
      habilidad: "Álgebra",
      dificultad: "Medio",
      pregunta: "En una papelería, 2 cuadernos y 1 lápiz cuestan $11.000. Un cuaderno y 1 lápiz cuestan $7.000. ¿Cuánto cuesta un cuaderno?",
      opciones: ["$4.000", "$3.000", "$5.500", "$7.000"],
      correcta: 0,
      explicacion: "La diferencia entre las dos compras es exactamente 1 cuaderno: la primera compra tiene un cuaderno más que la segunda y lo único que cambia en el precio es la diferencia $11.000 − $7.000 = $4.000. Por eso el cuaderno cuesta $4.000. Además, el lápiz cuesta $7.000 − $4.000 = $3.000; así, 2 cuadernos y 1 lápiz cuestan $8.000 + $3.000 = $11.000."
    },
    {
      tema: "algebra",
      habilidad: "Sucesiones y patrones",
      dificultad: "Medio",
      pregunta: "Observa la siguiente secuencia: 2, 5, 10, 17, 26, ... ¿Cuál es el siguiente número?",
      opciones: ["35", "36", "37", "38"],
      correcta: 2,
      explicacion: "Mira lo que se suma entre un número y el siguiente: 2 + 3 = 5, 5 + 5 = 10, 10 + 7 = 17 y 17 + 9 = 26. Las diferencias son 3, 5, 7 y 9: aumentan de 2 en 2. Por eso la siguiente diferencia debe ser 11, y 26 + 11 = 37."
    },
    {
      tema: "algebra",
      habilidad: "Funciones",
      dificultad: "Medio",
      pregunta: "Un taxi cobra una tarifa fija de $3.000 al subir y $1.500 por cada kilómetro recorrido. ¿Cuál ecuación representa el costo total C (en pesos) para una distancia de k kilómetros?",
      opciones: ["C = 1.500k + 3.000", "C = 3.000k + 1.500", "C = 4.500k", "C = 1.500k"],
      correcta: 0,
      explicacion: "Los $3.000 de la tarifa fija se pagan una sola vez, aunque no se avance nada. Los $1.500, en cambio, se pagan por cada kilómetro, así que se multiplican por k. Por eso: C = 1.500k + 3.000. Se puede comprobar con k = 0: el costo es $3.000, como debe ser. Si k = 2, el costo es 1.500 × 2 + 3.000 = $6.000."
    },
    {
      tema: "estadistica",
      habilidad: "Estadística y porcentajes",
      dificultad: "Fácil",
      pregunta: "La tabla muestra el deporte preferido por los estudiantes de un curso. ¿Qué porcentaje de los estudiantes prefiere el fútbol?",
      opciones: ["12 %", "30 %", "40 %", "60 %"],
      correcta: 2,
      explicacion: "Primero se calcula el total de estudiantes: 12 + 8 + 5 + 5 = 30. La fracción que prefiere fútbol es 12/30 = 0,4. Para pasarla a porcentaje se multiplica por 100: 0,4 × 100 = 40 %. La opción 12 % corresponde solo a la cantidad de estudiantes (12), no al porcentaje.",
      tabla: {
        encabezados: ["Deporte", "Estudiantes"],
        filas: [
          ["Fútbol", "12"],
          ["Baloncesto", "8"],
          ["Voleibol", "5"],
          ["Natación", "5"]
        ]
      }
    },
    {
      tema: "geometria",
      habilidad: "Escalas y razones",
      dificultad: "Medio",
      pregunta: "En un mapa, la escala es 1 : 50.000. Esto significa que 1 cm en el mapa representa 50.000 cm en la realidad. Si en el mapa dos pueblos están a 4 cm de distancia, ¿cuál es la distancia real entre ellos?",
      opciones: ["200 m", "20 km", "200 km", "2 km"],
      correcta: 3,
      explicacion: "Cada centímetro del mapa representa 50.000 cm reales, así que 4 cm representan 4 × 50.000 = 200.000 cm. Ahora se pasan a unidades más grandes: como 1 m = 100 cm, son 200.000 ÷ 100 = 2.000 m; y como 1 km = 1.000 m, son 2.000 ÷ 1.000 = 2 km."
    },
    {
      tema: "algebra",
      habilidad: "Múltiplos y divisores",
      dificultad: "Medio",
      pregunta: "En una estación pasan dos buses: el bus A cada 12 minutos y el bus B cada 18 minutos. Si a las 8:00 a. m. pasan los dos al mismo tiempo, ¿a qué hora vuelven a pasar juntos?",
      opciones: ["8:30 a. m.", "8:48 a. m.", "9:00 a. m.", "8:36 a. m."],
      correcta: 3,
      explicacion: "Hay que encontrar el menor múltiplo que tienen en común 12 y 18. Los múltiplos de 12 son 12, 24, 36, 48... y los de 18 son 18, 36, 54... El primero que coincide es 36. Entonces vuelven a pasar juntos 36 minutos después de las 8:00: a las 8:36 a. m."
    },
    {
      tema: "geometria",
      habilidad: "Geometría",
      dificultad: "Fácil",
      pregunta: "En un triángulo, dos de sus ángulos miden 55° y 65°. ¿Cuánto mide el tercer ángulo?",
      opciones: ["40°", "50°", "60°", "120°"],
      correcta: 2,
      explicacion: "La suma de los tres ángulos interiores de cualquier triángulo es siempre 180°. Primero se suman los dos ángulos conocidos: 55° + 65° = 120°. Luego se resta a 180°: 180° − 120° = 60°. La opción 120° es la suma de los dos ángulos, no el tercero."
    },
    {
      tema: "geometria",
      habilidad: "Geometría",
      dificultad: "Fácil",
      pregunta: "Un tanque tiene forma de prisma rectangular y mide 2 m de largo, 1,5 m de ancho y 1 m de alto. ¿Cuál es su volumen?",
      opciones: ["3 m³", "3,5 m³", "4,5 m³", "6 m³"],
      correcta: 0,
      explicacion: "El volumen de un prisma rectangular se calcula multiplicando largo × ancho × alto: 2 × 1,5 × 1 = 3 m³. La opción 4,5 m³ sale de sumar las tres medidas (2 + 1,5 + 1), pero el volumen no se obtiene sumando."
    },
    {
      tema: "geometria",
      habilidad: "Geometría y álgebra",
      dificultad: "Difícil",
      pregunta: "El perímetro de un rectángulo es 36 cm y su largo mide el doble que su ancho. ¿Cuál es el área del rectángulo?",
      opciones: ["24 cm²", "36 cm²", "144 cm²", "72 cm²"],
      correcta: 3,
      explicacion: "Si el ancho mide a, el largo mide 2a. El perímetro es la suma de los cuatro lados: a + 2a + a + 2a = 6a. Como el perímetro es 36 cm, 6a = 36 y a = 6 cm. Entonces el ancho mide 6 cm y el largo mide 12 cm. El área es ancho × largo = 6 × 12 = 72 cm². Ojo: 36 cm² sería confundir el área con el perímetro."
    },
    {
      tema: "estadistica",
      habilidad: "Estadística",
      dificultad: "Difícil",
      pregunta: "El promedio de cinco números es 8. Si se agrega un sexto número que es 20, ¿cuál es el nuevo promedio de los seis números?",
      opciones: ["9", "10", "12", "14"],
      correcta: 1,
      explicacion: "Si el promedio de 5 números es 8, su suma es 5 × 8 = 40. Al agregar el número 20, la nueva suma es 40 + 20 = 60. Ahora son 6 números, así que el nuevo promedio es 60 ÷ 6 = 10. Un error común es promediar directamente 8 y 20 (eso daría 14), pero hay que tener en cuenta a los cinco números anteriores."
    },
    {
      tema: "estadistica",
      habilidad: "Probabilidad",
      dificultad: "Difícil",
      pregunta: "Se lanzan dos dados normales de seis caras, uno rojo y otro azul. ¿Cuál es la probabilidad de que la suma de los dos dados sea 7?",
      opciones: ["1/12", "1/3", "5/36", "1/6"],
      correcta: 3,
      explicacion: "Hay 6 resultados posibles en cada dado, así que en total hay 6 × 6 = 36 parejas de resultados. Las que suman 7 son: (1,6), (2,5), (3,4), (4,3), (5,2) y (6,1): 6 casos favorables. La probabilidad es 6/36, que al simplificar (dividiendo entre 6) queda 1/6."
    },
    {
      tema: "estadistica",
      habilidad: "Media de datos en una tabla",
      dificultad: "Medio",
      texto: "La tabla muestra el número de hermanos que tienen los 20 estudiantes de un curso.",
      tabla: {
        encabezados: ["Número de hermanos", "Estudiantes"],
        filas: [
          ["0", "4"],
          ["1", "8"],
          ["2", "6"],
          ["3", "2"],
          ["Total", "20"]
        ]
      },
      pregunta: "¿Cuál es el promedio de hermanos por estudiante en ese curso?",
      opciones: ["1,0 hermanos", "1,3 hermanos", "1,5 hermanos", "2,0 hermanos"],
      correcta: 1,
      explicacion: "El promedio se calcula multiplicando cada número de hermanos por su cantidad de estudiantes, sumando los resultados y dividiendo entre el total de estudiantes. El total de estudiantes es 4 + 8 + 6 + 2 = 20. La suma de los productos es 0 × 4 + 1 × 8 + 2 × 6 + 3 × 2 = 0 + 8 + 12 + 6 = 26. Entonces el promedio es 26 ÷ 20 = 1,3 hermanos por estudiante. El valor 2,0 corresponde al número de hermanos con mayor cantidad de estudiantes, no al promedio."
    },
    {
      tema: "estadistica",
      habilidad: "Interpretación de gráficas circulares",
      dificultad: "Medio",
      texto: "La gráfica circular muestra cómo una familia distribuye su presupuesto mensual de $1.200.000.",
      visual: {
        tipo: "circular",
        titulo: "Distribución del presupuesto mensual",
        descripcion: "Gráfica circular. Distribución porcentual del presupuesto mensual: vivienda 40 %, alimentación 25 %, transporte 15 %, servicios 10 % y ahorro 10 %.",
        unidad: "%",
        datos: [
          {
            etiqueta: "Vivienda",
            valor: 40
          },
          {
            etiqueta: "Alimentación",
            valor: 25
          },
          {
            etiqueta: "Transporte",
            valor: 15
          },
          {
            etiqueta: "Servicios",
            valor: 10
          },
          {
            etiqueta: "Ahorro",
            valor: 10
          }
        ]
      },
      pregunta: "¿Cuánto dinero destina la familia a transporte y servicios juntos?",
      opciones: ["$180.000", "$240.000", "$300.000", "$420.000"],
      correcta: 2,
      explicacion: "Transporte representa el 15 % y servicios el 10 %, así que juntos suman 15 % + 10 % = 25 % del presupuesto. Como el presupuesto total es $1.200.000, se calcula el 25 %: 0,25 × $1.200.000 = $300.000. También se pueden calcular por separado: transporte = 0,15 × $1.200.000 = $180.000 y servicios = 0,10 × $1.200.000 = $120.000; luego $180.000 + $120.000 = $300.000. Los $180.000 corresponden solo al transporte."
    },
    {
      tema: "algebra",
      habilidad: "Funciones lineales y gráficas de líneas",
      dificultad: "Medio",
      texto: "La gráfica de líneas compara el costo mensual de dos planes de telefonía celular, en miles de pesos, según los minutos usados.",
      visual: {
        tipo: "lineas",
        titulo: "Costo de dos planes de telefonía",
        descripcion: "Gráfica de líneas con dos series. Costo en miles de pesos según los minutos: Plan A: 0 minutos 10, 20 minutos 20, 40 minutos 30, 60 minutos 40. Plan B: 0 minutos 18, 20 minutos 24, 40 minutos 30, 60 minutos 36.",
        ejeX: "Minutos",
        ejeY: "Costo (miles de $)",
        categorias: ["0", "20", "40", "60"],
        series: [
          {
            nombre: "Plan A",
            valores: [10, 20, 30, 40]
          },
          {
            nombre: "Plan B",
            valores: [18, 24, 30, 36]
          }
        ],
        yMax: 40,
        yPaso: 10,
        mostrarValores: false
      },
      pregunta: "¿Con cuántos minutos de uso tienen los dos planes el mismo costo?",
      opciones: ["40 minutos", "20 minutos", "30 minutos", "60 minutos"],
      correcta: 0,
      explicacion: "En la gráfica, las dos líneas se cruzan cuando los minutos valen 40: el Plan A cuesta 30 mil pesos y el Plan B también cuesta 30 mil pesos. Se puede comprobar con las expresiones de cada plan: el Plan A parte de 10 mil pesos y aumenta 10 mil cada 20 minutos (0,5 mil por minuto), así que su costo es 10 + 0,5m; el Plan B parte de 18 mil y aumenta 6 mil cada 20 minutos (0,3 mil por minuto), así que su costo es 18 + 0,3m. Al igualar: 10 + 0,5m = 18 + 0,3m, entonces 0,2m = 8 y m = 40 minutos. Antes de 40 minutos el Plan A es más barato y después de 40 minutos el Plan B es más barato."
    },
    {
      tema: "algebra",
      habilidad: "Proporcionalidad directa",
      dificultad: "Fácil",
      texto: "La tabla registra la distancia que recorre un ciclista a velocidad constante durante las primeras horas de un paseo.",
      tabla: {
        encabezados: ["Tiempo (horas)", "Distancia (km)"],
        filas: [
          ["0", "0"],
          ["1", "12"],
          ["2", "24"],
          ["3", "36"]
        ]
      },
      pregunta: "Si el ciclista mantiene la misma velocidad, ¿cuántos kilómetros recorre en 5 horas?",
      opciones: ["48 km", "54 km", "60 km", "72 km"],
      correcta: 2,
      explicacion: "La tabla muestra que la distancia aumenta 12 km por cada hora: en 1 hora recorre 12 km, en 2 horas 24 km y en 3 horas 36 km. La velocidad es 12 km/h. Para 5 horas se multiplica 12 km/h × 5 h = 60 km. También se puede continuar la tabla: a las 4 horas son 48 km y a las 5 horas son 60 km. Los 48 km corresponden a 4 horas, no a 5 horas."
    },
    {
      tema: "geometria",
      habilidad: "Área de figuras y partes sombreadas",
      dificultad: "Medio",
      texto: "El plano muestra un jardín rectangular de 9 m de largo por 5 m de ancho. En una esquina tiene una fuente cuadrada de 2 m de lado, que no se puede sembrar.",
      visual: {
        tipo: "figura",
        titulo: "Jardín rectangular con una fuente cuadrada",
        descripcion: "Figura geométrica: un jardín rectangular de 9 m de largo y 5 m de ancho con una fuente cuadrada de 2 m de lado en una de sus esquinas.",
        ancho: 320,
        alto: 190,
        elementos: [
          {
            tipo: "rectangulo",
            x: 58,
            y: 46,
            ancho: 162,
            alto: 90,
            relleno: "#dcfce7",
            borde: "#15803d",
            anchoBorde: 2.5
          },
          {
            tipo: "rectangulo",
            x: 58,
            y: 46,
            ancho: 36,
            alto: 36,
            relleno: "#bfdbfe",
            borde: "#1d4ed8",
            anchoBorde: 2
          },
          {
            tipo: "texto",
            x: 76,
            y: 68,
            texto: "fuente",
            tamano: 9,
            peso: 600,
            color: "#1e3a8a"
          },
          {
            tipo: "texto",
            x: 100,
            y: 66,
            texto: "2 m",
            tamano: 13,
            peso: 700,
            ancla: "start"
          },
          {
            tipo: "texto",
            x: 139,
            y: 160,
            texto: "9 m",
            tamano: 14,
            peso: 700
          },
          {
            tipo: "texto",
            x: 232,
            y: 96,
            texto: "5 m",
            tamano: 14,
            peso: 700,
            ancla: "start"
          }
        ]
      },
      pregunta: "¿Cuál es el área del jardín disponible para sembrar?",
      opciones: ["37 m²", "41 m²", "43 m²", "45 m²"],
      correcta: 1,
      explicacion: "Primero se calcula el área total del jardín rectangular: 9 m × 5 m = 45 m². Luego se calcula el área de la fuente cuadrada: 2 m × 2 m = 4 m². Como la fuente no se puede sembrar, se resta su área al área total: 45 m² − 4 m² = 41 m². El valor 45 m² es el área de todo el jardín, sin descontar la fuente."
    },
    {
      tema: "geometria",
      habilidad: "Área de figuras compuestas con semicírculo",
      dificultad: "Difícil",
      texto: "La figura muestra una ventana formada por un rectángulo y un semicírculo encima. Las medidas están en metros; usa π ≈ 3,14.",
      visual: {
        tipo: "figura",
        titulo: "Ventana con forma de rectángulo y semicírculo",
        descripcion: "Figura geométrica: una ventana formada por un rectángulo de 4 m de base y 2 m de altura, coronado por un semicírculo de 2 m de radio.",
        ancho: 320,
        alto: 240,
        elementos: [
          {
            tipo: "path",
            d: "M 80 140 A 80 80 0 0 1 240 140 Z",
            relleno: "#dbeafe",
            borde: "#1d4ed8",
            anchoBorde: 2.5
          },
          {
            tipo: "rectangulo",
            x: 80,
            y: 140,
            ancho: 160,
            alto: 80,
            relleno: "#eff6ff",
            borde: "#1d4ed8",
            anchoBorde: 2.5
          },
          {
            tipo: "linea",
            x1: 160,
            y1: 60,
            x2: 160,
            y2: 140,
            borde: "#475569",
            anchoBorde: 1.5,
            discontinuo: true
          },
          {
            tipo: "texto",
            x: 168,
            y: 106,
            texto: "2 m",
            tamano: 13,
            peso: 700,
            ancla: "start"
          },
          {
            tipo: "texto",
            x: 160,
            y: 236,
            texto: "4 m",
            tamano: 14,
            peso: 700
          },
          {
            tipo: "texto",
            x: 248,
            y: 184,
            texto: "2 m",
            tamano: 14,
            peso: 700,
            ancla: "start"
          }
        ]
      },
      pregunta: "¿Cuál es el área total de la ventana? (Usa π ≈ 3,14.)",
      opciones: ["12,56 m²", "20,56 m²", "11,14 m²", "14,28 m²"],
      correcta: 3,
      explicacion: "La ventana se divide en un rectángulo y un semicírculo. El rectángulo mide 4 m de base y 2 m de altura, así que su área es 4 m × 2 m = 8 m². El semicírculo tiene radio 2 m; el área de un círculo completo sería π × r² = 3,14 × 2² = 3,14 × 4 = 12,56 m², y como es medio círculo se divide entre 2: 12,56 ÷ 2 = 6,28 m². El área total es 8 m² + 6,28 m² = 14,28 m². El valor 20,56 m² resultaría de sumar 8 m² más el círculo completo (12,56 m²) sin dividir entre 2."
    },
    {
      tema: "algebra",
      habilidad: "Ecuaciones lineales",
      dificultad: "Fácil",
      texto: "Un tanque de agua tiene inicialmente 40 litros y se llena con una llave que vierte 15 litros por minuto. Se desea que el tanque llegue a 280 litros.",
      pregunta: "¿Cuántos minutos deben transcurrir para que el tanque llegue a 280 litros?",
      opciones: ["12 minutos", "16 minutos", "18 minutos", "20 minutos"],
      correcta: 1,
      explicacion: "Si t es el número de minutos, el volumen de agua después de t minutos es 40 + 15t. Como debe llegar a 280 litros, se plantea 40 + 15t = 280. Al restar 40 en ambos lados queda 15t = 240 y, al dividir entre 15, t = 16 minutos. Se comprueba: 40 + 15 × 16 = 40 + 240 = 280 litros. En 12 minutos habría 220 litros, en 18 minutos 310 litros y en 20 minutos 340 litros, valores que no corresponden a 280 litros."
    },
    {
      tema: "algebra",
      habilidad: "Porcentajes",
      dificultad: "Fácil",
      texto: "El pasaje de bus urbano en una ciudad costaba $4.500 y la autoridad de transporte aprobó un aumento del 12 %.",
      pregunta: "¿Cuál es el nuevo precio del pasaje?",
      opciones: ["$4.540", "$4.950", "$5.040", "$5.400"],
      correcta: 2,
      explicacion: "El aumento se calcula como el 12 % de $4.500: 0,12 × 4.500 = 540 pesos. El nuevo precio es el anterior más el aumento: 4.500 + 540 = $5.040. También se obtiene multiplicando directamente por 1,12: 4.500 × 1,12 = 5.040. La opción $4.540 suma solo $40; $4.950 corresponde a un aumento del 10 % y $5.400 a un aumento del 20 %, no del 12 %."
    },
    {
      tema: "algebra",
      habilidad: "Proporcionalidad directa",
      dificultad: "Medio",
      texto: "Un automóvil recorre 180 km con 12 galones de gasolina en condiciones constantes.",
      pregunta: "¿Cuántos galones necesita para recorrer 450 km al mismo ritmo de consumo?",
      opciones: ["30 galones", "24 galones", "27 galones", "36 galones"],
      correcta: 0,
      explicacion: "El consumo es constante, así que la distancia y los galones son directamente proporcionales. Primero se halla el rendimiento: 180 km ÷ 12 galones = 15 km por galón. Para 450 km se necesitan 450 ÷ 15 = 30 galones. Otra forma: 450 km es 2,5 veces 180 km (450 ÷ 180 = 2,5), entonces se requieren 2,5 × 12 = 30 galones. Con 24 galones se recorrerían 360 km, con 27 galones 405 km y con 36 galones 540 km; por eso esas opciones no sirven para 450 km."
    },
    {
      tema: "algebra",
      habilidad: "Sistemas de ecuaciones",
      dificultad: "Medio",
      texto: "Para una función de cine se vendieron 120 boletas. Las boletas de adulto costaron $12.000 y las de niño $8.000. En total se recaudaron $1.280.000.",
      pregunta: "¿Cuántas boletas de niño se vendieron?",
      opciones: ["30 boletas", "60 boletas", "80 boletas", "40 boletas"],
      correcta: 3,
      explicacion: "Sean a el número de boletas de adulto y n el de boletas de niño. Se cumple a + n = 120 y 12.000a + 8.000n = 1.280.000. Como a = 120 − n, al reemplazar queda 12.000(120 − n) + 8.000n = 1.280.000, es decir, 1.440.000 − 12.000n + 8.000n = 1.280.000. Entonces −4.000n = −160.000 y n = 40 boletas de niño. Se comprueba: 80 boletas de adulto y 40 de niño son 120 boletas, y 80 × 12.000 + 40 × 8.000 = 960.000 + 320.000 = $1.280.000. Las 80 boletas corresponden a los adultos; 60 boletas de niño darían $1.200.000 y 30 darían $1.320.000, valores que no coinciden con lo recaudado."
    },
    {
      tema: "algebra",
      habilidad: "Sucesiones",
      dificultad: "Medio",
      texto: "En un auditorio, la primera fila tiene 18 sillas y cada fila siguiente tiene 2 sillas más que la anterior.",
      pregunta: "¿Cuántas sillas hay en la fila 12?",
      opciones: ["38 sillas", "40 sillas", "42 sillas", "44 sillas"],
      correcta: 1,
      explicacion: "El número de sillas por fila forma una sucesión aritmética con primer término 18 y diferencia 2. El término de la fila 12 es 18 + (12 − 1) × 2 = 18 + 11 × 2 = 18 + 22 = 40 sillas. También puede verse como 18 + 2 × 11, porque a partir de la primera fila hay 11 aumentos. La fila 11 tendría 38 sillas, la fila 13 tendría 42 y la fila 14 tendría 44; por eso 38, 42 y 44 no son la cantidad de la fila 12."
    },
    {
      tema: "algebra",
      habilidad: "Proporcionalidad compuesta",
      dificultad: "Difícil",
      texto: "En una fábrica, 6 máquinas producen 900 tornillos en 5 horas, todas trabajando al mismo ritmo.",
      pregunta: "¿Cuántos tornillos producen 10 máquinas en 8 horas?",
      opciones: ["1.440 tornillos", "1.500 tornillos", "2.400 tornillos", "3.000 tornillos"],
      correcta: 2,
      explicacion: "Primero se calcula la producción de una máquina en una hora: 900 ÷ (6 × 5) = 900 ÷ 30 = 30 tornillos por hora. Con 10 máquinas durante 8 horas se producen 10 × 8 × 30 = 2.400 tornillos. Otra forma es multiplicar 900 por las razones de cambio: (10/6) por más máquinas y (8/5) por más horas, lo que da 900 × (10/6) × (8/5) = 2.400. La opción 1.440 solo cambia las horas (900 × 8/5) y la opción 1.500 solo cambia las máquinas (900 × 10/6); la opción 3.000 no resulta de aplicar correctamente ambas razones."
    },
    {
      tema: "algebra",
      habilidad: "Ecuaciones cuadráticas",
      dificultad: "Difícil",
      texto: "Un docente propone el siguiente reto a sus estudiantes: la suma de los cuadrados de dos números enteros positivos consecutivos es 145.",
      pregunta: "¿Cuál es el mayor de esos dos números?",
      opciones: ["9", "8", "10", "12"],
      correcta: 0,
      explicacion: "Si el número menor es x, el mayor es x + 1. La condición indica que x² + (x + 1)² = 145. Al desarrollar: x² + x² + 2x + 1 = 145, es decir, 2x² + 2x − 144 = 0; al dividir entre 2 queda x² + x − 72 = 0. Al factorizar se obtiene (x + 9)(x − 8) = 0, de modo que x = 8 (la solución negativa se descarta porque los números deben ser positivos). Los números son 8 y 9, y se comprueba que 8² + 9² = 64 + 81 = 145. Por tanto, el mayor es 9. La opción 8 es el número menor; si el mayor fuera 10, la suma sería 10² + 11² = 221, y si fuera 12, sería 12² + 13² = 313."
    },
    {
      tema: "geometria",
      habilidad: "Perímetro",
      dificultad: "Fácil",
      texto: "Doña Rosa quiere cercar con una sola vuelta de alambre un lote rectangular de 18 m de largo por 11 m de ancho.",
      pregunta: "¿Cuántos metros de alambre necesita como mínimo?",
      opciones: ["29 m", "99 m", "116 m", "58 m"],
      correcta: 3,
      explicacion: "El perímetro de un rectángulo es la suma de sus cuatro lados: 2 × (largo + ancho) = 2 × (18 + 11) = 2 × 29 = 58 m. Ese es el mínimo de alambre para dar una vuelta completa. La opción 29 m es solo la mitad del perímetro (un largo más un ancho); 99 m es el área del lote (18 × 11) y 116 m es el doble del perímetro, que correspondería a dos vueltas de alambre."
    },
    {
      tema: "geometria",
      habilidad: "Área de trapecios",
      dificultad: "Fácil",
      texto: "Un lote tiene forma de trapecio, con bases de 14 m y 8 m y una altura de 6 m.",
      pregunta: "¿Cuál es el área del lote?",
      opciones: ["48 m²", "66 m²", "84 m²", "132 m²"],
      correcta: 1,
      explicacion: "El área de un trapecio se calcula con la fórmula A = (base mayor + base menor) × altura ÷ 2. Al reemplazar: A = (14 + 8) × 6 ÷ 2 = 22 × 6 ÷ 2 = 132 ÷ 2 = 66 m². La opción 132 m² resulta de olvidar dividir entre 2; 84 m² se obtiene al usar solo la base mayor (14 × 6) y 48 m² al usar solo la base menor (8 × 6), así que ninguna de esas tres calcula el área completa del trapecio."
    },
    {
      tema: "geometria",
      habilidad: "Semejanza",
      dificultad: "Medio",
      texto: "A la misma hora del día, una persona de 1,60 m de estatura proyecta una sombra de 2 m sobre el suelo, mientras que un árbol proyecta una sombra de 8 m.",
      pregunta: "¿Cuál es la altura del árbol?",
      opciones: ["4,0 m", "5,6 m", "6,4 m", "10,0 m"],
      correcta: 2,
      explicacion: "Los rayos del Sol llegan con el mismo ángulo, así que se forman dos triángulos rectángulos semejantes: la altura de cada objeto es proporcional a la longitud de su sombra. Por tanto, 1,60 ÷ 2 = h ÷ 8, donde h es la altura del árbol. Al despejar, h = 8 × 1,60 ÷ 2 = 12,8 ÷ 2 = 6,4 m. Se comprueba porque 1,60 ÷ 2 = 0,8 y 6,4 ÷ 8 = 0,8. La opción 10,0 m sumaría la estatura y la sombra de la persona; 4,0 m saldría de dividir 8 entre 2 y 5,6 m no conserva la proporción entre altura y sombra."
    },
    {
      tema: "geometria",
      habilidad: "Distancia entre puntos",
      dificultad: "Medio",
      texto: "En un plano cartesiano, un dron se desplaza en línea recta desde el punto P(−1, 3) hasta el punto Q(5, 11).",
      pregunta: "¿Cuál es la longitud del recorrido del dron?",
      opciones: ["10", "8", "12", "14"],
      correcta: 0,
      explicacion: "La distancia entre dos puntos (x₁, y₁) y (x₂, y₂) es √[(x₂ − x₁)² + (y₂ − y₁)²]. Aquí la diferencia en x es 5 − (−1) = 6 y la diferencia en y es 11 − 3 = 8. Entonces la distancia es √(6² + 8²) = √(36 + 64) = √100 = 10. La opción 14 es la suma de las diferencias (6 + 8), no la distancia; 8 es solo la diferencia en y, y 12 no corresponde al cálculo correcto."
    },
    {
      tema: "geometria",
      habilidad: "Área de figuras compuestas",
      dificultad: "Difícil",
      texto: "En una plaza cuadrada de 12 m de lado se construye un estanque circular de 6 m de diámetro. El resto de la plaza se cubrirá con césped. Usa π ≈ 3,14.",
      pregunta: "¿Qué área de la plaza quedará cubierta con césped?",
      opciones: ["30,96 m²", "87,48 m²", "125,16 m²", "115,74 m²"],
      correcta: 3,
      explicacion: "El área de la plaza cuadrada es 12 × 12 = 144 m². El estanque tiene 6 m de diámetro, así que su radio es 3 m, y su área es π × r² ≈ 3,14 × 3² = 3,14 × 9 = 28,26 m². El área que queda para el césped es 144 − 28,26 = 115,74 m². La opción 30,96 m² usaría por error el diámetro como radio (144 − 3,14 × 36 = 30,96); 125,16 m² restaría 3,14 × 6 sin elevar al cuadrado, y 87,48 m² restaría el doble del área del estanque."
    },
    {
      tema: "geometria",
      habilidad: "Volumen del cilindro",
      dificultad: "Difícil",
      texto: "Un tanque cilíndrico para almacenar agua tiene 3 m de radio y 4 m de altura. Usa π ≈ 3,14 y recuerda que 1 m³ equivale a 1.000 L.",
      pregunta: "¿Cuántos litros de agua puede contener el tanque como máximo?",
      opciones: ["37.680 L", "113.040 L", "56.520 L", "452.160 L"],
      correcta: 1,
      explicacion: "El volumen de un cilindro es V = π × r² × h. Al reemplazar: V ≈ 3,14 × 3² × 4 = 3,14 × 9 × 4 = 113,04 m³. Como cada metro cúbico equivale a 1.000 L, la capacidad es 113,04 × 1.000 = 113.040 L. La opción 452.160 L usaría el diámetro (6 m) como radio; 37.680 L corresponde a dividir entre 3 el resultado correcto y 56.520 L a dividirlo entre 2, errores que no corresponden a la fórmula del cilindro."
    },
    {
      tema: "estadistica",
      habilidad: "Moda",
      dificultad: "Fácil",
      texto: "En una tienda de ropa se registraron las tallas de las camisetas vendidas durante una mañana: S, M, S, L, M, S, M, S, XL y L.",
      pregunta: "¿Cuál es la moda de estas tallas?",
      opciones: ["S", "M", "L", "XL"],
      correcta: 0,
      explicacion: "La moda es el dato que más veces se repite. Al contar las tallas: S aparece 4 veces, M aparece 3 veces, L aparece 2 veces y XL aparece 1 vez. La talla con mayor frecuencia es S, así que esa es la moda. Las tallas M, L y XL tienen menos repeticiones y no superan las cuatro veces que aparece S."
    },
    {
      tema: "estadistica",
      habilidad: "Porcentajes",
      dificultad: "Fácil",
      texto: "En una encuesta realizada a 250 personas de un barrio, 90 afirmaron que siempre separan los residuos para reciclar.",
      pregunta: "¿Qué porcentaje de las personas encuestadas afirmó que siempre separa los residuos?",
      opciones: ["25 %", "40 %", "36 %", "64 %"],
      correcta: 2,
      explicacion: "El porcentaje se obtiene dividiendo la parte entre el total y multiplicando por 100: (90 ÷ 250) × 100 = 0,36 × 100 = 36 %. Se comprueba porque el 36 % de 250 es 0,36 × 250 = 90. La opción 64 % corresponde a las 160 personas que no afirmaron separar siempre los residuos (160 ÷ 250 = 0,64); 40 % correspondería a 100 personas (0,40 × 250 = 100), no a 90, y 25 % correspondería a 62,5 personas, así que ninguna de esas tres opciones representa a las 90 personas del enunciado."
    },
    {
      tema: "estadistica",
      habilidad: "Media ponderada",
      dificultad: "Medio",
      texto: "En un examen de Matemáticas presentado por 40 estudiantes, 20 obtuvieron una nota de 3,0; 12 obtuvieron 4,0 y los 8 restantes obtuvieron 5,0.",
      pregunta: "¿Cuál fue la nota promedio del grupo?",
      opciones: ["3,5", "3,7", "3,8", "4,0"],
      correcta: 1,
      explicacion: "Cuando los datos están agrupados se multiplica cada nota por su número de estudiantes: 20 × 3,0 = 60; 12 × 4,0 = 48, y 8 × 5,0 = 40. La suma total es 60 + 48 + 40 = 148 y el total de estudiantes es 20 + 12 + 8 = 40. El promedio es 148 ÷ 40 = 3,7. La opción 4,0 saldría de promediar simplemente 3,0, 4,0 y 5,0 sin tener en cuenta cuántos estudiantes obtuvieron cada nota, lo cual es incorrecto porque los grupos tienen tamaños diferentes; 3,5 y 3,8 no resultan de la suma ponderada."
    },
    {
      tema: "estadistica",
      habilidad: "Mediana",
      dificultad: "Medio",
      texto: "Las estaturas, en centímetros, de ocho jugadores de un equipo son 168, 175, 170, 182, 178, 165, 180 y 173.",
      pregunta: "¿Cuál es la mediana de estas estaturas?",
      opciones: ["173 cm", "175 cm", "176,5 cm", "174 cm"],
      correcta: 3,
      explicacion: "Primero se ordenan los datos de menor a mayor: 165, 168, 170, 173, 175, 178, 180 y 182. Como hay 8 datos (cantidad par), la mediana es el promedio de los dos valores centrales, que son el cuarto y el quinto: 173 y 175. Entonces la mediana es (173 + 175) ÷ 2 = 348 ÷ 2 = 174 cm. Las opciones 173 cm y 175 cm son solo uno de los valores centrales, no su promedio; 176,5 cm no corresponde a ningún cálculo correcto con los dos datos centrales."
    },
    {
      tema: "estadistica",
      habilidad: "Probabilidad complementaria",
      dificultad: "Medio",
      texto: "Un inspector revisa un lote de 12 bombillos y encuentra que 3 son defectuosos. Luego toma uno del lote al azar.",
      pregunta: "¿Cuál es la probabilidad de que el bombillo tomado NO sea defectuoso?",
      opciones: ["1/4", "1/3", "3/4", "4/5"],
      correcta: 2,
      explicacion: "De los 12 bombillos, 12 − 3 = 9 no son defectuosos. La probabilidad de que el bombillo tomado no sea defectuoso es casos favorables ÷ casos totales = 9/12. Al simplificar dividiendo numerador y denominador entre 3 se obtiene 3/4. La opción 1/4 es la probabilidad de que sí sea defectuoso (3/12 = 1/4); 1/3 y 4/5 no corresponden a la razón entre bombillos en buen estado y el total."
    },
    {
      tema: "estadistica",
      habilidad: "Probabilidad sin reemplazo",
      dificultad: "Difícil",
      texto: "Una urna contiene 6 esferas rojas y 4 esferas azules, todas iguales al tacto. Se extraen dos esferas al azar, una después de la otra, sin reponer la primera.",
      pregunta: "¿Cuál es la probabilidad de que las dos esferas extraídas sean rojas?",
      opciones: ["1/3", "9/25", "3/10", "4/15"],
      correcta: 0,
      explicacion: "Para que ambas sean rojas, la primera debe ser roja: hay 6 esferas rojas entre 10 en total, así que la probabilidad es 6/10 = 3/5. Como la esfera no se repone, quedan 9 esferas y solo 5 son rojas, de modo que la probabilidad de que la segunda también sea roja es 5/9. Se multiplican: (3/5) × (5/9) = 15/45 = 1/3. La opción 9/25 resultaría si se repusiera la primera esfera (3/5 × 3/5); 3/10 usa por error 10 como denominador en la segunda extracción (6/10 × 5/10), y 4/15 es la probabilidad de sacar primero una roja y luego una azul (6/10 × 4/9)."
    }
  ],

  "colombia/saber11/lectura-critica": [
    {
      tema: "comprension",
      habilidad: "Idea principal",
      dificultad: "Fácil",
      texto: "Muchas ciudades han empezado a cambiar parte de sus calles por ciclorrutas. Además de reducir la congestión, varios estudios han encontrado que los trayectos cortos en bicicleta disminuyen el ruido y mejoran la salud de quienes se desplazan a diario. Sin embargo, los comerciantes de algunas zonas temen que sus ventas bajen cuando se quitan parqueaderos.",
      pregunta: "¿Cuál es la idea principal del texto?",
      opciones: ["Las ciclorrutas son la única solución para la congestión de las ciudades.", "Las ciclorrutas traen beneficios, aunque también generan preocupaciones.", "Todos los comerciantes están en desacuerdo con las medidas ambientales.", "Los parqueaderos importan más que la salud de los ciudadanos."],
      correcta: 1,
      explicacion: "El texto presenta primero los beneficios de las ciclorrutas (menos congestión, menos ruido y mejor salud) y después, con la palabra «Sin embargo», una preocupación de algunos comerciantes. La respuesta correcta resume esas dos ideas. Las otras opciones exageran: no se dice que sea la única solución, que todos los comerciantes estén en desacuerdo ni que los parqueaderos importen más que la salud."
    },
    {
      tema: "comprension",
      habilidad: "Vocabulario en contexto",
      dificultad: "Medio",
      texto: "Cuando el equipo terminó último en el torneo, el entrenador no buscó culpables. Reunió a los jugadores y les dijo que la derrota era solo un tropiezo en un proceso largo. Al día siguiente, todos llegaron más temprano a practicar.",
      pregunta: "En el texto, ¿qué significa la palabra «tropiezo»?",
      opciones: ["Un castigo necesario.", "Una meta difícil de alcanzar.", "Un obstáculo pasajero que no impide continuar.", "Una falta grave de los jugadores."],
      correcta: 2,
      explicacion: "El entrenador dice que la derrota es «solo un tropiezo en un proceso largo» y, al día siguiente, el equipo vuelve a practicar. Eso indica que se trata de un obstáculo pasajero que no detiene el proceso. No es un castigo ni una falta grave, porque el entrenador no buscó culpables, y tampoco es una meta."
    },
    {
      tema: "inferencia",
      habilidad: "Inferencia",
      dificultad: "Medio",
      texto: "Aunque el museo anunció la apertura de una nueva sala, la fila para entrar daba la vuelta a la manzana. Algunos visitantes llevaban sombrillas y botellas de agua; otros revisaban la hora en sus celulares.",
      pregunta: "¿Qué se puede inferir del texto?",
      opciones: ["La espera era larga y hacía calor.", "El museo cerró sus puertas por la cantidad de gente.", "Los visitantes se aburrieron y decidieron irse.", "La nueva sala no era del interés del público."],
      correcta: 0,
      explicacion: "La fila que daba la vuelta a la manzana sugiere una espera larga, y las sombrillas y las botellas de agua sugieren que hacía calor. Nada en el texto dice que el museo cerrara, que la gente se fuera o que la sala no interesara; de hecho, la fila muestra lo contrario."
    },
    {
      tema: "inferencia",
      habilidad: "Propósito comunicativo",
      dificultad: "Medio",
      texto: "En el aviso de la biblioteca se lee: «Para mantener el silencio en la sala de lectura, los celulares deben permanecer en modo vibrar. Las llamadas se atienden en el pasillo del primer piso».",
      pregunta: "¿Qué se busca con las normas del aviso?",
      opciones: ["Prohibir el uso de celulares en todo el edificio.", "Obligar a los usuarios a contestar rápido.", "Evitar que los libros se dañen.", "Que las llamadas no interrumpan a quienes leen."],
      correcta: 3,
      explicacion: "El aviso pide dejar los celulares en modo vibrar y atender las llamadas en el pasillo para mantener el silencio en la sala de lectura. Por eso busca que las llamadas no interrumpan a quienes leen. No prohíbe los celulares: permite usarlos en modo vibrar y atender llamadas en otro lugar."
    },
    {
      tema: "argumentos",
      habilidad: "Evaluar argumentos",
      dificultad: "Difícil",
      texto: "Un columnista escribe: «Si los estudiantes usaran tablets en todas las clases, aprenderían más rápido. Lo digo porque mi sobrino, que usa una tablet para estudiar, sacó las mejores notas de su curso».",
      pregunta: "¿Cuál es la principal debilidad del argumento del columnista?",
      opciones: ["No explica qué es una tablet.", "Generaliza a partir de un solo caso personal.", "Utiliza palabras demasiado difíciles.", "No menciona la marca de la tablet."],
      correcta: 1,
      explicacion: "El columnista concluye que todos los estudiantes aprenderían más rápido con tablets, pero solo presenta la experiencia de su sobrino. Un caso aislado no basta para demostrar una regla general. Ese error se llama generalizar a partir de un caso personal; los otros puntos no afectan la fuerza del argumento."
    },

    {
      tema: "comprension",
      habilidad: "Infografía · Información local",
      dificultad: "Medio",
      texto: "La personera de un colegio presentó esta infografía con los resultados de una encuesta sobre el formato en el que más leen los estudiantes de grado 11.º.",
      visual: {
        tipo: "infografia",
        estilo: "infografia",
        titulo: "¿Cómo leemos los estudiantes de 11.º?",
        descripcion: "Infografía de una encuesta a 200 estudiantes de grado 11.º sobre el formato en el que más leen: libro impreso 48 %, celular 32 %, tableta o computador 14 % y audiolibro 6 %. Cada estudiante eligió un solo formato principal.",
        subtitulo: "Encuesta a 200 estudiantes de grado 11.º · cada uno eligió un solo formato principal",
        bloques: [
          {
            dato: "48 %",
            titulo: "Libro impreso",
            texto: "El formato más elegido para estudiar y leer por gusto."
          },
          {
            dato: "32 %",
            titulo: "Celular",
            texto: "Se usa sobre todo para leer noticias, cuentos cortos y redes."
          },
          {
            dato: "14 %",
            titulo: "Tableta o computador",
            texto: "Se prefiere para consultar información y hacer tareas."
          },
          {
            dato: "6 %",
            titulo: "Audiolibro",
            texto: "Se escucha principalmente en el transporte."
          }
        ],
        nota: "La encuesta se aplicó en marzo a todos los estudiantes de grado 11.º del colegio."
      },
      pregunta: "Según la infografía, ¿cuántos estudiantes prefieren leer principalmente en el celular?",
      opciones: ["32 estudiantes", "48 estudiantes", "64 estudiantes", "96 estudiantes"],
      correcta: 2,
      explicacion: "La infografía indica que el 32 % de los 200 estudiantes encuestados prefiere el celular. Para calcular cuántos son, se multiplica 200 × 32 ÷ 100 = 64 estudiantes. La opción 32 estudiantes confunde el porcentaje con la cantidad; 48 estudiantes confunde el 48 % del libro impreso con una cantidad de estudiantes, y 96 estudiantes es el 48 % del total, que prefiere el libro impreso."
    },

    {
      tema: "inferencia",
      habilidad: "Caricatura · Sentido implícito",
      dificultad: "Medio",
      texto: "En una caricatura publicada en el periódico escolar se ve a dos estudiantes frente a un cartel del colegio.",
      visual: {
        tipo: "figura",
        titulo: "Caricatura: el día sin celular",
        descripcion: "Caricatura de dos estudiantes frente a un cartel que dice «Hoy: día sin celular. Conversa cara a cara». El estudiante de la izquierda sostiene un celular y dice «¡Lo comparto en mis redes!», mientras su compañera le pregunta «¿Hoy no era sin celular?».",
        ancho: 340,
        alto: 240,
        elementos: [
          {
            tipo: "rectangulo",
            x: 110,
            y: 10,
            ancho: 118,
            alto: 76,
            relleno: "#fef3c7",
            borde: "#b45309",
            radio: 6,
            anchoBorde: 2
          },
          {
            tipo: "texto",
            x: 169,
            y: 27,
            texto: "HOY",
            tamano: 10,
            color: "#92400e",
            peso: 700
          },
          {
            tipo: "texto",
            x: 169,
            y: 44,
            texto: "DÍA SIN",
            tamano: 13,
            color: "#7c2d12",
            peso: 800
          },
          {
            tipo: "texto",
            x: 169,
            y: 59,
            texto: "CELULAR",
            tamano: 13,
            color: "#7c2d12",
            peso: 800
          },
          {
            tipo: "texto",
            x: 169,
            y: 75,
            texto: "Conversa cara a cara",
            tamano: 9.5,
            color: "#92400e",
            peso: 600
          },
          {
            tipo: "poligono",
            puntos: [[46, 62], [62, 62], [53, 78]],
            relleno: "#ffffff",
            borde: "#334155",
            anchoBorde: 1.5
          },
          {
            tipo: "rectangulo",
            x: 6,
            y: 8,
            ancho: 98,
            alto: 54,
            relleno: "#ffffff",
            borde: "#334155",
            radio: 10,
            anchoBorde: 1.5
          },
          {
            tipo: "texto",
            x: 55,
            y: 27,
            texto: "¡Lo comparto",
            tamano: 11.5,
            color: "#0f172a",
            peso: 700
          },
          {
            tipo: "texto",
            x: 55,
            y: 44,
            texto: "en mis redes!",
            tamano: 11.5,
            color: "#0f172a",
            peso: 700
          },
          {
            tipo: "poligono",
            puntos: [[270, 62], [286, 62], [277, 78]],
            relleno: "#ffffff",
            borde: "#334155",
            anchoBorde: 1.5
          },
          {
            tipo: "rectangulo",
            x: 234,
            y: 8,
            ancho: 100,
            alto: 54,
            relleno: "#ffffff",
            borde: "#334155",
            radio: 10,
            anchoBorde: 1.5
          },
          {
            tipo: "texto",
            x: 284,
            y: 27,
            texto: "¿Hoy no era",
            tamano: 11.5,
            color: "#0f172a",
            peso: 700
          },
          {
            tipo: "texto",
            x: 284,
            y: 44,
            texto: "sin celular?",
            tamano: 11.5,
            color: "#0f172a",
            peso: 700
          },
          {
            tipo: "linea",
            x1: 8,
            y1: 235,
            x2: 332,
            y2: 235,
            borde: "#94a3b8",
            anchoBorde: 2
          },
          {
            tipo: "rectangulo",
            x: 46,
            y: 204,
            ancho: 11,
            alto: 28,
            relleno: "#1e3a8a",
            borde: "#1e3a8a",
            radio: 3
          },
          {
            tipo: "rectangulo",
            x: 64,
            y: 204,
            ancho: 11,
            alto: 28,
            relleno: "#1e3a8a",
            borde: "#1e3a8a",
            radio: 3
          },
          {
            tipo: "rectangulo",
            x: 42,
            y: 228,
            ancho: 17,
            alto: 7,
            relleno: "#0f172a",
            borde: "#0f172a",
            radio: 3
          },
          {
            tipo: "rectangulo",
            x: 62,
            y: 228,
            ancho: 17,
            alto: 7,
            relleno: "#0f172a",
            borde: "#0f172a",
            radio: 3
          },
          {
            tipo: "rectangulo",
            x: 38,
            y: 146,
            ancho: 44,
            alto: 58,
            relleno: "#2563eb",
            borde: "#1e3a8a",
            radio: 9,
            anchoBorde: 2
          },
          {
            tipo: "circulo",
            cx: 60,
            cy: 122,
            radio: 19,
            relleno: "#f2c48d",
            borde: "#92400e",
            anchoBorde: 2
          },
          {
            tipo: "path",
            d: "M41 120 Q44 96 64 99 Q82 97 80 120 Q72 108 58 109 Q48 108 41 120 Z",
            relleno: "#1f2937",
            borde: "#1f2937"
          },
          {
            tipo: "circulo",
            cx: 53,
            cy: 124,
            radio: 1.6,
            relleno: "#1f2937",
            borde: "#1f2937"
          },
          {
            tipo: "circulo",
            cx: 67,
            cy: 124,
            radio: 1.6,
            relleno: "#1f2937",
            borde: "#1f2937"
          },
          {
            tipo: "linea",
            x1: 82,
            y1: 160,
            x2: 94,
            y2: 169,
            borde: "#f2c48d",
            anchoBorde: 6
          },
          {
            tipo: "rectangulo",
            x: 90,
            y: 150,
            ancho: 17,
            alto: 30,
            relleno: "#0f172a",
            borde: "#111827",
            radio: 2.5,
            anchoBorde: 2
          },
          {
            tipo: "rectangulo",
            x: 93,
            y: 154,
            ancho: 11,
            alto: 21,
            relleno: "#93c5fd",
            borde: "#93c5fd",
            radio: 1
          },
          {
            tipo: "rectangulo",
            x: 266,
            y: 204,
            ancho: 11,
            alto: 28,
            relleno: "#166534",
            borde: "#166534",
            radio: 3
          },
          {
            tipo: "rectangulo",
            x: 284,
            y: 204,
            ancho: 11,
            alto: 28,
            relleno: "#166534",
            borde: "#166534",
            radio: 3
          },
          {
            tipo: "rectangulo",
            x: 262,
            y: 228,
            ancho: 17,
            alto: 7,
            relleno: "#0f172a",
            borde: "#0f172a",
            radio: 3
          },
          {
            tipo: "rectangulo",
            x: 282,
            y: 228,
            ancho: 17,
            alto: 7,
            relleno: "#0f172a",
            borde: "#0f172a",
            radio: 3
          },
          {
            tipo: "rectangulo",
            x: 258,
            y: 146,
            ancho: 44,
            alto: 58,
            relleno: "#15803d",
            borde: "#166534",
            radio: 9,
            anchoBorde: 2
          },
          {
            tipo: "linea",
            x1: 260,
            y1: 162,
            x2: 240,
            y2: 152,
            borde: "#d99a6c",
            anchoBorde: 6
          },
          {
            tipo: "circulo",
            cx: 238,
            cy: 151,
            radio: 4,
            relleno: "#d99a6c",
            borde: "#7c2d12"
          },
          {
            tipo: "linea",
            x1: 300,
            y1: 162,
            x2: 312,
            y2: 186,
            borde: "#d99a6c",
            anchoBorde: 6
          },
          {
            tipo: "circulo",
            cx: 280,
            cy: 122,
            radio: 19,
            relleno: "#d99a6c",
            borde: "#7c2d12",
            anchoBorde: 2
          },
          {
            tipo: "path",
            d: "M261 120 Q264 97 283 99 Q301 97 299 122 Q296 108 279 109 Q268 110 261 120 Z",
            relleno: "#3f2a1d",
            borde: "#3f2a1d"
          },
          {
            tipo: "circulo",
            cx: 273,
            cy: 124,
            radio: 1.6,
            relleno: "#3f2a1d",
            borde: "#3f2a1d"
          },
          {
            tipo: "circulo",
            cx: 287,
            cy: 124,
            radio: 1.6,
            relleno: "#3f2a1d",
            borde: "#3f2a1d"
          }
        ]
      },
      pregunta: "¿Qué crítica presenta la caricatura?",
      opciones: ["Que se puede participar en una campaña contra el uso excesivo del celular sin dejar de usarlo.", "Que los estudiantes prefieren conversar cara a cara antes que usar las redes sociales.", "Que las campañas del colegio siempre fracasan porque nadie las conoce.", "Que el celular sirve únicamente para compartir anuncios del colegio."],
      correcta: 0,
      explicacion: "El cartel invita a un «día sin celular» y a conversar cara a cara, pero el estudiante de la izquierda usa el celular para compartir la campaña en sus redes mientras su compañera le recuerda que ese día era sin celular. La caricatura critica esa contradicción: participar en la campaña sin dejar de usar el celular. No dice que los estudiantes prefieran conversar cara a cara, que las campañas siempre fracasen ni que el celular sirva únicamente para compartir anuncios."
    },

    {
      tema: "argumentos",
      habilidad: "Afiche · Estrategia persuasiva",
      dificultad: "Fácil",
      texto: "En la cartelera de un barrio aparece este afiche de una campaña de lectura.",
      visual: {
        tipo: "infografia",
        estilo: "afiche",
        titulo: "Afiche de la campaña «Leer nos acerca»",
        descripcion: "Afiche de una campaña de lectura con dos bloques: «20 min de lectura al día» para mejorar la concentración y ampliar el vocabulario, y «Gratis» en la Biblioteca al parque, con libros, wifi y talleres para todas las edades. Al pie indica que abre de lunes a sábado en la Carrera 5 n.º 12-30.",
        subtitulo: "Campaña de lectura del barrio",
        bloques: [
          {
            dato: "20 min",
            titulo: "de lectura al día",
            texto: "Mejora tu concentración y amplía tu vocabulario."
          },
          {
            dato: "Gratis",
            titulo: "Biblioteca al parque",
            texto: "Libros, wifi y talleres para todas las edades."
          }
        ],
        nota: "Abierta de lunes a sábado · Carrera 5 n.º 12-30"
      },
      pregunta: "¿Con qué recurso principal busca convencer el afiche a quienes lo leen?",
      opciones: ["Cita estudios científicos con los nombres de sus autores.", "Presenta una queja contra las personas que no leen.", "Compara los precios de las librerías del barrio.", "Muestra un beneficio fácil de lograr y lo asocia con un servicio gratuito y cercano."],
      correcta: 3,
      explicacion: "El afiche propone algo sencillo de cumplir —leer 20 minutos al día— y promete beneficios claros, como mejorar la concentración y ampliar el vocabulario. Además, asocia la lectura con un servicio gratuito y cercano, la Biblioteca al parque. No cita estudios científicos, no se queja de quienes no leen ni compara precios de librerías."
    },

    {
      tema: "comprension",
      habilidad: "Etiqueta · Información local",
      dificultad: "Fácil",
      texto: "Un estudiante lee la etiqueta de un paquete de galletas antes de comerlas.",
      visual: {
        tipo: "infografia",
        estilo: "etiqueta",
        titulo: "Galletas integrales de avena · La Espiga",
        descripcion: "Etiqueta de un paquete de galletas integrales de avena La Espiga. Contenido neto: 180 g (6 galletas de 30 g). Ingredientes: harina integral de trigo, avena (25 %), azúcar, aceite de girasol, huevo y canela. Información nutricional por porción (2 galletas, 60 g): 140 kcal, azúcares 6 g y fibra 3 g. Conservar en lugar fresco y seco.",
        subtitulo: "Producto de panadería · La Espiga",
        bloques: [
          {
            dato: "180 g",
            titulo: "Contenido neto",
            texto: "6 galletas de 30 g cada una."
          },
          {
            titulo: "Ingredientes",
            texto: "Harina integral de trigo, avena (25 %), azúcar, aceite de girasol, huevo y canela."
          },
          {
            titulo: "Información nutricional",
            texto: "Por porción (2 galletas, 60 g): 140 kcal, azúcares 6 g y fibra 3 g."
          }
        ],
        nota: "Conservar en lugar fresco y seco."
      },
      pregunta: "Según la etiqueta, ¿cuál de estas afirmaciones es correcta?",
      opciones: ["El producto no contiene azúcar entre sus ingredientes.", "Una porción de dos galletas aporta 3 g de fibra.", "La avena es el ingrediente que está en mayor cantidad.", "El paquete rinde para seis porciones."],
      correcta: 1,
      explicacion: "La información nutricional dice que una porción son 2 galletas (60 g) y que esa porción aporta 3 g de fibra. La etiqueta sí incluye azúcar entre los ingredientes y anuncia 6 g de azúcares por porción. La avena no es el ingrediente en mayor cantidad: en la lista aparece después de la harina integral de trigo, y los ingredientes se enumeran de mayor a menor cantidad. El paquete trae 6 galletas, es decir, 3 porciones de 2 galletas, no 6 porciones."
    },

    {
      tema: "argumentos",
      habilidad: "Supuesto del argumento",
      dificultad: "Difícil",
      texto: "En un debate sobre seguridad, un concejal afirma: «Si abrimos la biblioteca pública hasta la medianoche, los jóvenes dejarán de reunirse en las esquinas y bajará la inseguridad del municipio. La biblioteca tiene computadores y libros; por eso, mientras más horas esté abierta, menos jóvenes habrá en la calle a altas horas de la noche».",
      pregunta: "¿Cuál de los siguientes supuestos es necesario para que el argumento del concejal sea válido?",
      opciones: ["Todos los jóvenes del municipio saben usar computadores.", "Las bibliotecas públicas de las ciudades vecinas también abren hasta la medianoche.", "Los jóvenes que se reúnen en las esquinas a altas horas irían a la biblioteca si estuviera abierta y no buscarían otro lugar.", "La inseguridad del municipio se debe únicamente a los jóvenes que se reúnen en las esquinas."],
      correcta: 2,
      explicacion: "El concejal pasa de una medida —abrir la biblioteca hasta la medianoche— a una consecuencia —que menos jóvenes estarán en la calle—. Para que ese paso sea válido, debe suponer que los jóvenes que hoy se reúnen en las esquinas usarían la biblioteca si estuviera abierta; si no lo hicieran, la medida no lograría sacarlos de la calle. Saber usar computadores no es necesario, porque también hay libros; lo que hagan las bibliotecas vecinas no afecta el argumento; y atribuir toda la inseguridad a los jóvenes es una afirmación mucho más fuerte de lo que el argumento necesita."
    },
    {
      tema: "comprension",
      habilidad: "Síntesis del relato",
      dificultad: "Fácil",
      texto: "El cuaderno extraviado\nAquella mañana, Andrés encontró bajo una banca del patio un cuaderno de tapas azules. Al abrirlo vio que estaba lleno de ejercicios de física resueltos con una letra muy ordenada. En la última página, alguien había escrito: «Si encuentras este cuaderno, devuélvelo a Camila, del curso 11-B; lo necesito para el examen del viernes». Andrés pensó en quedárselo: las soluciones le ahorrarían varias horas de estudio. Durante todo el recreo estuvo dudando, con el cuaderno apretado contra el pecho. Sin embargo, recordó las noches que él mismo había pasado repasando sin ayuda. Al final del día buscó a Camila, le entregó el cuaderno y le pidió que le explicara un ejercicio. Ella aceptó, y los dos terminaron estudiando juntos en la biblioteca.",
      pregunta: "¿Qué resume mejor lo que ocurre en el relato del cuaderno extraviado?",
      opciones: ["Andrés se queda con el cuaderno y aprueba el examen gracias a las soluciones de Camila.", "Andrés duda entre aprovechar las soluciones y devolver el cuaderno, y termina devolviéndolo y estudiando con Camila.", "Camila pierde el cuaderno y culpa a Andrés de haberlo escondido.", "Andrés y Camila se conocen porque ella le pide prestado su cuaderno de física."],
      correcta: 1,
      explicacion: "El relato cuenta que Andrés piensa quedarse con el cuaderno para ahorrar estudio, pero recuerda sus propias noches de esfuerzo, decide devolverlo y acaba estudiando con Camila. Por eso la opción 1 es la síntesis adecuada. La 0 contradice el desenlace, pues Andrés sí devuelve el cuaderno; la 2 inventa un reclamo de Camila que no aparece, y la 3 invierte la situación, ya que el cuaderno es de Camila, no de Andrés."
    },
    {
      tema: "comprension",
      habilidad: "Punto de vista",
      dificultad: "Medio",
      texto: "Turismo con vecinos\nCada vez más visitantes recorren los barrios antiguos de nuestras ciudades. Para muchos comerciantes, esa llegada es una bendición; para no pocos residentes, en cambio, se ha vuelto una molestia: el ruido se prolonga hasta la madrugada, los arriendos suben y las tiendas de siempre son reemplazadas por cafeterías idénticas. No creo que la solución sea levantar muros ni ahuyentar a los viajeros. El turismo puede financiar la restauración de casas viejas y dar trabajo a guías y artesanos. El problema no está en la visita misma, sino en la ausencia de reglas que protejan a quienes viven allí. Si el municipio fijara horarios, cupos máximos y una parte del impuesto al hospedaje para mejorar los barrios, los vecinos tendrían razones para recibir a los visitantes como aliados y no como una amenaza.",
      pregunta: "¿Qué postura defiende la autora de la columna?",
      opciones: ["Los visitantes deben ser expulsados de los barrios antiguos para proteger a los residentes.", "El turismo en barrios antiguos solo beneficia a los comerciantes y perjudica a todos los vecinos.", "El turismo puede ser beneficioso si se regula para proteger a los residentes.", "Las cafeterías idénticas deben sustituir a las tiendas tradicionales para atraer viajeros."],
      correcta: 2,
      explicacion: "La autora rechaza ahuyentar a los viajeros, reconoce que el turismo puede restaurar casas y dar trabajo, y propone horarios, cupos e impuestos para los barrios: esa es la postura de la opción 2. La 0 y la 1 son contrarias a lo que dice, pues ella no quiere levantar muros ni cree que todo sea perjuicio. La 3 atribuye a la autora una idea que critica, ya que menciona las cafeterías idénticas como parte del problema."
    },
    {
      tema: "comprension",
      habilidad: "Comprensión del propósito",
      dificultad: "Medio",
      texto: "Entre 1783 y 1816, la Real Expedición Botánica recorrió buena parte del territorio del Nuevo Reino de Granada. Dirigida por el sacerdote José Celestino Mutis, la expedición no se limitó a recolectar plantas: herborizó, dibujó y clasificó miles de especies, y levantó mapas y observaciones sobre el clima y la geografía. También formó a jóvenes criollos en el manejo de instrumentos y en el registro metódico de datos; entre ellos destacó Francisco José de Caldas, quien llegó a ser conocido como «el Sabio». La empresa contó con el respaldo del virreinato y debió sortear la falta de recursos, los caminos difíciles y las enfermedades. Sus resultados circularon poco en su época, pero dejaron un archivo de láminas y manuscritos que todavía hoy consultan los botánicos.",
      pregunta: "¿Qué aspecto de la Expedición Botánica destaca el fragmento, además de la recolección de plantas?",
      opciones: ["La formación de investigadores locales y la producción de registros científicos.", "La exportación inmediata de las especies descubiertas a Europa.", "La resolución de todos los problemas económicos del virreinato.", "La publicación de sus resultados en libros populares durante esos años."],
      correcta: 0,
      explicacion: "El texto señala que la expedición dibujó, clasificó y levantó mapas, y que formó a jóvenes criollos como Caldas en el manejo de instrumentos y el registro de datos; eso corresponde a la opción 0. La 1 habla de exportación inmediata, tema que no se menciona; la 2 exagera, pues el fragmento solo habla de respaldo del virreinato y de dificultades; y la 3 contradice el final, que dice que los resultados circularon poco en su época."
    },
    {
      tema: "comprension",
      habilidad: "Propósito de una norma",
      dificultad: "Fácil",
      texto: "Normas para el uso del laboratorio de química\n1. Ingresa solo con la autorización del docente.\n2. Usa gafas y bata durante toda la práctica.\n3. No pruebes ninguna sustancia ni acerques alimentos a las mesas.\n4. Si derramas un líquido, avisa de inmediato al docente y no intentes recogerlo por tu cuenta.\n5. Al terminar, lava los instrumentos y deja tu puesto limpio.\nEl incumplimiento de estas normas puede ocasionar la suspensión de la práctica.",
      pregunta: "¿Para qué se incluye la norma sobre avisar al docente cuando se derrama un líquido?",
      opciones: ["Para que el docente calcule la cantidad de líquido que se desperdició.", "Para que los estudiantes puedan repetir la práctica sin autorización.", "Para que el puesto quede limpio antes de empezar.", "Para que el derrame se maneje con seguridad y no aumente el riesgo."],
      correcta: 3,
      explicacion: "La norma 4 pide avisar de inmediato y no recoger el líquido por cuenta propia, lo que busca controlar el derrame con seguridad, como plantea la opción 3. Las opciones 0 y 1 no tienen respaldo en el reglamento: no se habla de medir el líquido ni de repetir prácticas. La 2 confunde esta norma con la número 5, que se refiere a la limpieza al terminar la práctica, no antes de empezar."
    },
    {
      tema: "comprension",
      habilidad: "Comprensión de relaciones",
      dificultad: "Medio",
      texto: "Cuando una abeja obrera encuentra una fuente abundante de néctar, regresa a la colmena y ejecuta una danza frente a sus compañeras. El patrón de ese baile no es un adorno: codifica información. Si el alimento está cerca, la abeja describe círculos; si está lejos, dibuja ochos y agita el abdomen. La orientación del recorrido respecto al sol indica la dirección del vuelo, y la duración de la parte vibratoria se relaciona con la distancia. Las demás obreras tocan a la bailarina, perciben su olor y siguen el recorrido antes de salir. Así, decenas de individuos pueden localizar la misma flor sin que ninguno la haya visto. Este descubrimiento, estudiado por el austriaco Karl von Frisch, mostró que un insecto con un cerebro diminuto es capaz de transmitir un mensaje complejo y cambiar el comportamiento de todo su grupo.",
      pregunta: "Según el texto, ¿qué papel cumple la danza de la abeja que encontró alimento?",
      opciones: ["Indica a las obreras que abandonen la colmena porque el alimento se agotó.", "Sirve solo para que la abeja muestre que está cansada después del vuelo.", "Comunica dirección y distancia del alimento para que otras obreras puedan encontrarlo.", "Evita que las demás abejas salgan a buscar néctar fuera de la colmena."],
      correcta: 2,
      explicacion: "El texto explica que el patrón de la danza codifica información: la orientación respecto al sol indica la dirección y la duración de la vibración se relaciona con la distancia, de modo que otras obreras localizan la flor. Esa es la opción 2. Las opciones 0 y 3 dicen lo contrario del propósito de la danza, que es llevar a otras abejas hacia el alimento. La 1 reduce el baile a una señal de cansancio, cuando el fragmento lo presenta como un mensaje complejo."
    },
    {
      tema: "comprension",
      habilidad: "Vocabulario en contexto",
      dificultad: "Medio",
      texto: "La abuela de Tomás tenía un taller de alfarería al fondo de la casa. Una tarde, el niño quiso hacer un jarrón para el cumpleaños de su madre y se sentó al torno con prisa. Golpeaba el barro, lo levantaba demasiado rápido y, una y otra vez, la vasija se desplomaba. Entonces la abuela le puso la mano sobre el hombro y le dijo: «El barro no se apura». Le explicó que cada vuelta del torno debía esperar a que la humedad se asentara, y que forzar la arcilla solo lograba que se agrietara. Tomás respetó el ritmo, y al anochecer terminó un jarrón torcido, pero entero. Cuando su madre lo recibió, él entendió que la frase de su abuela no hablaba únicamente de cerámica.",
      pregunta: "¿Qué significa la frase «el barro no se apura» en el contexto del relato?",
      opciones: ["Que la arcilla debe comprarse con anticipación para que esté seca.", "Que ciertos procesos exigen respetar su ritmo y no pueden forzarse.", "Que los niños no tienen la paciencia necesaria para trabajar la cerámica.", "Que el torno debe girar más despacio cuando la vasija es pequeña."],
      correcta: 1,
      explicacion: "La abuela explica que hay que esperar a que la humedad se asiente y que forzar la arcilla la agrieta; al final, Tomás comprende que la frase no se refería solo a la cerámica. Por eso significa que ciertos procesos exigen respetar su ritmo, como dice la opción 1. La 0 y la 3 se quedan en detalles técnicos que el texto no afirma, y la 2 convierte una enseñanza general en una crítica a los niños que el relato no hace."
    },
    {
      tema: "comprension",
      habilidad: "Ideas principales",
      dificultad: "Medio",
      texto: "Cada mañana, millones de personas barren, cocinan, cuidan a los enfermos y acompañan a los niños sin recibir un salario. Esa labor se ha llamado tradicionalmente «trabajo de cuidados» y, aunque sostiene la vida de las familias y permite que otros trabajen fuera de casa, rara vez aparece en las cuentas nacionales. La carga no se reparte por igual: en la mayoría de los países son las mujeres quienes dedican más horas al cuidado no remunerado, lo que reduce su tiempo disponible para estudiar, trabajar o descansar. Algunos economistas sostienen que si ese trabajo se valorara y se redistribuyera —por ejemplo, con licencias de paternidad más amplias y servicios públicos de cuidado—, aumentaría la participación laboral femenina y se reducirían las desigualdades. El debate, por tanto, no es solo doméstico: también es una cuestión de política pública.",
      pregunta: "¿Cuál es la idea central del texto sobre el trabajo de cuidados?",
      opciones: ["Las mujeres prefieren trabajar en el hogar antes que en empleos remunerados.", "Las cuentas nacionales ya incluyen el valor de todas las tareas domésticas.", "Cuidar a los niños debe ser una tarea exclusiva de las familias.", "El trabajo no remunerado de cuidados sostiene la economía y requiere políticas que lo valoren y redistribuyan."],
      correcta: 3,
      explicacion: "El texto define el trabajo de cuidados, muestra que sostiene a las familias y a la economía, señala que recae sobre todo en las mujeres y propone valorarlo y redistribuirlo mediante políticas públicas. Esa es la opción 3. La 0 nunca se afirma: la desigualdad se explica por la carga del cuidado, no por preferencias. La 1 contradice el texto, que dice que ese trabajo rara vez aparece en las cuentas nacionales. La 2 se opone a la propuesta de servicios públicos y licencias de paternidad."
    },
    {
      tema: "comprension",
      habilidad: "Relaciones causales",
      dificultad: "Medio",
      texto: "En la Amazonía, los árboles cumplen una función parecida a la de una bomba de agua. Sus raíces absorben la humedad del suelo y la liberan en la atmósfera mediante la transpiración; esa humedad forma nubes que después viajan hacia el centro y el sur del continente. Los científicos llaman a este flujo «ríos voladores». El mecanismo depende de la cobertura vegetal: cuando se talan grandes extensiones, se libera menos vapor, llueve menos y el propio bosque se vuelve más seco y vulnerable a los incendios. El efecto no se queda en la región: buena parte de la lluvia que riega los cultivos del sur de Brasil y de otros países vecinos proviene de esos ríos invisibles. Por eso, los investigadores advierten que la deforestación amazónica es un asunto que concierne a todo el continente y no solo a los países donde está el bosque.",
      pregunta: "¿Qué relación explica el texto entre los árboles amazónicos y la lluvia?",
      opciones: ["Los árboles liberan humedad que forma nubes y abastece de lluvia a regiones cercanas y lejanas.", "Los árboles absorben las nubes del océano y las llevan hasta el interior del continente.", "La lluvia de la Amazonía proviene únicamente de los incendios forestales.", "La tala de árboles aumenta la humedad atmosférica y provoca más lluvias."],
      correcta: 0,
      explicacion: "El texto explica que los árboles liberan humedad mediante la transpiración, que esa humedad forma nubes y viaja hacia el centro y el sur del continente, y que riega cultivos de países vecinos. Esa es la opción 0. La 1 atribuye a los árboles una función de transporte de nubes oceánicas que no se menciona. La 2 reduce la lluvia a los incendios, cuando el texto dice que el bosque se vuelve más vulnerable a ellos al talarse. La 3 invierte la relación: según el fragmento, talar reduce el vapor y la lluvia."
    },
    {
      tema: "comprension",
      habilidad: "Conflicto del relato",
      dificultad: "Fácil",
      texto: "El árbol del antejardín\nCuando la familia Ríos se mudó a la casa contigua, la higuera del antejardín ya tenía más de cuarenta años. Doña Marta la quería porque daba sombra al comedor y porque su nieto aprendió a trepar en ella. Los Ríos, en cambio, se quejaron: las ramas tapaban la luz de la ventana y las raíces levantaban los ladrillos del andén. Al principio hubo portazos y mensajes escritos en la puerta. Un domingo, don Luis, el hijo de doña Marta, propuso una salida: llamar a un jardinero para podar solo las ramas que estorbaban a los vecinos y proteger las raíces con una rejilla. Los Ríos aceptaron. La higuera siguió en pie, y las dos familias descubrieron que el problema no era el árbol, sino la falta de una conversación.",
      pregunta: "¿Cuál es el conflicto central que presenta el relato de la higuera?",
      opciones: ["Un niño se lastima al trepar a una higuera y su familia culpa a los vecinos.", "Dos familias discuten por quién debe pagar la poda de un árbol plantado en terreno público.", "Dos familias vecinas chocan por la sombra y las raíces de un árbol, hasta que proponen una solución común.", "Una familia quiere vender su casa, pero la otra se niega porque el árbol es patrimonio del barrio."],
      correcta: 2,
      explicacion: "El conflicto surge porque doña Marta aprecia la higuera y la familia Ríos se queja de que las ramas tapan la luz y las raíces levantan el andén; la poda y la rejilla permiten un acuerdo. Esa es la opción 2. La 0 y la 3 inventan hechos que no aparecen, como una caída del nieto o una venta de la casa. La 1 añade una discusión sobre dinero y propiedad pública que el relato tampoco menciona."
    },
    {
      tema: "comprension",
      habilidad: "Tesis del ensayo",
      dificultad: "Difícil",
      texto: "Cada vez que aparece un nuevo medio de comunicación se levanta la misma alarma: que los jóvenes ya no saben escribir, que el idioma se empobrece, que las abreviaturas y los emoticones anuncian el fin de la gramática. Sin embargo, la historia ofrece pocas pruebas de ese desastre. La escritura en mensajes de texto, con sus reglas propias, convive a menudo con formas más cuidadas cuando el contexto lo exige: nadie redacta una carta laboral como escribe en un grupo de amigos. Lo que ha cambiado no es la capacidad de usar la lengua, sino la cantidad de registros que una misma persona debe manejar y la velocidad con que debe hacerlo. El riesgo real no está en la informalidad de un chat, sino en la dificultad de enseñar a elegir el registro adecuado para cada situación. Por eso, culpar a las pantallas de la supuesta decadencia del idioma es más cómodo que preguntarnos cómo enseñamos a escribir en un mundo que escribe todo el tiempo.",
      pregunta: "¿Cuál es la tesis del ensayo sobre el lenguaje en las redes?",
      opciones: ["Los emoticones y las abreviaturas han destruido la gramática de los jóvenes.", "La escuela debe prohibir el uso de mensajes de texto para proteger el idioma.", "El idioma se empobrece porque hoy se escribe más que en el pasado.", "El problema no es la informalidad de las redes, sino enseñar a usar el registro adecuado en cada contexto."],
      correcta: 3,
      explicacion: "El ensayo discute la alarma sobre la decadencia del idioma, muestra que los hablantes usan registros distintos según la situación y concluye que el riesgo real está en no enseñar a elegir el registro adecuado. Esa es la opción 3. La 0 es precisamente la alarma que el autor cuestiona. La 1 propone una prohibición que el texto no sugiere, y la 2 afirma una relación de causa y efecto que el ensayo no sostiene."
    },
    {
      tema: "comprension",
      habilidad: "Comprensión de instrucciones",
      dificultad: "Fácil",
      texto: "Feria Escolar de Ciencia y Tecnología\n¿Tienes un proyecto para resolver un problema de tu colegio o de tu barrio? Inscríbelo antes del 10 de octubre en la coordinación académica. Cada equipo puede tener entre dos y cuatro estudiantes y debe presentar un resumen de media página. Los proyectos seleccionados se exhibirán el 7 de noviembre en el patio central. Trae tu experimento, maqueta o prototipo y prepárate para explicarlo en cinco minutos ante el jurado. No se aceptan trabajos que ya hayan sido premiados en ediciones anteriores.",
      pregunta: "Según el aviso de la feria, ¿qué debe hacer un equipo que quiera participar?",
      opciones: ["Entregar el experimento terminado en la coordinación académica antes del 10 de octubre.", "Inscribir el proyecto con un resumen y preparar una explicación breve para el día del evento.", "Presentar un trabajo que haya ganado en una feria anterior.", "Formar un equipo de al menos cuatro estudiantes y exponer durante diez minutos."],
      correcta: 1,
      explicacion: "El aviso pide inscribir el proyecto antes del 10 de octubre, presentar un resumen de media página y prepararse para explicarlo en cinco minutos el día de la exhibición: eso corresponde a la opción 1. La 0 confunde la inscripción con la entrega del experimento terminado. La 2 contradice la última frase, que excluye los trabajos ya premiados. La 3 modifica los datos del aviso: los equipos son de dos a cuatro estudiantes y la explicación dura cinco minutos, no diez."
    },
    {
      tema: "comprension",
      habilidad: "Contraste y estructura",
      dificultad: "Difícil",
      texto: "La abuela Rebeca llegó a la ciudad con una maleta de cartón y una bolsa de semillas. La casa nueva era una pieza de cemento en la ladera, con una ventana que daba a otros techos de zinc. Durante semanas apenas habló. Un domingo, mientras todos dormían, bajó al patio y sembró cilantro en una lata de aceite, cebolla en un balde y unas ramas de yerbabuena en un tarro de mermelada. Mis primos se rieron: «¿Para qué sembrar si aquí se compra todo?». Ella no discutió. Poco a poco, el patio se llenó de materas y aromas que recordaban al pueblo. Rebeca empezó a regalar manojos a las vecinas y, un día, aceptó bajar a la tienda a conversar. Yo entendí entonces que la abuela no extrañaba solo un lugar: extrañaba la manera en que ese lugar la hacía ser quien era. Y que sembrar era su forma de no desaparecer.",
      pregunta: "¿Qué contraste organiza el relato de la abuela Rebeca?",
      opciones: ["La vida en el campo, donde ella cultivaba y tenía un lugar propio, frente a la ciudad, donde primero se siente ajena y luego reconstruye algo de ese vínculo.", "La alegría de los nietos por la casa nueva frente a la tristeza de la abuela por haber perdido su maleta.", "El desprecio de las vecinas de la ciudad frente a la generosidad de los primos con la abuela.", "La abundancia de productos en la tienda frente a la escasez de alimentos en el pueblo."],
      correcta: 0,
      explicacion: "El relato contrapone el origen campesino de Rebeca, donde cultivaba y tenía un lugar propio, con la pieza de cemento de la ciudad, donde al principio se aísla y luego vuelve a sembrar, comparte con las vecinas y reconstruye su identidad. Esa es la opción 0. La 1 atribuye a los nietos una alegría por la casa que no se narra y a la abuela una tristeza por la maleta que tampoco aparece. La 2 invierte los papeles: son las vecinas quienes reciben los manojos. La 3 no tiene respaldo en el texto, que no habla de escasez en el pueblo."
    },
    {
      tema: "inferencia",
      habilidad: "Inferencia sobre expectativas",
      dificultad: "Fácil",
      texto: "Desde que entró a la cafetería, Sofía miró tres veces la puerta. El local estaba casi vacío, pero ella había escogido la mesa más visible desde la calle. Puso su maleta en la silla de enfrente, como si reservara el puesto, y pidió un jugo que apenas probó. Mientras esperaba, tamborileaba los dedos sobre la mesa y miraba la hora en el celular. A las tres y cuarto revisó el celular, escribió algo y volvió a guardarlo. El mesero se acercó a preguntarle si iba a pedir algo más; ella respondió que prefería esperar. A las tres y media sonó el timbre y una muchacha con uniforme de otro colegio entró corriendo, con una carpeta bajo el brazo. Sofía se puso de pie de inmediato, retiró la maleta de la silla y le hizo una seña con la mano.",
      pregunta: "¿Qué se puede inferir sobre la actitud de Sofía mientras estuvo en la cafetería?",
      opciones: ["Estaba esperando a alguien que se demoró y por eso no quería empezar sin esa persona.", "Había terminado de estudiar y solo buscaba distraerse mirando la calle.", "Estaba molesta con el mesero porque no le traía la cuenta.", "Se había equivocado de cafetería y no sabía cómo llegar a su colegio."],
      correcta: 0,
      explicacion: "Sofía reserva la silla de enfrente con su maleta, mira la puerta varias veces, revisa el celular, prefiere esperar antes de pedir más y se levanta en cuanto entra la muchacha con uniforme de otro colegio. Todo eso permite inferir que esperaba a alguien que se demoró, como dice la opción 0. Las otras opciones no encajan: no hay señales de que solo quisiera distraerse, de molestia con el mesero ni de que se hubiera equivocado de lugar."
    },
    {
      tema: "inferencia",
      habilidad: "Inferencia sobre el propósito",
      dificultad: "Fácil",
      texto: "Estimadas familias:\nEl próximo lunes iniciaremos la campaña «Mi botella me acompaña». Pedimos a cada estudiante traer una botella reutilizable marcada con su nombre y evitar las botellas desechables durante la jornada. En el colegio instalaremos tres puntos de agua potable, uno en cada patio. La tienda escolar dejará de vender bebidas en envases de plástico durante el mes de la campaña y, en su lugar, ofrecerá fruta y agua. Al final del mes, los estudiantes de grado décimo pesarán los residuos plásticos recogidos y compartirán los resultados con toda la comunidad. Agradecemos su apoyo para que esta iniciativa no se quede en una semana, sino que se convierta en una costumbre.",
      pregunta: "¿Qué se puede inferir sobre el propósito de la campaña «Mi botella me acompaña»?",
      opciones: ["Busca aumentar las ventas de la tienda escolar durante un mes.", "Pretende prohibir definitivamente la venta de alimentos en el colegio.", "Busca reducir el plástico desechable y fomentar un hábito duradero entre los estudiantes.", "Quiere medir cuánta agua consumen los estudiantes en los patios."],
      correcta: 2,
      explicacion: "La campaña pide botellas reutilizables, instala puntos de agua, retira las bebidas en plástico de la tienda y pesa los residuos recogidos; además, la rectoría pide que la iniciativa «se convierta en una costumbre». Eso permite inferir que busca reducir el plástico desechable y crear un hábito duradero, como afirma la opción 2. La 0 no se deduce, pues la tienda cambia su oferta. La 1 exagera, ya que solo deja de vender bebidas plásticas durante la campaña. La 3 confunde los puntos de agua con un estudio de consumo."
    },
    {
      tema: "inferencia",
      habilidad: "Inferencia sobre una decisión",
      dificultad: "Fácil",
      texto: "El grupo de caminantes llegó al cruce de dos senderos. El guía miró hacia la montaña: una franja de nubes oscuras se pegaba a la cima y el viento soplaba cada vez más fuerte. Luego revisó el mapa y dijo: «Tomaremos el sendero del valle, aunque sea más largo». Los estudiantes se sorprendieron, porque el camino corto pasaba justo por la cima. Nadie protestó; todos ajustaron sus morrales y siguieron al guía. A los veinte minutos empezó a llover con fuerza.",
      pregunta: "¿Por qué decidió el guía cambiar de sendero?",
      opciones: ["Porque el sendero del valle era más corto y cómodo para el grupo.", "Porque las nubes y el viento hacían peligroso el camino que subía a la cima.", "Porque los estudiantes se habían cansado de caminar y pidieron descansar.", "Porque se había perdido y el mapa indicaba el sendero del valle."],
      correcta: 1,
      explicacion: "El guía observa nubes oscuras en la cima y un viento que aumenta, y por eso elige el sendero del valle aunque sea más largo; poco después empieza a llover con fuerza. Eso permite inferir que evitó el camino de la cima por el riesgo del clima, como dice la opción 1. La 0 contradice el texto, que llama más largo al sendero del valle. La 2 no aparece: los estudiantes se sorprenden pero no protestan ni piden descanso. La 3 es improbable porque el guía consulta el mapa y conoce la ruta."
    },
    {
      tema: "inferencia",
      habilidad: "Actitud del autor",
      dificultad: "Medio",
      texto: "Que alguien recomiende un producto frente a su cámara no es un delito, pero tampoco es un gesto neutral. Cuando una persona con miles de seguidores dice que un jabón le cambió la piel, muchos oyentes lo reciben como el consejo de un amigo. Si esa persona recibió dinero o productos de la marca y no lo advierte, el consejo se vuelve publicidad disfrazada. La defensa habitual —«yo digo lo que pienso»— pierde fuerza cuando el pago existe. No se trata de prohibir las colaboraciones comerciales, que pueden ser legítimas, sino de exigir que se digan con claridad. Un espectador informado puede decidir si cree o no; uno engañado, en cambio, cree que está escuchando una opinión sincera. Regular esa transparencia no coarta la libertad de expresión: protege al público de una confusión que beneficia a quien cobra.",
      pregunta: "¿Qué actitud adopta el autor frente a las recomendaciones de productos en redes sociales?",
      opciones: ["Las considera delitos que deben prohibirse en todos los casos.", "Cree que son siempre sinceras porque los seguidores conocen a la persona.", "Piensa que el público debería dejar de seguir a cualquiera que venda productos.", "Las acepta si son transparentes, pero critica que se oculten los pagos o beneficios."],
      correcta: 3,
      explicacion: "El autor aclara que recomendar no es un delito y que las colaboraciones comerciales pueden ser legítimas, pero condena que se oculten el dinero o los productos recibidos porque convierten el consejo en publicidad disfrazada. Esa es la opción 3. La 0 contradice su afirmación de que no se trata de prohibirlas; la 1 es lo contrario de su advertencia sobre el engaño; y la 2 propone una reacción que el texto no defiende, pues él pide transparencia, no dejar de seguir a nadie."
    },
    {
      tema: "inferencia",
      habilidad: "Inferencia sobre consecuencias",
      dificultad: "Medio",
      texto: "En el centro de la ciudad, decenas de vendedores ambulantes ocupan desde hace años las aceras de la carrera quinta. El nuevo alcalde anunció que reubicará a todos en una galería cubierta a diez cuadras de distancia. Los comerciantes establecidos celebraron la medida: dicen que recuperarán el paso de los clientes. Las organizaciones de vendedores respondieron que la galería tiene un alquiler que muchos no pueden pagar y que sus compradores habituales no van a desplazarse hasta allá. Un vocero propuso, en cambio, un registro gratuito y la asignación de espacios alternos en calles cercanas. Hasta ahora, el municipio no ha respondido a esa propuesta. Mientras tanto, en la carrera quinta siguen instalándose los toldos cada mañana, y nadie sabe qué pasará cuando entre en vigor la orden de desalojo.",
      pregunta: "¿Qué se puede inferir sobre la medida de reubicar a los vendedores en una galería a diez cuadras?",
      opciones: ["Los vendedores la apoyan porque la galería les garantiza más clientes.", "Puede fracasar si los vendedores no pueden pagar el alquiler y sus clientes no llegan hasta el nuevo lugar.", "Los comerciantes establecidos se oponen porque temen perder su paso peatonal.", "El municipio ya acordó con los vendedores una tarifa gratuita para los locales."],
      correcta: 1,
      explicacion: "Las organizaciones de vendedores advierten que el alquiler de la galería es inasequible para muchos y que sus compradores habituales no irán tan lejos; además, el municipio ni siquiera ha respondido a la propuesta alternativa. De ahí se infiere que la medida puede fracasar, como señala la opción 1. La 0 es falsa porque los vendedores se oponen; la 2 invierte los papeles, pues son los comerciantes establecidos quienes celebran la medida; y la 3 contradice el texto, que dice que el municipio no ha respondido."
    },
    {
      tema: "inferencia",
      habilidad: "Inferencia sobre sentimientos",
      dificultad: "Medio",
      texto: "La noche antes de la graduación, Mateo dejó sus zapatos negros junto a la puerta de la cocina. Estaban limpios y recién embetunados, aunque la suela derecha ya tenía un hueco. Su padre entró, los miró en silencio y se fue a su cuarto. Al día siguiente, Mateo se despertó con un par de zapatos nuevos en la caja de siempre. No eran de marca, pero brillaban bajo la luz del patio. Su madre le dijo que su padre se había levantado a las cuatro para hacer un domicilio extra antes de ir a su trabajo. En la ceremonia, Mateo no dejaba de mirar hacia abajo. Cuando le preguntaron por qué sonreía tanto, respondió que le gustaban sus zapatos. Pero su padre, desde la última fila, sabía que su hijo miraba algo más que el cuero reluciente.",
      pregunta: "¿Qué revela la reacción final de Mateo sobre lo que siente por su padre?",
      opciones: ["Que estaba avergonzado porque los zapatos nuevos no eran de marca.", "Que deseaba haber recibido otros zapatos para la ceremonia.", "Que reconocía el esfuerzo de su padre y valoraba el sacrificio más que la apariencia de los zapatos.", "Que no entendía por qué su padre se había quedado en la última fila."],
      correcta: 2,
      explicacion: "Mateo sonríe y mira sus zapatos durante la ceremonia; su padre sabe que no mira solo el cuero, sino el esfuerzo de haberse levantado a las cuatro para ganar un dinero extra. Eso muestra que reconoce el sacrificio y lo valora por encima de la marca, como dice la opción 2. La 0 y la 1 contradicen la sonrisa y la respuesta de Mateo; la 3 no se sostiene, porque el texto no indica que Mateo se pregunte por la ubicación de su padre."
    },
    {
      tema: "inferencia",
      habilidad: "Inferencia histórica",
      dificultad: "Medio",
      texto: "La corteza del árbol de la quina, originario de los Andes, era conocida por los pueblos indígenas mucho antes de la llegada de los europeos. Los jesuitas se interesaron por sus propiedades para tratar las fiebres y la llevaron a Roma y a otras ciudades en el siglo XVII. Allí se la llamó «polvo de los jesuitas» y se vendió a precios altísimos. Sin embargo, muchos médicos europeos desconfiaron durante décadas: les parecía sospechoso que un remedio aprendido de pueblos a los que consideraban ignorantes funcionara mejor que sus propias sangrías. Además, el polvo llegaba en condiciones irregulares y su dosis era difícil de calcular. Solo cuando algunos médicos de prestigio publicaron observaciones detalladas sobre su uso, la corteza se incorporó poco a poco a la medicina europea.",
      pregunta: "¿Qué se puede inferir sobre la desconfianza inicial de muchos médicos europeos hacia la corteza de quina?",
      opciones: ["Influyeron en ella prejuicios sobre los pueblos indígenas y la dificultad de comprobar su uso.", "Se debía a que los jesuitas se negaban a venderla fuera de Roma.", "Se explicaba porque la corteza no tenía ningún efecto sobre las fiebres.", "Provenía de que los médicos europeos ya usaban un remedio semejante y no querían cambiarlo."],
      correcta: 0,
      explicacion: "El texto dice que a los médicos les parecía sospechoso un remedio aprendido de pueblos a los que consideraban ignorantes, y que además el polvo llegaba en condiciones irregulares y con dosis difíciles de calcular. De ahí se infiere que en la desconfianza pesaron prejuicios y dificultades de comprobación, como plantea la opción 0. La 1 y la 3 no aparecen en el fragmento; de hecho, el texto dice que la corteza se llevó a Roma y a otras ciudades, y que se usaba para tratar las fiebres, lo que contradice la opción 2."
    },
    {
      tema: "inferencia",
      habilidad: "Inferencia causal",
      dificultad: "Medio",
      texto: "El hielo marino del Ártico funciona como un espejo: su superficie blanca devuelve al espacio buena parte de la luz solar que recibe. Cuando el hielo se derrite en verano, el océano oscuro queda expuesto y absorbe mucha más radiación, que se transforma en calor. Ese calor, a su vez, derrite más hielo, y el proceso se repite. Los científicos llaman a este mecanismo una retroalimentación positiva, porque amplifica el cambio inicial en lugar de compensarlo. En las últimas décadas, la extensión mínima del hielo ártico en verano se ha reducido de manera notable, y las mediciones indican que el océano Ártico se calienta más rápido que el resto del planeta. El fenómeno no solo afecta a las regiones polares: al alterar la circulación atmosférica, puede influir en lluvias y temperaturas de zonas mucho más lejanas.",
      pregunta: "¿Qué consecuencia se puede inferir del funcionamiento del espejo de hielo descrito?",
      opciones: ["Que si el hielo se derrite, el océano reflejará más luz y el Ártico se enfriará.", "Que el deshielo se detendrá por sí mismo cuando el océano libere el calor sobrante.", "Que el aumento de temperatura se limita a las zonas polares y no influye en otras regiones.", "Que cada pérdida de hielo aumenta la absorción de calor y acelera el deshielo posterior."],
      correcta: 3,
      explicacion: "El texto explica que al derretirse el hielo queda expuesto el océano oscuro, que absorbe más radiación y la convierte en calor, el cual derrite más hielo en un ciclo que se repite y amplifica el cambio inicial. Por eso se infiere que cada pérdida de hielo acelera el deshielo posterior, como dice la opción 3. La 0 invierte el mecanismo, pues el océano oscuro absorbe más luz, no la refleja. La 1 contradice la retroalimentación positiva y la 2 choca con el final del texto, que señala efectos en zonas lejanas."
    },
    {
      tema: "inferencia",
      habilidad: "Ironía e intención",
      dificultad: "Medio",
      texto: "En su programa de radio, Héctor daba cada mañana consejos para ahorrar. «No gasten más de lo que ganan», repetía con voz segura, «y desconfíen de las tarjetas de crédito». Sus oyentes lo llamaban «el maestro de las finanzas». Un sábado, una vecina lo vio en una tienda de electrodomésticos firmando un plan de pagos por un televisor gigantesco. Héctor, al notarla, bajó la mirada y murmuró que era una compra para su madre. La vecina no dijo nada, pero de camino a casa recordó que el televisor más grande del programa llevaba meses anunciándose como «el premio ideal para quien sabe administrar». El lunes, el maestro abrió su espacio con la misma frase de siempre, y la vecina apagó la radio. La cocina quedó en silencio, pero ella ya no prestaba atención.",
      pregunta: "¿Qué crítica sugiere el relato sobre el consejero de radio?",
      opciones: ["Que sus consejos eran demasiado difíciles de entender para el público.", "Que debería regalar su televisor a los oyentes más pobres.", "Que predicaba una conducta que él mismo no aplicaba, lo que vuelve poco creíble su discurso.", "Que la vecina se equivocó al juzgarlo sin conocer sus motivos familiares."],
      correcta: 2,
      explicacion: "Héctor recomienda no gastar más de lo que se gana y desconfiar del crédito, pero la vecina lo sorprende firmando un plan de pagos por un televisor enorme; el detalle del anuncio como premio para quien sabe administrar refuerza la ironía. El relato critica esa contradicción entre lo que predica y lo que hace, como señala la opción 2. Las opciones 0 y 1 son ajenas al texto: no se habla de consejos difíciles ni de regalar el televisor. La 3 pasa por alto las señales de la contradicción y la mirada baja con que Héctor evade a la vecina."
    },
    {
      tema: "inferencia",
      habilidad: "Inferencia sobre motivos",
      dificultad: "Medio",
      texto: "Camila y Juliana se inscribieron en la feria artesanal del barrio. Camila propuso vender sus pulseras a cinco mil pesos para que todos las compraran. Juliana contestó que cada pulsera les tomaba dos tardes de trabajo y que a ese precio apenas recuperarían el costo del material. «Si las regalamos, no es un negocio», dijo. Camila bajó la mirada y aceptó revisar las cuentas antes de decidir el precio. Esa noche, las dos se sentaron a sumar hilos, mostacillas y horas de trabajo.",
      pregunta: "¿Qué se puede inferir sobre el desacuerdo entre Camila y Juliana?",
      opciones: ["Camila pensaba en atraer compradores y Juliana en que el trabajo tuviera una ganancia justa.", "Camila quería regalar las pulseras y Juliana prefería no participar en la feria.", "Juliana creía que las pulseras eran muy feas para venderlas.", "Las dos desconocían cuánto costaba el material que iban a usar."],
      correcta: 0,
      explicacion: "Camila propone un precio bajo para que todos compren, mientras Juliana responde que a ese precio apenas recuperarían el material y que así no es un negocio. Eso permite inferir que Camila busca atraer compradores y Juliana asegurar una ganancia justa, como dice la opción 0. La 1 es incorrecta porque Camila no quiere regalarlas y Juliana sí se inscribió en la feria. La 2 no tiene apoyo en el texto, que no habla de la apariencia de las pulseras. La 3 contradice la escena final, en la que ambas se sientan a calcular costos."
    },
    {
      tema: "inferencia",
      habilidad: "Aplicación de una norma",
      dificultad: "Difícil",
      texto: "Reglamento de la asociación de vecinos del conjunto Los Almendros\nArtículo 12. El salón comunal podrá reservarse para reuniones familiares o actividades comunitarias. La solicitud se presentará ante la administración con cinco días de anticipación.\nArtículo 13. Cada vivienda tendrá derecho a dos reservas gratuitas al año. A partir de la tercera, se cobrará una tarifa de mantenimiento.\nArtículo 14. Si la reunión termina después de las diez de la noche, el responsable deberá pagar un recargo por vigilancia adicional, aunque no haya agotado sus reservas gratuitas.\nArtículo 15. La administración podrá negar la reserva cuando exista una solicitud previa para la misma fecha y hora, o cuando el solicitante no haya cumplido con las normas de limpieza en una reserva anterior.\nArtículo 16. Las quejas por ruido se presentarán por escrito al comité de convivencia, que decidirá si suspende temporalmente el uso del salón.\nLa familia Ortega reservó el salón para el cumpleaños de su hija en marzo. Esa fue su primera reserva del año. La fiesta se prolongó hasta las once y media de la noche y, al día siguiente, dejaron bolsas de basura en el salón.",
      pregunta: "Según el reglamento, ¿qué se puede inferir sobre la familia Ortega?",
      opciones: ["No podrá volver a reservar el salón nunca, porque dejó basura.", "Deberá pagar un recargo por vigilancia y podría tener problemas para una próxima reserva por no cumplir la norma de limpieza.", "Tendrá que pagar la tarifa de mantenimiento porque ya agotó sus dos reservas gratuitas.", "El comité de convivencia decidirá automáticamente clausurar el salón para todos los vecinos."],
      correcta: 1,
      explicacion: "El artículo 14 establece un recargo por vigilancia si la reunión termina después de las diez de la noche, y la fiesta de los Ortega terminó a las once y media. Además, dejaron basura, y el artículo 15 permite a la administración negar una reserva futura cuando el solicitante no cumplió las normas de limpieza en una reserva anterior. Por eso la opción 1 es la inferencia correcta. La 0 exagera, pues el reglamento no dice «nunca»; la 2 ignora que era su primera reserva gratuita del año; y la 3 atribuye al comité una clausura general que el artículo 16 no contempla."
    },
    {
      tema: "inferencia",
      habilidad: "Crítica implícita",
      dificultad: "Difícil",
      texto: "Nos encanta exigir transparencia. Pedimos que el concejo publique cómo vota cada concejal, que el hospital muestre sus listas de espera, que la alcaldía explique en qué se gastó el presupuesto. Y hacemos bien: la democracia se sostiene en cuentas claras. Curiosamente, esa misma desconfianza se apaga cuando abrimos el celular. Aceptamos sin leer los términos y condiciones que nos quitan derechos sobre nuestras fotos; dejamos que una aplicación decida qué noticias vemos o cuánto cuesta un viaje en taxi; autorizamos que nuestro historial médico circule por empresas que nunca hemos oído nombrar. Nadie nos obliga, decimos. Es cierto: nadie nos obliga, del mismo modo que nadie nos obliga a creer todo lo que dice un político. Quizá la lección es que la transparencia no se exige solo a las instituciones: también deberíamos exigirla a las herramientas con las que hoy vivimos.",
      pregunta: "¿Qué crítica implícita contiene la columna al comparar a los ciudadanos con las instituciones?",
      opciones: ["Que los ciudadanos son técnicamente incapaces de entender los términos y condiciones.", "Que las instituciones públicas son más transparentes que las empresas privadas.", "Que la democracia funcionaría mejor si las aplicaciones fueran propiedad del Estado.", "Que muchas personas son exigentes con el poder público, pero descuidadas con las empresas tecnológicas que manejan sus datos."],
      correcta: 3,
      explicacion: "La columna contrasta la exigencia de transparencia hacia el concejo, el hospital y la alcaldía con la falta de cuidado con que se aceptan los términos de las aplicaciones que manejan fotos, noticias y datos médicos. La crítica implícita es esa doble medida, que corresponde a la opción 3. La 0 habla de incapacidad técnica, que el texto no afirma; la 1 no se sostiene porque el texto elogia la transparencia pública pero no la compara como superior; y la 2 propone una solución estatal que la columna no menciona."
    },
    {
      tema: "inferencia",
      habilidad: "Inferencia sobre una postura",
      dificultad: "Difícil",
      texto: "En la ciénaga de San Pedro, los pescadores madrugan desde antes del amanecer. Durante generaciones han aprendido a leer el agua: si el nivel baja, saben qué peces se refugian en los caños; si el viento sopla del sur, anticipan la temporada de subienda. Hace dos meses, una empresa presentó un proyecto para dragar el canal de entrada y construir un puerto de carga. Promete empleos y camiones que comprarán el pescado a mejor precio. Los pescadores no se oponen a todos los empleos, pero preguntan quién les garantiza que el dragado no se llevará la ciénaga. Dicen que, cuando otros proyectos similares se hicieron río arriba, el agua cambió de color, los peces se apartaron y tuvieron que dedicarse a otra cosa. En la última asamblea, acordaron pedir estudios independientes y una reunión con la empresa antes de dar su apoyo.",
      pregunta: "¿Qué se puede inferir sobre la postura de los pescadores frente al proyecto?",
      opciones: ["Están dispuestos a apoyarlo sin condiciones porque promete empleos estables.", "Se oponen a cualquier inversión porque desean que la ciénaga quede aislada.", "No rechazan de entrada el proyecto, pero desconfían de sus efectos sobre la ciénaga por experiencias anteriores.", "Ya firmaron un acuerdo con la empresa para recibir estudios independientes."],
      correcta: 2,
      explicacion: "Los pescadores dicen que no se oponen a todos los empleos, pero piden garantías de que el dragado no dañe la ciénaga, recuerdan lo ocurrido con proyectos río arriba y acuerdan solicitar estudios independientes antes de dar su apoyo. Eso corresponde a la opción 2. La 0 es falsa porque ponen condiciones; la 1 exagera, ya que no rechazan toda inversión ni quieren aislamiento; y la 3 confunde lo que van a pedir con un acuerdo ya firmado."
    },
    {
      tema: "inferencia",
      habilidad: "Inferencia sobre un motivo",
      dificultad: "Medio",
      texto: "Cada noche, cuando cerraba la panadería, doña Rosa dejaba en la banca de la esquina una bolsa con el pan del día y una botella de agua. Sus empleados creían que era para algún perro callejero, aunque nunca veían animales cerca. Una noche, un muchacho que trabajaba con ella se quedó escondido para descubrirlo. Vio llegar a un hombre mayor, con chaqueta raída, que tomó la bolsa, miró hacia la panadería y hizo una pequeña inclinación con la cabeza antes de irse. Al día siguiente, el muchacho preguntó a doña Rosa por qué no le entregaba el pan en la mano. Ella respondió: «Porque mañana podría no querer recibirlo». Luego le pidió que no le contara a nadie y volvió a amasar. El muchacho asintió y comprendió que aquel gesto valía más que cualquier discurso.",
      pregunta: "¿Qué se puede inferir sobre la decisión de doña Rosa de dejar el pan en la banca?",
      opciones: ["Buscaba ayudar sin hacer sentir humillado a quien lo recibía y sin esperar reconocimiento.", "Quería que sus empleados pensaran que alimentaba a los perros del barrio.", "Esperaba que el hombre mayor entrara a la panadería a comprar algo al día siguiente.", "Quería que el muchacho descubriera al hombre para poder denunciarlo."],
      correcta: 0,
      explicacion: "Doña Rosa deja el pan en la banca en lugar de entregarlo en la mano porque «mañana podría no querer recibirlo», y además pide que no se lo cuenten a nadie. Esas decisiones muestran que quiere ayudar sin exponer ni humillar al hombre y sin buscar reconocimiento, como dice la opción 0. La 1 es incorrecta porque lo de los perros era solo la suposición de los empleados; la 2 y la 3 no tienen respaldo en el relato."
    },
    {
      tema: "inferencia",
      habilidad: "Intención implícita",
      dificultad: "Difícil",
      texto: "Querido equipo:\nComo saben, este viernes vence el informe anual. Estoy seguro de que ustedes, con tanta creatividad, encontrarán la manera de terminarlo. Yo, por mi parte, estaré en una reunión todo el día, así que no me busquen. Si a las seis de la tarde el documento no está en mi correo, no se preocupen: ya se me ocurrirá cómo explicar al director que mi equipo no cumple. Un abrazo y mucha suerte.",
      pregunta: "¿Qué se puede inferir sobre el tono real del autor de la nota?",
      opciones: ["Está tranquilo porque el informe ya fue terminado por el director.", "Quiere felicitar al equipo por su creatividad y darle libertad total.", "Piensa que el informe no es importante para la empresa.", "Simula cordialidad, pero en realidad presiona al equipo y deja claro que no asumirá la responsabilidad si no entregan el informe."],
      correcta: 3,
      explicacion: "La nota empieza con un saludo afectuoso y un «un abrazo», pero advierte que el autor no estará disponible y que, si el informe no llega, explicará al director que su equipo no cumple. Esa mezcla de cortesía y amenaza revela que simula cordialidad para presionar y descargar la responsabilidad en el equipo, como dice la opción 3. La 0 y la 2 no tienen apoyo en el texto; la 1 toma literalmente la palabra «creatividad», cuando en realidad se usa con ironía."
    },
    {
      tema: "inferencia",
      habilidad: "Inferencia analógica",
      dificultad: "Difícil",
      texto: "Imaginen un mapa tan detallado que incluya cada piedra, cada charco y cada hoja del territorio que representa. Para lograrlo habría que copiar el territorio entero, y entonces el mapa ya no sería un mapa: sería otra vez el territorio, y perdería la utilidad de orientarnos. Esta vieja idea, atribuida al escritor Jorge Luis Borges, sirve para pensar el conocimiento científico. Una teoría no reproduce la realidad en todos sus detalles; selecciona los rasgos que considera relevantes para explicar o predecir. Esa selección es una fortaleza, no una falla: un mapa con demasiada información puede ser tan inútil como uno incompleto. El problema surge cuando olvidamos que el mapa fue construido con decisiones y creemos que sus líneas son el terreno mismo. Entonces confundimos el modelo con lo real y dejamos de preguntarnos qué quedó fuera.",
      pregunta: "¿Qué se puede inferir de la comparación entre el mapa y el conocimiento científico?",
      opciones: ["Que las teorías científicas son inútiles si no describen absolutamente todos los detalles de la realidad.", "Que toda teoría simplifica la realidad de manera deliberada y conviene recordar que no es una copia exacta de ella.", "Que los mapas deberían tener menos información para parecerse más al territorio.", "Que Jorge Luis Borges demostró científicamente cómo deben construirse los mapas."],
      correcta: 1,
      explicacion: "El texto compara el mapa con la teoría científica: ambos seleccionan rasgos relevantes y dejan fuera detalles, y esa selección es una fortaleza; el riesgo está en confundir el modelo con la realidad. Por eso se infiere que toda teoría simplifica deliberadamente y no es una copia exacta, como dice la opción 1. La 0 contradice esa idea, pues un mapa con todos los detalles deja de ser útil. La 2 invierte la comparación: el problema no es que el mapa tenga poca información, sino olvidar que fue construido con decisiones. La 3 toma la referencia a Borges como si fuera un experimento científico, cuando el texto solo le atribuye la vieja idea."
    },
    {
      tema: "argumentos",
      habilidad: "Identificar la conclusión",
      dificultad: "Fácil",
      texto: "En la primera sesión del año, el consejo estudiantil de un colegio discutió la propuesta de modificar el manual de convivencia. Una alumna de décimo tomó la palabra y afirmó: «El uniforme debe ser obligatorio en todos los grados. Es una medida sencilla y económica para las familias, y además evita que los estudiantes compitan por la ropa de moda. Por eso pido que el rector la adopte desde el próximo año». Al terminar su intervención, varios compañeros aplaudieron.",
      pregunta: "¿Cuál es la conclusión del argumento de la alumna?",
      opciones: ["El uniforme es una medida sencilla y económica para las familias.", "Los estudiantes compiten por la ropa de moda.", "El uniforme debe ser obligatorio en todos los grados a partir del próximo año.", "El consejo estudiantil aplaudió la propuesta de la alumna."],
      correcta: 2,
      explicacion: "La alumna da dos razones —es una medida sencilla y económica, y evita la competencia por la ropa de moda— y la frase «Por eso pido que el rector la adopte» introduce lo que ella quiere que se haga: que el uniforme sea obligatorio desde el próximo año. Esa es la opción 2. Las opciones 0 y 1 son las premisas que apoyan la conclusión, no la conclusión misma. La 3 es un hecho del contexto que no forma parte del argumento."
    },
    {
      tema: "argumentos",
      habilidad: "Identificar la premisa",
      dificultad: "Fácil",
      texto: "En una carta abierta, un grupo de padres y madres propone reducir las tareas escolares para la casa. «No pedimos que los niños no estudien», aclaran. «Pedimos que el tiempo de la tarde no se convierta en una segunda jornada escolar». Su argumento central es que las tareas largas y repetitivas cansan a los estudiantes sin mejorar su comprensión, y que, además, amplían la desigualdad: los hogares con menos recursos no siempre tienen un adulto disponible para explicar, ni computador, ni libros de consulta. Los firmantes reconocen que practicar es necesario, pero sostienen que la práctica puede hacerse en el aula con acompañamiento del docente. Añaden que así también podrán detectar a tiempo las dificultades de cada estudiante. Por eso solicitan que cada profesor limite las tareas a treinta minutos y que explique en clase cómo resolverlas.",
      pregunta: "¿Cuál es la premisa principal en la que los firmantes basan su propuesta de reducir las tareas?",
      opciones: ["Las tareas largas y repetitivas cansan sin mejorar la comprensión y aumentan la desigualdad entre los hogares.", "Los niños deben estudiar únicamente durante el horario escolar.", "Los profesores no están capacitados para acompañar la práctica en el aula.", "La jornada escolar debería ampliarse para incluir más clases."],
      correcta: 0,
      explicacion: "Los firmantes piden limitar las tareas porque, según ellos, las tareas largas y repetitivas cansan sin mejorar la comprensión y amplían la desigualdad entre hogares con más y menos recursos. Esa es la premisa principal, la opción 0. La 1 exagera su postura, pues reconocen que practicar es necesario y solo proponen que se haga en el aula con el docente. La 2 y la 3 no aparecen en la carta y, de hecho, contradicen su confianza en el acompañamiento del docente."
    },
    {
      tema: "argumentos",
      habilidad: "Validez deductiva",
      dificultad: "Fácil",
      texto: "Durante la clase de lógica, el profesor escribió en el tablero:\n«Todos los martes hay reunión de curso.\nHoy es martes.\nPor lo tanto, hoy hay reunión de curso».\nDespués pidió a los estudiantes que evaluaran el razonamiento. Mientras unos buscaban excepciones, otros señalaron que la conclusión se sigue necesariamente de las dos afirmaciones anteriores. El profesor asintió y explicó que, en un argumento así, si las premisas son verdaderas, la conclusión también debe serlo.",
      pregunta: "¿Qué característica del razonamiento escrito en el tablero es correcta?",
      opciones: ["La conclusión es falsa aunque las premisas sean verdaderas.", "La conclusión se deduce necesariamente de las premisas: si ambas son verdaderas, la conclusión también lo es.", "El argumento es inválido porque no menciona a todos los cursos del colegio.", "La conclusión es una premisa repetida con otras palabras."],
      correcta: 1,
      explicacion: "El razonamiento tiene la forma: todos los martes hay reunión; hoy es martes; luego hoy hay reunión. Dadas las dos premisas, la conclusión no puede ser falsa, y eso es lo que el profesor explica al final. Por eso la opción 1 es correcta. La 0 contradice esa explicación; la 2 no aplica, porque la regla habla de todos los martes y no necesita mencionar otros cursos; y la 3 es falsa, ya que la conclusión aplica la regla general al caso particular de hoy."
    },
    {
      tema: "argumentos",
      habilidad: "Comparación de posturas",
      dificultad: "Medio",
      texto: "En el debate sobre el voto obligatorio, dos columnistas defendieron posiciones opuestas. Para la primera, votar es un deber cívico, no un favor opcional: si la participación cae, las decisiones públicas quedan en manos de grupos pequeños y organizados, y la democracia pierde legitimidad. Sostiene que una multa moderada no obliga a nadie a elegir un candidato, pues siempre se puede votar en blanco, y recuerda que en varios países la obligatoriedad aumentó la asistencia sin eliminar la libertad de opinión. El segundo columnista responde que la calidad del voto importa más que la cantidad. A su juicio, quien vota sin informarse o por presión difícilmente fortalece la democracia, y una sanción económica castiga sobre todo a quienes ya enfrentan dificultades. Propone, en cambio, facilitar el voto voluntario con jornadas más largas y campañas de información. Ambos coinciden en que la participación es deseable; discrepan sobre si debe exigirse por ley.",
      pregunta: "Al comparar las dos posturas del texto, ¿cuál es el principal punto de desacuerdo entre los columnistas?",
      opciones: ["Si la participación ciudadana es deseable o no para la democracia.", "Si votar en blanco debe o no ser una opción válida.", "Si las jornadas electorales deben ser más largas.", "Si la asistencia a las urnas debe ser obligatoria por ley o solo promovida con facilidades e información."],
      correcta: 3,
      explicacion: "El texto cierra señalando que ambos coinciden en que la participación es deseable y que discrepan sobre si debe exigirse por ley: la primera defiende el voto obligatorio con multa moderada y el segundo propone facilitar el voto voluntario con jornadas más largas y campañas. Ese es el desacuerdo central, la opción 3. La 0 es falsa porque ambos la consideran deseable; la 1 no se discute, pues la primera columnista menciona el voto en blanco como un derecho; y la 2 es solo una de las propuestas del segundo, no el eje del debate."
    },
    {
      tema: "argumentos",
      habilidad: "Causalidad y correlación",
      dificultad: "Medio",
      texto: "Un concejal presentó ante la prensa una estadística llamativa: en los registros del departamento, los meses en que se venden más helados coinciden con los meses en que ocurren más ahogamientos en ríos y piscinas. De ahí concluyó que el consumo de helado altera la coordinación de las personas y que, para reducir accidentes, debería restringirse su venta en época de calor. Un periodista le preguntó si no habría otra explicación. El concejal insistió en que la coincidencia era demasiado exacta para ser casual. Lo que no mencionó es que ambas cifras aumentan sobre todo en diciembre y en los meses vacacionales, cuando hace más calor, más gente va al agua y también se consumen más helados. La correlación entre dos series de datos, por sí sola, no indica que una cause la otra.",
      pregunta: "¿Por qué es débil el razonamiento del concejal para concluir que los helados causan los ahogamientos?",
      opciones: ["No presenta cifras oficiales del departamento.", "Exagera el precio de los helados en época de calor.", "Ignora una explicación alternativa: el calor y las vacaciones explican tanto el mayor consumo de helado como los ahogamientos.", "Ataca a los vendedores de helado en lugar de responder a sus críticas."],
      correcta: 2,
      explicacion: "El concejal pasa de una coincidencia entre dos cifras a una conclusión causal, pero el propio texto señala que ambas aumentan en diciembre y en vacaciones, cuando hace más calor, más gente va al agua y se consumen más helados. Esa tercera circunstancia explica las dos series y debilita la idea de que el helado cause los ahogamientos, como dice la opción 2. La 0 es incorrecta porque el texto sí menciona registros del departamento; la 1 habla de precios, que no se discuten; y la 3 no ocurre, pues no hay ataques a vendedores."
    },
    {
      tema: "argumentos",
      habilidad: "Evaluación de una analogía",
      dificultad: "Medio",
      texto: "En una columna se lee: «Así como está prohibido vender alcohol a los menores de edad, también debería prohibirse que los menores de catorce años abran cuentas en redes sociales. Ambas cosas pueden afectar su desarrollo y ambas requieren una decisión de los adultos». Un lector responde que la analogía es débil. Señala que el alcohol tiene efectos medibles en el cuerpo de un niño, mientras que el uso de redes depende mucho del contenido, del tiempo de exposición y del acompañamiento familiar. Para el lector, la comparación supone además que ambos riesgos se pueden medir con la misma vara, y no es así. Añade que una prohibición total sería difícil de vigilar: los jóvenes podrían usar las cuentas de sus padres. Por eso propone límites de tiempo, filtros y educación digital, en lugar de una veda absoluta.",
      pregunta: "¿Por qué considera el lector que la analogía entre el alcohol y las redes sociales es débil?",
      opciones: ["Porque ambos casos difieren en el tipo de riesgo, en el papel de la familia y en la facilidad para vigilar una prohibición.", "Porque el alcohol no está prohibido para los menores de edad en ningún país.", "Porque las redes sociales no pueden afectar el desarrollo de los jóvenes.", "Porque el columnista propone prohibir el alcohol a los adultos."],
      correcta: 0,
      explicacion: "El lector cuestiona la analogía porque el alcohol produce efectos medibles en el cuerpo, mientras el uso de redes depende del contenido, del tiempo y del acompañamiento familiar; añade que ambos riesgos no se miden con la misma vara y que una prohibición total sería difícil de vigilar. Esas diferencias debilitan la comparación, como resume la opción 0. La 1 contradice el propio texto, que da por establecida la prohibición del alcohol a menores; la 2 no aparece: el lector acepta que puede haber efectos, pero no una veda absoluta; y la 3 no se dice en ninguna parte."
    },
    {
      tema: "argumentos",
      habilidad: "Falacia ad hominem",
      dificultad: "Medio",
      texto: "En el foro del barrio, un vecino propuso instalar luminarias solares en el parque infantil porque el sector es oscuro y varias familias han reportado robos. Cuando la propuesta fue leída en voz alta, otro asistente pidió la palabra y dijo: «No creo que debamos escuchar esa idea. Quien la propone tiene apenas diecinueve años y ni siquiera paga impuestos. ¿Qué puede saber de seguridad o de presupuestos?». Algunos asintieron. Una vecina, sin embargo, recordó que la propuesta incluía un presupuesto detallado con cotizaciones de tres empresas y que el joven había consultado a un ingeniero. «Discutamos los costos y la eficacia de las luminarias —concluyó—, no la edad de quien las propone».",
      pregunta: "¿Cuál es el error principal del asistente que se opone a la propuesta?",
      opciones: ["Acepta la propuesta solo porque la respalda un ingeniero.", "Descalifica la propuesta por las características de quien la hace, en lugar de examinar sus razones.", "Utiliza palabras demasiado técnicas para hablar de luminarias.", "Niega que existan robos en el parque infantil."],
      correcta: 1,
      explicacion: "El asistente no discute el presupuesto ni la eficacia de las luminarias: rechaza la idea porque quien la propone tiene diecinueve años y no paga impuestos. Eso es un ataque a la persona y no un examen del argumento, como señala la opción 1. La 0 describe más bien la intervención de la vecina, que menciona al ingeniero; la 2 no corresponde, porque no se queja del vocabulario técnico; y la 3 es falsa, ya que el asistente no niega los robos."
    },
    {
      tema: "argumentos",
      habilidad: "Representatividad de la muestra",
      dificultad: "Medio",
      texto: "Una emisora realizó una encuesta entre las personas que salían de un gimnasio del norte de la ciudad. Preguntó: «¿Practica usted actividad física al menos tres veces por semana?». El 82 % respondió que sí. Con ese resultado, el locutor anunció: «La mayoría de los habitantes de la ciudad hace ejercicio regularmente». Un oyente comentó después que la encuesta había sido aplicada únicamente a los clientes de un gimnasio, en un solo sector de la ciudad, y que las personas que no hacen ejercicio difícilmente habrían sido encuestadas allí.",
      pregunta: "¿Cuál es la principal debilidad de la conclusión del locutor?",
      opciones: ["La pregunta era demasiado larga para los encuestados.", "El 82 % es un porcentaje imposible de calcular.", "El oyente no presentó una encuesta propia.", "Generaliza los resultados de un grupo que ya hace ejercicio y no representa a toda la ciudad."],
      correcta: 3,
      explicacion: "La encuesta se hizo solo a personas que salían de un gimnasio del norte de la ciudad, es decir, a un grupo que ya practica ejercicio y que no representa al conjunto de los habitantes. Por eso el salto del 82 % a «la mayoría de la ciudad» es indebido, como dice la opción 3. La 0 y la 1 no tienen fundamento: la pregunta es comprensible y el porcentaje se puede calcular. La 2 es irrelevante, pues para señalar el defecto no hace falta presentar otra encuesta."
    },
    {
      tema: "argumentos",
      habilidad: "Falacia de afirmar el consecuente",
      dificultad: "Medio",
      texto: "Un profesor de matemáticas explica a sus estudiantes: «Si un estudiante entrega todas las tareas, entonces aprueba el curso». Luego comenta: «Luis aprobó el curso; por lo tanto, entregó todas las tareas». Un estudiante levanta la mano y objeta: «Profe, yo sé de varios compañeros que aprobaron sin entregar todo; algunos se recuperaron con el examen final». El profesor sonríe y responde: «Exacto. Lo que acabo de decir era un ejemplo de un razonamiento inválido. La regla dice que entregar las tareas es suficiente para aprobar, pero no dice que sea la única manera de hacerlo. Si de aprobar se sigue necesariamente entregar todas las tareas, eso es otra cosa». Los estudiantes toman nota.",
      pregunta: "¿Por qué es inválido el razonamiento «Luis aprobó el curso; por lo tanto, entregó todas las tareas»?",
      opciones: ["Porque cumplir la condición suficiente para aprobar no es la única forma de aprobar; pudo haber aprobado por otro medio.", "Porque Luis es un estudiante y el profesor habla de todos los estudiantes.", "Porque entregar todas las tareas nunca permite aprobar un curso.", "Porque el examen final no tiene relación con las tareas del curso."],
      correcta: 0,
      explicacion: "La regla dice que entregar todas las tareas es suficiente para aprobar, no que sea necesario. Por eso, del hecho de que Luis aprobó no se sigue que haya entregado todo: pudo recuperarse con el examen final, como señala el estudiante. Esa es la opción 0. La 1 no explica la invalidez; la 2 contradice la regla del profesor; y la 3 introduce una relación que el texto no discute, pues el examen final aparece justamente como otra vía para aprobar."
    },
    {
      tema: "argumentos",
      habilidad: "Fuerza de la evidencia",
      dificultad: "Difícil",
      texto: "Un informe escolar encontró que los estudiantes de último grado que dicen leer al menos dos libros al mes obtienen mejores puntajes en las pruebas de lenguaje que quienes no leen. A partir de ese dato, la secretaría de educación propuso entregar dos libros al mes a cada estudiante, pues espera que la medida eleve los puntajes. Sin embargo, el informe no realizó ningún experimento: solo comparó grupos ya existentes. Los estudiantes que leen por gusto suelen venir de hogares con más libros, más tiempo libre y padres que hablan con ellos sobre lo que leen. En cambio, quienes no leen pueden tener jornadas largas de trabajo doméstico o acceso difícil a bibliotecas. Un investigador advirtió que la propuesta supone que la lectura es la causa de los mejores puntajes, cuando el estudio solo muestra que ambas cosas aparecen juntas.",
      pregunta: "¿Qué información debilitaría más la conclusión de la secretaría de que entregar dos libros al mes elevará los puntajes?",
      opciones: ["Una encuesta que confirme que a los estudiantes les gusta recibir libros.", "El dato de que algunos estudiantes que leen mucho obtienen bajos puntajes.", "Un estudio con grupos similares en el que los que recibieron libros sin acompañamiento mejoraron muy poco, mientras los que leyeron con seguimiento sí avanzaron.", "La opinión de un escritor famoso que recomienda leer dos libros al mes."],
      correcta: 2,
      explicacion: "La propuesta de la secretaría supone que entregar libros por sí solo elevará los puntajes, aunque el informe solo muestra una asociación entre leer y obtener mejores resultados. La opción 2 debilita directamente esa conclusión, porque en condiciones controladas la entrega de libros sin acompañamiento produjo pocas mejoras, lo que sugiere que la medida por sí sola no basta. La 0 no cuestiona la conclusión; la 1 solo menciona algunos casos aislados, insuficientes para debilitar la afirmación; y la 3 es una apelación a la autoridad que no aporta evidencia sobre la eficacia de la medida."
    },
    {
      tema: "argumentos",
      habilidad: "Supuesto necesario",
      dificultad: "Difícil",
      texto: "Preocupado por la congestión, un concejal propone duplicar la tarifa de los parqueaderos públicos del centro. Su razonamiento es el siguiente: si estacionar cuesta más, menos personas usarán el automóvil para ir al centro; si menos personas lo usan, habrá menos trancones y mejorará la calidad del aire. Un periodista le pregunta si la medida no afectará a quienes no tienen otra forma de llegar a su trabajo. El concejal responde que el sistema de transporte público es moderno y que la gente se adaptará. Sin embargo, aún no se ha ampliado la frecuencia de los buses en las horas pico, y muchas de las personas que trabajan en el centro viven en municipios vecinos donde el servicio nocturno es escaso. Vecinos de otros sectores temen, además, que el problema simplemente se traslade a las calles aledañas.",
      pregunta: "¿Qué supuesto debe cumplirse para que el razonamiento del concejal tenga sentido?",
      opciones: ["Que los conductores desconozcan el valor de los parqueaderos antes de la medida.", "Que quienes dejan de usar el automóvil tengan alternativas de transporte o destinos accesibles que les permitan llegar al centro.", "Que el transporte público sea gratuito para todos los habitantes del departamento.", "Que la congestión y la calidad del aire no puedan medirse antes de la medida."],
      correcta: 1,
      explicacion: "El concejal concluye que subir la tarifa reducirá el uso del automóvil y mejorará el tránsito y el aire. Para que eso ocurra, quienes dejen de usar el carro deben poder llegar al centro por otra vía; si no hay alternativas, seguirán usando el auto o tendrán dificultades. Ese es el supuesto de la opción 1, y el texto lo pone en duda al señalar que los buses no tienen más frecuencia y que el servicio nocturno es escaso. La 0, la 2 y la 3 no son necesarias: el desconocimiento del precio, la gratuidad total del transporte o la imposibilidad de medir no se requieren para que el razonamiento funcione."
    },
    {
      tema: "argumentos",
      habilidad: "Contraejemplo",
      dificultad: "Difícil",
      texto: "En una columna titulada «Bibliotecas sin futuro», su autor afirma que las bibliotecas públicas ya no tienen razón de ser. Su argumento es simple: casi cualquier libro o artículo puede encontrarse hoy en internet, de modo que mantener edificios llenos de papel es un gasto innecesario; si las personas quieren informarse, dice, basta con un celular. La columna termina proponiendo que esos presupuestos se destinen a mejorar la conexión inalámbrica en todos los barrios. Una maestra le respondió en una carta pública: «La biblioteca de mi localidad no es solo un depósito de libros. Allí los niños sin computador hacen sus tareas, los adultos mayores aprenden a usar el correo, los desempleados imprimen hojas de vida y las madres del programa de lectura encuentran un lugar donde sus hijos les leen en voz alta. Si mañana conectamos todos los barrios, esos servicios seguirían sin existir en otro lugar».",
      pregunta: "¿Cuál de los siguientes casos debilita más directamente la afirmación del columnista de que las bibliotecas públicas ya no tienen razón de ser?",
      opciones: ["Una biblioteca que presta libros antiguos que nadie consulta durante el año.", "Un lector que descarga gratuitamente muchos libros en su celular.", "Un municipio que decide cerrar su biblioteca y donar los libros a una escuela.", "Una biblioteca colmada de personas que no tienen internet en casa y acuden a ella para estudiar, hacer trámites y aprender a usar herramientas digitales."],
      correcta: 3,
      explicacion: "El columnista sostiene que las bibliotecas sobran porque todo está en internet y basta un celular. El caso de la opción 3 lo contradice directamente: muestra personas que, aun existiendo internet, no tienen acceso en casa y usan la biblioteca para estudiar, hacer trámites y aprender herramientas digitales, es decir, cumple funciones que la conexión inalámbrica por sí sola no reemplaza. Las opciones 0 y 2 más bien reforzarían su crítica, y la 1 es coherente con su postura, pues muestra a alguien que obtiene libros sin ir a la biblioteca."
    }
  ],

  "colombia/saber11/sociales-ciudadanas": [
    {
      tema: "historia",
      habilidad: "Independencia",
      dificultad: "Fácil",
      pregunta: "¿Qué hecho histórico se recuerda el 20 de julio de 1810 en Santa Fe (hoy Bogotá)?",
      opciones: ["La firma de la Constitución Política de 1991.", "El inicio del proceso de independencia de la Nueva Granada, con la creación de la Junta Suprema de Gobierno.", "La llegada de Cristóbal Colón a América.", "La creación del Virreinato de la Nueva Granada."],
      correcta: 1,
      explicacion: "El 20 de julio de 1810, tras el episodio del Florero de Llorente, se formó en Santa Fe una Junta Suprema de Gobierno que tomó el poder en nombre del rey Fernando VII. Ese hecho marcó el inicio del proceso de independencia de la Nueva Granada. La Constitución de 1991 es mucho posterior, Colón llegó en 1492 y el Virreinato se creó en el siglo XVIII."
    },
    {
      tema: "historia",
      habilidad: "Siglo XX",
      dificultad: "Medio",
      pregunta: "¿Qué buscaba el Frente Nacional, acuerdo político vigente en Colombia entre 1958 y 1974?",
      opciones: ["Alternar la Presidencia entre liberales y conservadores y repartir por igual algunos cargos públicos.", "Permitir la reelección presidencial inmediata por varios períodos.", "Entregar las tierras de los grandes propietarios a los campesinos.", "Prohibir la participación de los partidos políticos en las elecciones."],
      correcta: 0,
      explicacion: "El Frente Nacional fue un acuerdo entre los partidos Liberal y Conservador para superar la violencia bipartidista. Durante cuatro períodos, la Presidencia se alternó entre ambos partidos y ciertos cargos públicos se repartieron por partes iguales. No permitió la reelección inmediata, no fue una reforma agraria y no prohibió los partidos: justamente los hizo copartícipes del poder."
    },
    {
      tema: "geografia",
      habilidad: "Regiones naturales",
      dificultad: "Medio",
      pregunta: "¿Cuál de estos grupos de departamentos pertenece principalmente a la región Andina de Colombia?",
      opciones: ["La Guajira, Magdalena y Cesar.", "Chocó, Valle del Cauca y Cauca.", "Antioquia, Cundinamarca y Santander.", "Meta, Casanare y Vichada."],
      correcta: 2,
      explicacion: "La región Andina ocupa el centro del país, sobre las cordilleras, e incluye departamentos como Antioquia, Cundinamarca y Santander. La Guajira, Magdalena y Cesar están en la región Caribe; Chocó, Valle del Cauca y Cauca, en la región Pacífica; y Meta, Casanare y Vichada, en la Orinoquía."
    },
    {
      tema: "constitucion",
      habilidad: "Participación ciudadana",
      dificultad: "Medio",
      pregunta: "Según la Constitución Política de Colombia de 1991, ¿qué mecanismo permite someter una ley o una reforma a la decisión del voto de los ciudadanos?",
      opciones: ["La acción de tutela.", "El habeas corpus.", "La acción popular.", "El referendo."],
      correcta: 3,
      explicacion: "El referendo es un mecanismo de participación ciudadana en el que la ciudadanía vota para aprobar, modificar o derogar una norma. La acción de tutela protege derechos fundamentales cuando son amenazados o vulnerados; el habeas corpus protege la libertad personal; y la acción popular protege derechos e intereses colectivos."
    },
    {
      tema: "constitucion",
      habilidad: "Derechos fundamentales",
      dificultad: "Fácil",
      pregunta: "Una familia necesita atención médica urgente y la entidad de salud se la niega sin justificación. ¿Qué mecanismo constitucional puede usar para pedir la protección de su derecho a la salud?",
      opciones: ["La acción de tutela.", "El referendo.", "La moción de censura.", "El plebiscito."],
      correcta: 0,
      explicacion: "La acción de tutela sirve para reclamar la protección inmediata de los derechos fundamentales, como la salud cuando está en riesgo la vida o la integridad de una persona. El referendo y el plebiscito son mecanismos de participación ciudadana, y la moción de censura es un control político que ejerce el Congreso sobre los ministros."
    },

    {
      tema: "geografia",
      habilidad: "Pisos térmicos · Infografía",
      dificultad: "Fácil",
      texto: "En una clase de Geografía se presenta esta infografía sobre los pisos térmicos de una ladera de la región Andina.",
      visual: {
        tipo: "infografia",
        estilo: "infografia",
        titulo: "Pisos térmicos de una ladera andina",
        descripcion: "Infografía sobre los pisos térmicos de una ladera andina: de 0 a 1000 m, tierra caliente (unos 24 °C), con plátano, cacao y caña; de 1000 a 2000 m, tierra templada (unos 18 °C), con café, maíz y frutales; de 2000 a 3000 m, tierra fría (unos 12 °C), con papa, cebolla y pastos para ganado; y por encima de 3000 m, páramo (unos 6 °C), con frailejones y nacimientos de agua, sin zona de cultivos.",
        subtitulo: "Temperatura promedio y cultivos típicos según la altitud",
        bloques: [
          {
            dato: "0–1000 m",
            titulo: "Tierra caliente",
            texto: "Unos 24 °C. Plátano, cacao y caña."
          },
          {
            dato: "1000–2000 m",
            titulo: "Tierra templada",
            texto: "Unos 18 °C. Café, maíz y frutales."
          },
          {
            dato: "2000–3000 m",
            titulo: "Tierra fría",
            texto: "Unos 12 °C. Papa, cebolla y pastos para ganado."
          },
          {
            dato: "Más de 3000 m",
            titulo: "Páramo",
            texto: "Unos 6 °C. Frailejones y nacimientos de agua; no es zona de cultivos."
          }
        ],
        nota: "La temperatura desciende aproximadamente 6 °C por cada 1000 m que se sube."
      },
      pregunta: "En una ladera de la región Andina se quiere sembrar café. Según la infografía, ¿cuál es el piso térmico más adecuado y por qué?",
      opciones: ["Tierra caliente (0–1000 m), porque es el piso con mayor temperatura y el café necesita mucho calor.", "Tierra fría (2000–3000 m), porque el café solo crece donde hay temperaturas bajas y heladas frecuentes.", "Tierra templada (1000–2000 m), porque allí se ubica el café y las temperaturas son moderadas.", "Páramo (más de 3000 m), porque los nacimientos de agua riegan los cafetales."],
      correcta: 2,
      explicacion: "La infografía ubica el cultivo del café en la tierra templada, entre 1000 y 2000 m de altitud, donde la temperatura promedio es de unos 18 °C. En la tierra caliente (0–1000 m) se cultivan plátano, cacao y caña; en la tierra fría (2000–3000 m), papa, cebolla y pastos para ganado; y en el páramo (más de 3000 m) hay frailejones y nacimientos de agua, pero no es zona de cultivos."
    },

    {
      tema: "historia",
      habilidad: "Fuentes históricas · Línea de tiempo",
      dificultad: "Medio",
      texto: "Un estudiante elabora esta línea de tiempo para comparar cuatro constituciones de Colombia.",
      visual: {
        tipo: "figura",
        titulo: "Línea de tiempo: cuatro constituciones de Colombia",
        descripcion: "Línea de tiempo con cuatro constituciones de Colombia: 1821, Constitución de Cúcuta, que organiza la Gran Colombia con régimen centralista; 1863, Constitución de Rionegro, que establece los Estados Unidos de Colombia con régimen federal; 1886, La Regeneración, con una constitución centralista y un presidente fortalecido; y 1991, Constitución de 1991, que define un Estado Social de Derecho y reconoce la diversidad cultural.",
        ancho: 340,
        alto: 260,
        elementos: [
          {
            tipo: "linea",
            x1: 38,
            y1: 18,
            x2: 38,
            y2: 246,
            borde: "#64748b",
            anchoBorde: 3
          },
          {
            tipo: "circulo",
            cx: 38,
            cy: 42,
            radio: 9,
            relleno: "#1d4ed8",
            borde: "#ffffff",
            anchoBorde: 2
          },
          {
            tipo: "circulo",
            cx: 38,
            cy: 102,
            radio: 9,
            relleno: "#0f766e",
            borde: "#ffffff",
            anchoBorde: 2
          },
          {
            tipo: "circulo",
            cx: 38,
            cy: 162,
            radio: 9,
            relleno: "#b45309",
            borde: "#ffffff",
            anchoBorde: 2
          },
          {
            tipo: "circulo",
            cx: 38,
            cy: 222,
            radio: 9,
            relleno: "#6d28d9",
            borde: "#ffffff",
            anchoBorde: 2
          },
          {
            tipo: "rectangulo",
            x: 58,
            y: 18,
            ancho: 272,
            alto: 48,
            relleno: "#eff6ff",
            borde: "#93c5fd",
            radio: 8,
            anchoBorde: 1.5
          },
          {
            tipo: "texto",
            x: 68,
            y: 35,
            texto: "1821 · Constitución de Cúcuta",
            tamano: 10,
            color: "#1e3a8a",
            peso: 800,
            ancla: "start"
          },
          {
            tipo: "texto",
            x: 68,
            y: 52,
            texto: "Organiza la Gran Colombia con régimen centralista.",
            tamano: 8.5,
            color: "#334155",
            peso: 500,
            ancla: "start"
          },
          {
            tipo: "rectangulo",
            x: 58,
            y: 78,
            ancho: 272,
            alto: 48,
            relleno: "#ecfdf5",
            borde: "#6ee7b7",
            radio: 8,
            anchoBorde: 1.5
          },
          {
            tipo: "texto",
            x: 68,
            y: 95,
            texto: "1863 · Constitución de Rionegro",
            tamano: 10,
            color: "#065f46",
            peso: 800,
            ancla: "start"
          },
          {
            tipo: "texto",
            x: 68,
            y: 112,
            texto: "Estados Unidos de Colombia: régimen federal.",
            tamano: 8.5,
            color: "#334155",
            peso: 500,
            ancla: "start"
          },
          {
            tipo: "rectangulo",
            x: 58,
            y: 138,
            ancho: 272,
            alto: 48,
            relleno: "#fffbeb",
            borde: "#fcd34d",
            radio: 8,
            anchoBorde: 1.5
          },
          {
            tipo: "texto",
            x: 68,
            y: 155,
            texto: "1886 · La Regeneración",
            tamano: 10,
            color: "#92400e",
            peso: 800,
            ancla: "start"
          },
          {
            tipo: "texto",
            x: 68,
            y: 172,
            texto: "Constitución centralista con un presidente fortalecido.",
            tamano: 8.5,
            color: "#334155",
            peso: 500,
            ancla: "start"
          },
          {
            tipo: "rectangulo",
            x: 58,
            y: 198,
            ancho: 272,
            alto: 48,
            relleno: "#f5f3ff",
            borde: "#c4b5fd",
            radio: 8,
            anchoBorde: 1.5
          },
          {
            tipo: "texto",
            x: 68,
            y: 215,
            texto: "1991 · Constitución de 1991",
            tamano: 10,
            color: "#5b21b6",
            peso: 800,
            ancla: "start"
          },
          {
            tipo: "texto",
            x: 68,
            y: 232,
            texto: "Estado Social de Derecho y diversidad cultural.",
            tamano: 8.5,
            color: "#334155",
            peso: 500,
            ancla: "start"
          }
        ]
      },
      pregunta: "Según la línea de tiempo, ¿qué cambio político se produjo entre la Constitución de 1863 y la de 1886?",
      opciones: ["Se pasó de un régimen federal, con estados con poder propio, a un régimen centralista con un presidente más fuerte.", "Se pasó de una monarquía a una república federal.", "Se eliminó el poder del presidente y se entregó todo el poder a los estados.", "Se pasó de un Estado centralista a un Estado federal que reconoció la diversidad cultural."],
      correcta: 0,
      explicacion: "La línea de tiempo muestra que la Constitución de 1863 (Rionegro) organizó los Estados Unidos de Colombia con un régimen federal, mientras que la Constitución de 1886, impulsada durante la Regeneración, estableció una república centralista y fortaleció al presidente. Colombia no pasó de una monarquía a una república en ese período, porque ya era una república desde la independencia. Tampoco se eliminó la Presidencia ni se pasó del centralismo al federalismo en 1886; el reconocimiento de la diversidad cultural y el Estado Social de Derecho llegaron con la Constitución de 1991."
    },

    {
      tema: "constitucion",
      habilidad: "Organización del Estado · Tabla",
      dificultad: "Fácil",
      texto: "Un estudiante consulta esta tabla sobre la organización del Estado colombiano.",
      tabla: {
        encabezados: ["Rama del poder público", "Quiénes la integran", "Función principal"],
        filas: [
          ["Legislativa", "Congreso de la República (Senado y Cámara)", "Elaborar las leyes, reformar la Constitución y hacer control político."],
          ["Ejecutiva", "Presidente de la República, ministros y demás autoridades del Gobierno", "Dirigir la acción del Gobierno, ejecutar y reglamentar las leyes."],
          ["Judicial", "Jueces y magistrados de las cortes y tribunales", "Administrar justicia y resolver los conflictos que la ley somete a su decisión."]
        ]
      },
      pregunta: "El Congreso aprueba una ley que crea un programa de alimentación escolar. Según la tabla, ¿qué rama del poder público debe encargarse de ponerla en funcionamiento y reglamentarla?",
      opciones: ["La Legislativa, porque es la encargada de elaborar las leyes.", "La Judicial, porque resuelve los conflictos que surgen de las leyes.", "Ninguna, porque los programas escolares dependen únicamente de cada colegio.", "La Ejecutiva, porque dirige la acción del Gobierno y ejecuta y reglamenta las leyes."],
      correcta: 3,
      explicacion: "La tabla indica que la rama Ejecutiva dirige la acción del Gobierno y se encarga de ejecutar y reglamentar las leyes. Por eso, después de que el Congreso aprueba la ley que crea el programa, el Gobierno debe reglamentarla y ponerla en funcionamiento. La rama Legislativa elabora las leyes, pero no las ejecuta; la Judicial administra justicia y resuelve conflictos; y los programas escolares no dependen únicamente de los colegios cuando son creados por una ley."
    },

    {
      tema: "geografia",
      habilidad: "Perspectivas · Conflicto socioambiental",
      dificultad: "Medio",
      texto: "En el concejo municipal se debate un proyecto minero en el páramo El Cóndor. Una emisora local presenta esta infografía con tres voces.",
      visual: {
        tipo: "infografia",
        estilo: "infografia",
        titulo: "Debate por el uso del suelo en el páramo El Cóndor",
        descripcion: "Infografía con tres voces sobre un proyecto minero en un páramo: la Junta de Acueducto Rural teme que la minería reduzca el caudal y contamine el agua de 600 familias; la Empresa Minera del Oriente dice que genera 140 empleos y recursos para obras, y que recirculará el agua; la Mesa Ambiental del Municipio propone un estudio técnico independiente y una consulta pública antes de decidir.",
        subtitulo: "Tres voces del debate en el concejo municipal",
        bloques: [
          {
            titulo: "Junta de Acueducto Rural",
            texto: "El páramo abastece de agua a 600 familias. Tememos que la minería reduzca el caudal y contamine las fuentes."
          },
          {
            titulo: "Empresa Minera del Oriente",
            texto: "La mina genera 140 empleos y aporta recursos para obras del municipio. Nos comprometemos a recircular el agua."
          },
          {
            titulo: "Mesa Ambiental del Municipio",
            texto: "Proponemos un estudio técnico independiente y una consulta pública antes de decidir."
          }
        ],
        nota: "El concejo municipal debe decidir si autoriza o no el proyecto minero."
      },
      pregunta: "Según la infografía, ¿qué propuesta permitiría tomar una decisión que considere el agua, el empleo y la opinión de la comunidad?",
      opciones: ["Autorizar la minería de inmediato, sin estudios, para no perder los empleos.", "Prohibir cualquier actividad económica en el municipio para proteger el páramo.", "Hacer un estudio técnico independiente sobre el efecto en el agua y decidir con participación ciudadana, con medidas para cuidar el caudal.", "Trasladar el acueducto a otro municipio sin informar a las familias."],
      correcta: 2,
      explicacion: "La Mesa Ambiental propone un estudio técnico independiente y una consulta pública antes de decidir; la Junta de Acueducto pide proteger el agua de 600 familias y la empresa defiende los 140 empleos y ofrece recircular el agua. Una decisión que considere el agua, el empleo y la comunidad debe evaluar técnicamente los efectos, escuchar a los actores y acordar medidas para cuidar el caudal. Las otras opciones ignoran a algún actor o impiden evaluar los efectos antes de decidir."
    },

    {
      tema: "constitucion",
      habilidad: "Decisiones públicas · Dimensiones",
      dificultad: "Difícil",
      texto: "En un municipio, la alcaldía propone prohibir la circulación de carros y motos particulares en el centro histórico entre las 6:00 a. m. y las 8:00 p. m., para reducir la contaminación y los trancones. Los comerciantes de la zona temen perder clientes; las organizaciones ambientales apoyan la medida; y los habitantes de barrios alejados piden que primero se mejoren las rutas de bus. La alcaldía quiere aprobar la medida en un mes, sin hacer cambios.",
      pregunta: "Si el concejo municipal quiere evaluar la propuesta de manera sistémica, ¿cuál de las siguientes acciones sería más adecuada?",
      opciones: ["Aprobar la medida tal como está, porque solo importa el beneficio ambiental.", "Analizar cómo afecta la medida al comercio, al empleo y al acceso al centro de quienes viven lejos, y considerar mejorar primero el transporte público.", "Consultar únicamente a las organizaciones ambientales, porque son las que conocen el tema.", "Rechazar cualquier medida ambiental, porque las actividades económicas siempre deben tener prioridad."],
      correcta: 1,
      explicacion: "Evaluar de manera sistémica implica reconocer que una decisión pública tiene efectos en varias dimensiones —ambiental, económica y social— y en distintos actores. La propuesta de la alcaldía puede reducir la contaminación y los trancones, pero también afectar las ventas de los comerciantes y la movilidad de quienes viven lejos del centro. Por eso conviene analizar esos efectos y considerar alternativas como mejorar el transporte público antes de decidir. Las otras opciones miran una sola dimensión o excluyen a algunos actores."
    },
    {
      tema: "historia",
      habilidad: "Causalidad histórica",
      dificultad: "Fácil",
      texto: "En una línea de tiempo elaborada por estudiantes de grado undécimo aparece el año 1819 junto a los nombres de Simón Bolívar, Francisco de Paula Santander y la Batalla de Boyacá. El docente pide explicar por qué ese año se considera decisivo para la independencia de la Nueva Granada.",
      pregunta: "¿Qué explicación responde mejor a la pregunta del docente?",
      opciones: ["En 1819, con la victoria de la Batalla de Boyacá, se consolidó la independencia de la Nueva Granada y se abrió el camino para la creación de la Gran Colombia.", "En 1819 se firmó el acta que creó la Junta Suprema de Gobierno en Santa Fe, con lo que terminó definitivamente el dominio español.", "En 1819 se expulsó a los españoles de todos los territorios de América del Sur, incluidos Perú y Bolivia.", "En 1819 se reunió el Congreso que redactó la Constitución de 1991 y reconoció los derechos de las minorías."],
      correcta: 0,
      explicacion: "La Batalla de Boyacá, librada el 7 de agosto de 1819, fue decisiva para la independencia de la Nueva Granada y abrió paso al proyecto de la Gran Colombia. El acta de la Junta Suprema de Gobierno es del 20 de julio de 1810; las campañas que liberaron Perú y Bolivia fueron posteriores; y la Constitución de 1991 es un hecho del siglo XX."
    },
    {
      tema: "historia",
      habilidad: "Concepto histórico",
      dificultad: "Fácil",
      texto: "En un taller de historia, un estudiante lee que en la Nueva Granada los españoles recibían un grupo de indígenas para que trabajaran para ellos y les pagaran tributo, a cambio de protegerlos y enseñarles la religión católica. Esa institución se llamó encomienda.",
      pregunta: "¿Qué relación de poder muestra la descripción?",
      opciones: ["Un acuerdo entre iguales en el que los indígenas cedían voluntariamente sus tierras a cambio de protección militar.", "Una relación de dominación colonial en la que los indígenas debían trabajar y tributar a un encomendero europeo.", "Un sistema de esclavitud exclusivamente africana, sin participación de la población indígena.", "Una alianza militar entre indígenas y españoles para expulsar a otros colonizadores europeos."],
      correcta: 1,
      explicacion: "La encomienda fue una institución colonial mediante la cual un español recibía indígenas a su cargo para que trabajaran y tributaran, bajo la justificación de protegerlos y evangelizarlos. No fue un acuerdo entre iguales ni una alianza militar, y aunque existió esclavitud africana, la encomienda se aplicó a la población indígena."
    },
    {
      tema: "historia",
      habilidad: "Sociedades prehispánicas",
      dificultad: "Fácil",
      texto: "En el Museo del Oro, un guía explica que los muiscas habitaron el altiplano cundiboyacense, cultivaban maíz, papa y otros productos, y elaboraban piezas de oro mediante la técnica de la cera perdida. También recuerda que no formaron un solo Estado centralizado, sino varios cacicazgos.",
      pregunta: "Según la explicación del guía, ¿cuál de las siguientes afirmaciones describe correctamente a los muiscas?",
      opciones: ["Fueron un imperio centralizado dirigido por un solo monarca que conquistó los Andes.", "Fueron navegantes del Caribe que vivieron principalmente de la pesca oceánica.", "Fueron un pueblo agricultor y orfebre que se organizó en varios cacicazgos.", "Fueron un pueblo nómada que no practicó la agricultura ni la metalurgia."],
      correcta: 2,
      explicacion: "Los muiscas se asentaron en el altiplano cundiboyacense, fueron agricultores y destacados orfebres, y se organizaron en cacicazgos como los de Bacatá, Hunza, Sugamuxi y Tundama. No fueron un imperio centralizado como el de los incas, ni navegantes del Caribe, ni un pueblo nómada sin agricultura."
    },
    {
      tema: "historia",
      habilidad: "Análisis de cambio social",
      dificultad: "Medio",
      texto: "En 1851, bajo la presidencia de José Hilario López, el Congreso de la Nueva Granada aprobó la ley del 21 de mayo que declaró la libertad de las personas esclavizadas a partir del 1 de enero de 1852. La medida generó debates: algunos propietarios se mostraban reacios porque perdían mano de obra, mientras que líderes abolicionistas la consideraban un paso indispensable para la igualdad. La ley también previó indemnizaciones para los dueños mediante avalúos y vales de deuda pública.",
      pregunta: "¿Qué permite concluir el texto sobre la abolición de la esclavitud en la Nueva Granada?",
      opciones: ["Fue un proceso sin oposición de los sectores propietarios.", "Fue una medida aprobada por la presión exclusiva de potencias extranjeras, sin debate interno.", "Eliminó de inmediato todas las desigualdades sociales y económicas de la población afrodescendiente.", "Fue una decisión política y social que afectó intereses económicos y generó tensiones sobre la indemnización y el trabajo."],
      correcta: 3,
      explicacion: "El texto muestra que la abolición fue resultado de un debate político y social: los propietarios veían afectados sus intereses y la ley contempló indemnizaciones, mientras los abolicionistas la defendían como un paso hacia la igualdad. Por eso no fue una medida sin oposición, ni impuesta solo desde el exterior, ni bastó para eliminar de inmediato todas las desigualdades."
    },
    {
      tema: "historia",
      habilidad: "Causalidad histórica",
      dificultad: "Medio",
      texto: "El 9 de abril de 1948 fue asesinado en Bogotá el político liberal Jorge Eliécer Gaitán. Ese día y los siguientes, multitudes se tomaron las calles, se produjeron saqueos e incendios en varias ciudades, y el episodio se conoció como el Bogotazo. Historiadores lo relacionan con el recrudecimiento de la violencia bipartidista en el país.",
      pregunta: "¿Cómo se explica la relación entre el asesinato de Gaitán y el recrudecimiento de la violencia?",
      opciones: ["La muerte de un líder con amplio respaldo popular canalizó el descontento acumulado y desencadenó una ola de violencia política que se prolongó por años.", "El asesinato fue un hecho aislado que no tuvo relación con la política de la época.", "El Bogotazo fue una manifestación pacífica que logró la reconciliación inmediata entre liberales y conservadores.", "La violencia de esos años se debió únicamente a factores económicos internacionales, ajenos a la política colombiana."],
      correcta: 0,
      explicacion: "El asesinato de Gaitán, líder con gran apoyo popular, desató el Bogotazo y agravó la confrontación entre liberales y conservadores, que se extendió durante los años siguientes. No fue un hecho aislado ni una manifestación pacífica, y reducir la violencia de esa época a factores externos desconoce el peso de la política bipartidista interna."
    },
    {
      tema: "historia",
      habilidad: "Análisis de perspectivas",
      dificultad: "Medio",
      texto: "A finales del siglo XVIII, en la colonia francesa de Saint-Domingue, las personas esclavizadas se levantaron contra sus amos. Tras años de guerra, en 1804 se proclamó la independencia de Haití, primera república independiente de América Latina y el Caribe liderada por personas antes esclavizadas. El proceso fue observado con temor por las élites esclavistas de América y con esperanza por algunos abolicionistas.",
      pregunta: "¿Qué muestra la reacción de las élites esclavistas y de los abolicionistas frente a la independencia de Haití?",
      opciones: ["Que la revolución haitiana fue un asunto local sin resonancia en el resto del continente.", "Que el ejemplo de Haití ponía en discusión el orden esclavista y, por eso, despertaba temores y esperanzas políticas encontradas.", "Que todos los sectores de América apoyaron por igual la independencia de Haití.", "Que la independencia de Haití solo interesó a Francia y no a las colonias vecinas."],
      correcta: 1,
      explicacion: "Las élites esclavistas temían que el ejemplo haitiano inspirara rebeliones de personas esclavizadas en sus territorios, mientras los abolicionistas lo veían como una esperanza de libertad. Esa diferencia de reacciones muestra que el proceso tuvo amplia resonancia política y que no hubo una posición única en el continente."
    },
    {
      tema: "historia",
      habilidad: "Ciudadanía y derechos políticos",
      dificultad: "Medio",
      texto: "En 1954, durante el gobierno de Gustavo Rojas Pinilla, se aprobó la reforma constitucional que reconoció a las mujeres el derecho al voto en Colombia. Ese derecho se hizo efectivo en el plebiscito de 1957, cuando las mujeres votaron por primera vez.",
      pregunta: "¿Qué cambio político representa este hecho?",
      opciones: ["La eliminación del voto de los hombres en las elecciones nacionales.", "La entrega del derecho al voto a personas menores de edad.", "La ampliación de la ciudadanía política mediante el reconocimiento del voto a las mujeres, luego de años de movilización sufragista.", "La creación de la circunscripción especial indígena en el Senado."],
      correcta: 2,
      explicacion: "La reforma de 1954 reconoció el derecho de las mujeres a elegir y ser elegidas, y en 1957 ellas votaron por primera vez. Fue una ampliación de la ciudadanía política impulsada por décadas de movilización sufragista. No eliminó el voto masculino, no incluyó a menores de edad y la circunscripción indígena se creó con la Constitución de 1991."
    },
    {
      tema: "historia",
      habilidad: "Análisis de fuentes",
      dificultad: "Medio",
      texto: "Un informe de inspección de fábricas en Inglaterra, hacia 1840, denuncia que niños de ocho a doce años trabajan hasta catorce horas diarias en condiciones peligrosas y que las multas les descuentan buena parte del salario. El documento recomienda limitar la jornada infantil y crear escuelas.",
      pregunta: "A partir del informe, ¿qué característica de la industrialización del siglo XIX se evidencia?",
      opciones: ["Que la industrialización eliminó el trabajo infantil en Europa desde sus inicios.", "Que las fábricas inglesas solo empleaban a trabajadores adultos sindicalizados.", "Que el Estado inglés ya garantizaba desde el siglo XVIII jornadas de ocho horas y educación gratuita para todos los niños.", "Que la búsqueda de mayores ganancias llevó a usar mano de obra infantil y a jornadas extenuantes, lo que motivó demandas de regulación estatal."],
      correcta: 3,
      explicacion: "El informe denuncia jornadas extenuantes de niños en fábricas y pide limitar el trabajo infantil y crear escuelas, lo que muestra cómo la industrialización generó explotación laboral y, al mismo tiempo, demandas de regulación estatal. Las demás opciones contradicen el documento: el trabajo infantil existía, las fábricas no empleaban solo a adultos sindicalizados y no había jornada de ocho horas ni educación garantizada para todos."
    },
    {
      tema: "historia",
      habilidad: "Resistencia política",
      dificultad: "Medio",
      texto: "En 1930, Mahatma Gandhi encabezó la Marcha de la Sal: caminó unos 390 kilómetros hasta el mar para recoger sal, desobedeciendo el monopolio que el gobierno colonial británico había impuesto sobre ese producto. La acción fue pacífica y atrajo la atención del mundo sobre la dominación británica en la India.",
      pregunta: "¿Por qué la Marcha de la Sal fue una forma eficaz de resistencia política?",
      opciones: ["Porque convirtió una necesidad cotidiana en un acto público de desobediencia que cuestionó la legitimidad del dominio colonial y sumó apoyo internacional.", "Porque logró derrotar militarmente al ejército británico en una batalla decisiva.", "Porque propuso reemplazar la dominación británica por una dictadura dirigida por Gandhi.", "Porque buscó negociar con el Reino Unido la ampliación del monopolio de la sal a otras colonias."],
      correcta: 0,
      explicacion: "La marcha desobedeció de manera pacífica y pública el monopolio británico de la sal, un producto de uso cotidiano, y dio visibilidad mundial a las demandas de independencia de la India. No fue una victoria militar, no pretendía instaurar una dictadura y no buscaba ampliar el monopolio, sino desafiarlo."
    },
    {
      tema: "historia",
      habilidad: "Contraste de fuentes",
      dificultad: "Difícil",
      texto: "Sobre la conquista de América se conservan dos tipos de testimonios. Un cronista español del siglo XVI escribe que los indígenas recibieron a los expedicionarios con regalos y que la evangelización justificaba la ocupación de sus tierras. Un líder indígena, citado en una crónica posterior, recuerda que los extranjeros tomaron sus alimentos, exigieron oro y repartieron sus tierras entre los caciques que se aliaron con ellos.",
      pregunta: "¿Qué aspecto del trabajo del historiador se ilustra mejor con estos dos testimonios?",
      opciones: ["Que los documentos antiguos siempre dicen la verdad y no necesitan compararse.", "Que es necesario contrastar fuentes con puntos de vista distintos para identificar sus intereses y construir una explicación más completa de los hechos.", "Que la historia de la conquista debe escribirse solo con las fuentes producidas por los vencedores.", "Que los testimonios indígenas no tienen valor porque fueron recogidos por cronistas."],
      correcta: 1,
      explicacion: "Los dos testimonios describen los mismos hechos desde posiciones opuestas: uno justifica la ocupación y el otro denuncia abusos. El historiador debe contrastarlos, preguntarse por los intereses de cada testigo y construir una interpretación más completa. No se trata de creer ciegamente en un documento ni de descartar de antemano una de las voces."
    },
    {
      tema: "historia",
      habilidad: "Evaluación de argumentos",
      dificultad: "Difícil",
      texto: "Un historiador afirma: «La Guerra de los Mil Días (1899-1902) dejó al país debilitado económica y militarmente. Poco después, en 1903, Panamá se separó de Colombia con el apoyo de Estados Unidos, interesado en construir un canal interoceánico». Otro autor sostiene que la separación se explica únicamente por la decisión de Estados Unidos y no por la situación interna colombiana.",
      pregunta: "¿Qué valoración es más adecuada sobre las dos afirmaciones?",
      opciones: ["Ambas son incompatibles y no pueden relacionarse, porque una habla de guerra y otra de política exterior.", "La segunda es mejor porque los factores externos nunca influyen en la política de un país.", "La primera es más completa porque relaciona el debilitamiento interno con el interés externo, mientras que la segunda reduce un proceso complejo a una sola causa.", "Las dos explican el mismo proceso de manera idéntica, sin diferencias de enfoque."],
      correcta: 2,
      explicacion: "La primera afirmación articula dos factores: el debilitamiento interno tras la Guerra de los Mil Días y el interés de Estados Unidos en el canal. La segunda reduce la separación de Panamá a una sola causa externa. En historia, explicar un proceso complejo suele requerir varios factores, por lo que la primera valoración es más completa."
    },
    {
      tema: "historia",
      habilidad: "Análisis crítico de fuentes",
      dificultad: "Difícil",
      texto: "La Declaración de los Derechos del Hombre y del Ciudadano, aprobada en Francia en 1789, proclamó que los hombres nacen y permanecen libres e iguales en derechos. Sin embargo, las mujeres quedaron excluidas de la ciudadanía política y la esclavitud siguió vigente en las colonias francesas hasta que fue abolida en 1794. En 1791, Olympe de Gouges publicó una Declaración de los Derechos de la Mujer y de la Ciudadana para denunciar esa exclusión.",
      pregunta: "¿Qué contradicción de la Revolución Francesa pone de relieve el texto?",
      opciones: ["Que la Declaración reconocía la igualdad de las mujeres desde 1789.", "Que la Revolución Francesa abolió la esclavitud en todo el mundo en 1789.", "Que Olympe de Gouges se oponía a que las mujeres tuvieran derechos políticos.", "Que la proclamación de la igualdad universal convivió con la exclusión de las mujeres y de las personas esclavizadas."],
      correcta: 3,
      explicacion: "La Declaración de 1789 proclamó la libertad y la igualdad, pero en la práctica las mujeres no fueron reconocidas como ciudadanas políticas y la esclavitud continuó en las colonias. Olympe de Gouges denunció esa exclusión reclamando derechos para las mujeres. Por eso el texto evidencia la contradicción entre la igualdad proclamada y las exclusiones reales."
    },
    {
      tema: "historia",
      habilidad: "Causalidad histórica",
      dificultad: "Medio",
      texto: "En 1781, en el Virreinato de la Nueva Granada, miles de campesinos y pequeños comerciantes marcharon desde Socorro y otros pueblos hacia Santa Fe para protestar contra el aumento de impuestos, las restricciones al cultivo de tabaco y las altas tasas que cobraban los funcionarios de la Corona. Aunque los líderes fueron ejecutados después, el movimiento dejó ver el descontento frente al gobierno colonial.",
      pregunta: "¿Qué causa explica mejor el movimiento comunero?",
      opciones: ["El descontento popular por las cargas fiscales y las medidas económicas de la Corona, que afectaban la vida cotidiana de campesinos y pequeños comerciantes.", "La defensa del libre comercio y la oposición a cualquier impuesto, incluidos los que fijaban los propios cabildos.", "La lucha por la independencia total de España, proclamada por los comuneros en 1781.", "El rechazo de los campesinos a la religión católica y a las autoridades eclesiásticas."],
      correcta: 0,
      explicacion: "El movimiento comunero surgió principalmente por el descontento frente a las reformas fiscales y económicas de la Corona, como los nuevos impuestos y las restricciones sobre el tabaco, que afectaban a campesinos y pequeños comerciantes. No fue una proclamación de independencia total ni un rechazo a la religión católica, y no se oponía a todos los impuestos en general."
    },
    {
      tema: "geografia",
      habilidad: "Localización espacial",
      dificultad: "Fácil",
      texto: "Para una feria escolar, una estudiante debe explicar la posición geográfica de Colombia en América. Prepara una cartelera sin mapas y escribe varias afirmaciones para que sus compañeros elijan la correcta.",
      pregunta: "¿Cuál de las siguientes afirmaciones sobre la posición geográfica de Colombia es correcta?",
      opciones: ["Colombia limita por tierra con todos los países de América del Sur.", "Colombia es el único país de América del Sur que tiene costas en el océano Pacífico y en el mar Caribe.", "Colombia se encuentra enteramente en la zona templada del hemisferio norte.", "Colombia no tiene fronteras terrestres con Brasil ni con Perú."],
      correcta: 1,
      explicacion: "Colombia es el único país de América del Sur con costas en el océano Pacífico y en el mar Caribe. No limita por tierra con todos los países del continente, pues no tiene frontera con Chile ni con Argentina, entre otros. Está en la zona intertropical, no en la zona templada, y sí tiene fronteras terrestres con Brasil y con Perú."
    },
    {
      tema: "geografia",
      habilidad: "Hidrografía",
      dificultad: "Fácil",
      texto: "En un taller de geografía, el profesor pide clasificar cuatro ríos colombianos según el lugar donde desembocan: el mar Caribe, el océano Pacífico, la cuenca del Orinoco o la cuenca del Amazonas.",
      pregunta: "¿Cuál de las siguientes parejas de río y lugar de desembocadura es correcta?",
      opciones: ["Río Caquetá: mar Caribe.", "Río Atrato: cuenca del Orinoco.", "Río Magdalena: mar Caribe.", "Río Meta: cuenca del Amazonas."],
      correcta: 2,
      explicacion: "El río Magdalena nace en el Macizo Colombiano y desemboca en el mar Caribe. El Caquetá desemboca en el Amazonas a través de Brasil; el Atrato llega al mar Caribe por el golfo de Urabá; y el Meta pertenece a la cuenca del Orinoco."
    },
    {
      tema: "geografia",
      habilidad: "Regiones naturales",
      dificultad: "Fácil",
      texto: "Un viajero recorre Colombia y describe tres paisajes: en el primero ve llanuras extensas dedicadas a la ganadería, con atardeceres amplios y ríos que se desbordan en época de lluvias; en el segundo, selva densa y ríos caudalosos; en el tercero, montañas frías y cultivos de papa.",
      pregunta: "¿A qué regiones naturales corresponden, en su orden, los paisajes descritos por el viajero?",
      opciones: ["Caribe, Pacífico y Orinoquía.", "Amazonía, Orinoquía y región Pacífica.", "Región Andina, Caribe y Amazonía.", "Orinoquía, Amazonía y región Andina."],
      correcta: 3,
      explicacion: "Las llanuras ganaderas con ríos que se desbordan caracterizan a la Orinoquía; la selva densa y los ríos caudalosos, a la Amazonía; y las montañas frías con cultivos de papa, a la región Andina. Las otras opciones alteran el orden o asignan paisajes que no corresponden a esas regiones."
    },
    {
      tema: "geografia",
      habilidad: "Relieve e hidrografía",
      dificultad: "Medio",
      texto: "En el sur de Colombia, en una zona de páramos y montañas conocida como Macizo Colombiano, nacen, entre otros, los ríos Magdalena, Cauca y Caquetá, que luego recorren el país en direcciones distintas.",
      pregunta: "¿Por qué se considera estratégica esta zona para el país?",
      opciones: ["Porque es el punto donde nacen ríos que abastecen extensas cuencas y regiones del país, por lo que su cuidado influye en el agua de millones de personas.", "Porque en ella se concentran las tierras más cálidas y los principales puertos marítimos.", "Porque allí se encuentran los principales yacimientos de petróleo y carbón del país.", "Porque al estar al nivel del mar permite la navegación durante todo el año."],
      correcta: 0,
      explicacion: "El Macizo Colombiano es una estrella fluvial: allí nacen el Magdalena, el Cauca, el Caquetá y otros ríos que abastecen vastas regiones. Cuidar sus páramos es esencial para regular el agua de millones de personas. No está al nivel del mar, no concentra los principales puertos ni los mayores yacimientos de petróleo y carbón."
    },
    {
      tema: "geografia",
      habilidad: "Geografía de la población",
      dificultad: "Medio",
      texto: "Un estudiante observa que la mayoría de la población colombiana vive en ciudades y municipios grandes, sobre todo en la región Andina y en las costas, mientras que extensas zonas de la Orinoquía y la Amazonía tienen muy poca población. Su profesor le pide explicar esta distribución.",
      pregunta: "¿Qué explicación de esta distribución de la población es más adecuada?",
      opciones: ["La Orinoquía y la Amazonía están deshabitadas porque el Estado prohibió el asentamiento de personas en esas regiones.", "La población se concentra en las ciudades y en las zonas andinas y costeras por la oferta de servicios, empleo, comercio y mejores condiciones de transporte, mientras que las regiones periféricas tienen menor densidad.", "La población colombiana se distribuye de manera uniforme en todo el territorio, sin diferencias entre regiones.", "Las ciudades colombianas crecieron únicamente porque las personas rechazan vivir cerca de los ríos."],
      correcta: 1,
      explicacion: "La concentración de la población en las ciudades y en las regiones andina y costeras se relaciona con la mayor oferta de empleo, servicios, comercio y vías de transporte, además de procesos históricos de migración del campo a la ciudad. La Orinoquía y la Amazonía no están deshabitadas ni prohibidas, y la distribución no es uniforme."
    },
    {
      tema: "geografia",
      habilidad: "Uso sostenible del suelo",
      dificultad: "Medio",
      texto: "En un municipio amazónico se debate un proyecto para ampliar la ganadería y la siembra de pastos. Un informe señala que la selva que rodea el municipio regula el ciclo del agua, alberga gran diversidad de especies y es el sustento de comunidades indígenas. Ganaderos locales argumentan que necesitan más tierra para mejorar sus ingresos.",
      pregunta: "¿Qué medida atendería mejor la necesidad económica de los ganaderos y la conservación de la selva?",
      opciones: ["Ampliar la frontera ganadera sobre la selva sin ningún control, porque los ingresos son la única prioridad.", "Prohibir toda actividad económica en el municipio sin ofrecer alternativas a sus habitantes.", "Impulsar técnicas ganaderas y agrícolas sostenibles en las áreas ya intervenidas, junto con alternativas productivas que no exijan tumbar más selva.", "Trasladar a todos los habitantes del municipio a las grandes ciudades para dejar libre la selva."],
      correcta: 2,
      explicacion: "La opción más equilibrada es mejorar la producción en las áreas ya intervenidas, con técnicas sostenibles y alternativas que generen ingresos sin ampliar la frontera agrícola. Ampliar la ganadería sin control destruye la selva; prohibir toda actividad sin alternativas afecta a la comunidad; y trasladar a todos los habitantes desconoce sus derechos y formas de vida."
    },
    {
      tema: "geografia",
      habilidad: "Explicación climática",
      dificultad: "Medio",
      texto: "Un estudiante de intercambio llega a Colombia desde Europa y pregunta por qué aquí no hay cuatro estaciones como en su país, sino épocas de lluvia y de sequía que varían según la región. Su anfitrión le explica que la ubicación del país respecto al ecuador influye en la cantidad de luz y calor que recibe a lo largo del año.",
      pregunta: "¿Qué respuesta debería dar el anfitrión para explicar la ausencia de cuatro estaciones?",
      opciones: ["Colombia está cerca al polo norte, por lo que recibe poca luz solar durante todo el año.", "En Colombia no llueve en ninguna época porque las cordilleras impiden el paso de las nubes.", "Las épocas de lluvia y sequía dependen únicamente de la distancia de Colombia a la Antártida.", "Colombia está en la zona intertropical, donde la duración del día y la temperatura varían poco a lo largo del año; por eso las épocas se distinguen más por las lluvias y por el relieve que por grandes cambios estacionales de temperatura."],
      correcta: 3,
      explicacion: "Colombia se ubica en la zona intertropical, cerca del ecuador, por lo que la duración del día y la temperatura no cambian tanto como en las zonas templadas. Las diferencias entre épocas secas y lluviosas y entre regiones dependen de factores como los vientos, la humedad y el relieve. Las otras opciones niegan hechos básicos del clima colombiano."
    },
    {
      tema: "geografia",
      habilidad: "Gestión del riesgo",
      dificultad: "Medio",
      texto: "En un barrio ubicado en una ladera empinada de una ciudad andina, varias familias construyeron sus casas cerca de una quebrada. Con la llegada de la temporada de lluvias, los vecinos notan grietas en el suelo y temen que ocurra un deslizamiento. La alcaldía propone varias acciones.",
      pregunta: "¿Qué medida de gestión del riesgo debería adoptarse?",
      opciones: ["Realizar un estudio técnico de la ladera, reubicar temporalmente a las familias en riesgo y ejecutar obras de estabilización y drenaje antes de que sea demasiado tarde.", "Esperar a que ocurra el desastre para luego reconstruir las casas en el mismo lugar.", "Pedir a los vecinos que no salgan de sus casas durante la temporada de lluvias y no hacer nada más.", "Construir más casas junto a la quebrada para aprovechar el espacio disponible."],
      correcta: 0,
      explicacion: "La gestión del riesgo busca anticiparse a los desastres. Ante grietas y lluvias intensas, lo adecuado es estudiar la ladera, proteger temporalmente a las familias y hacer obras de estabilización y drenaje. Esperar el desastre, encerrar a la gente sin medidas técnicas o construir más casas en la zona de riesgo aumentarían el peligro."
    },
    {
      tema: "geografia",
      habilidad: "Análisis económico territorial",
      dificultad: "Medio",
      texto: "Un municipio durante décadas dependió del cultivo de un solo producto, que vendía a compradores internacionales. Cuando el precio mundial cayó, muchos agricultores perdieron ingresos y el comercio local se redujo. La alcaldía y las asociaciones campesinas buscan evitar que esto vuelva a ocurrir.",
      pregunta: "¿Cuál de las siguientes estrategias reduce mejor la vulnerabilidad económica del municipio?",
      opciones: ["Continuar dependiendo del mismo producto y esperar que el precio internacional vuelva a subir.", "Diversificar la producción, promover asociaciones de productores y buscar nuevos mercados y productos con valor agregado.", "Vender únicamente en el mercado local y cerrar cualquier relación comercial con el exterior.", "Repartir las tierras del municipio en parcelas más pequeñas dedicadas todas al mismo cultivo."],
      correcta: 1,
      explicacion: "Depender de un solo producto y de un solo mercado hace vulnerable la economía local a los cambios de precios. Diversificar la producción, asociarse y buscar nuevos mercados y productos con valor agregado reduce ese riesgo. Seguir con el mismo cultivo, aislarse del comercio o dividir la tierra en parcelas del mismo producto no disminuyen la dependencia."
    },
    {
      tema: "geografia",
      habilidad: "Evaluación de argumentos",
      dificultad: "Difícil",
      texto: "El gobierno anuncia la construcción de una carretera que atravesará una zona de selva amazónica. Un funcionario afirma: «La vía traerá progreso y empleo para todos; por eso debe construirse sin demoras». Un grupo de científicos advierte que la carretera puede facilitar la deforestación, la colonización espontánea y afectar a pueblos indígenas. Las comunidades locales están divididas entre quienes esperan vender mejor sus productos y quienes temen perder su territorio y sus fuentes de agua.",
      pregunta: "¿Qué haría falta para comprobar si la carretera beneficiará a todos, como sostiene el funcionario?",
      opciones: ["Preguntar solo a los funcionarios que diseñaron el proyecto y aceptar sus cálculos sin revisión.", "Consultar únicamente a los comerciantes que viven en la capital del departamento.", "Comparar estudios independientes sobre los efectos económicos, sociales y ambientales de carreteras similares construidas en la selva y analizar quiénes ganarían y quiénes perderían con el proyecto.", "Decidir con base en el número de vehículos que se espera que usen la vía, sin considerar otros efectos."],
      correcta: 2,
      explicacion: "Afirmar que la carretera traerá «progreso y empleo para todos» exige evidencia sobre efectos económicos, sociales y ambientales, y sobre cómo se distribuyen entre distintos grupos. Comparar estudios independientes de casos similares y analizar ganadores y perdedores permite evaluar esa afirmación. Preguntar solo a los funcionarios o a un grupo interesado, o mirar solo el número de vehículos, daría una visión parcial."
    },
    {
      tema: "geografia",
      habilidad: "Adaptación al medio",
      dificultad: "Medio",
      texto: "En la península de La Guajira, donde las lluvias son escasas y el suelo es árido, el pueblo wayuu ha desarrollado prácticas como la construcción de jagüeyes (depósitos para recoger agua de lluvia), el pastoreo de cabras y ovejas y una organización social en clanes. La Sierra Nevada de Santa Marta, al sur de la península, influye en las condiciones climáticas de la zona.",
      pregunta: "¿Qué muestra el caso descrito sobre la relación entre las sociedades y su ambiente?",
      opciones: ["Que los wayuu viven de la misma manera que las comunidades de la selva húmeda, sin importar el clima.", "Que la escasez de agua no influye en las formas de organización de las comunidades.", "Que la Sierra Nevada no tiene ninguna relación con el clima de La Guajira.", "Que las sociedades adaptan sus prácticas productivas y su organización a las condiciones del clima y del relieve."],
      correcta: 3,
      explicacion: "Los jagüeyes para almacenar agua, el pastoreo de cabras y ovejas y la organización en clanes muestran cómo el pueblo wayuu ha adaptado sus prácticas y su vida social a un ambiente seco y a las condiciones del relieve. Las otras opciones niegan esa relación entre sociedad, clima y territorio."
    },
    {
      tema: "geografia",
      habilidad: "Geografía política",
      dificultad: "Difícil",
      texto: "Tras una disputa entre Colombia y Nicaragua, la Corte Internacional de Justicia se pronunció en 2012 sobre los límites marítimos en el mar Caribe. El fallo reafirmó la soberanía de Colombia sobre las islas de San Andrés, Providencia y Santa Catalina, pero trazó una nueva delimitación de espacios marítimos que Colombia consideró lesiva para sus intereses. En un foro escolar, un estudiante pregunta: «Si Colombia conservó las islas, ¿por qué hubo tanta discusión sobre el mar?».",
      pregunta: "¿Cuál de las siguientes respuestas explica mejor la diferencia entre las islas y los espacios marítimos?",
      opciones: ["Las islas son territorio bajo soberanía del Estado, mientras que la zona económica exclusiva otorga al Estado derechos soberanos sobre los recursos y jurisdicción limitada, sin soberanía plena sobre el mar.", "Las islas y las zonas marítimas son exactamente lo mismo, de modo que quien posee las islas posee todo el océano sin límites.", "Un fallo internacional sobre límites marítimos le quita automáticamente al Estado la soberanía sobre sus islas.", "Colombia no tiene derechos sobre ningún espacio marítimo si conserva las islas."],
      correcta: 0,
      explicacion: "La soberanía sobre las islas es distinta de los derechos sobre los espacios marítimos. La zona económica exclusiva no equivale a soberanía plena sobre el mar: el Estado tiene derechos soberanos para explorar y explotar recursos y ciertas jurisdicciones, pero otros Estados conservan derechos como la navegación. Por eso el fallo pudo confirmar la soberanía sobre las islas y, a la vez, generar un debate sobre la delimitación del mar."
    },
    {
      tema: "geografia",
      habilidad: "Análisis demográfico",
      dificultad: "Difícil",
      texto: "En un municipio rural de la región Andina, la mayoría de los jóvenes entre 18 y 25 años emigra a las ciudades para estudiar o trabajar. Las autoridades locales observan que muchas veredas quedan habitadas por adultos mayores, que la matrícula escolar disminuye y que faltan trabajadores para las labores agrícolas.",
      pregunta: "¿Qué conclusión describe mejor una consecuencia demográfica y económica de esta situación?",
      opciones: ["El municipio experimenta un aumento de la natalidad y una mayor disponibilidad de mano de obra agrícola.", "El municipio tiende al envejecimiento de su población y a la reducción de su fuerza laboral, lo que puede afectar la producción local y la prestación de servicios.", "El municipio se rejuvenece y su economía agrícola se fortalece por la llegada de nuevos pobladores.", "La migración de los jóvenes no tiene efectos sobre la estructura de la población ni sobre la economía del municipio."],
      correcta: 1,
      explicacion: "Si los jóvenes emigran y quedan adultos mayores, la población tiende a envejecer y disminuye la fuerza laboral disponible, lo que puede afectar la producción agrícola, la matrícula escolar y los servicios. Las otras opciones afirman lo contrario de lo que describe el caso o niegan sus efectos."
    },
    {
      tema: "constitucion",
      habilidad: "Principios constitucionales",
      dificultad: "Fácil",
      texto: "En una clase de Constitución, el docente escribe en el tablero el artículo 3 de la Constitución de 1991: «La soberanía reside exclusivamente en el pueblo, del cual emana el poder público». Luego pide a los estudiantes relacionarlo con una situación cotidiana.",
      pregunta: "¿Qué situación cotidiana expresa mejor el principio de la soberanía popular?",
      opciones: ["Un funcionario nombrado por el presidente decide todas las políticas del país sin consultar a nadie.", "Un grupo económico define las leyes del país porque tiene mayor capacidad de inversión.", "Los ciudadanos eligen a sus gobernantes y representantes mediante el voto y pueden participar en decisiones públicas.", "Los jueces pueden cambiar la Constitución cuando lo consideren necesario."],
      correcta: 2,
      explicacion: "La soberanía popular significa que el poder público emana del pueblo, que elige a sus gobernantes y representantes y puede participar en las decisiones públicas. No corresponde a un funcionario sin control, ni a un grupo económico, ni a los jueces, que aplican la Constitución pero no la reforman a su arbitrio."
    },
    {
      tema: "constitucion",
      habilidad: "Protección de derechos",
      dificultad: "Fácil",
      texto: "Una persona es retenida por la policía en la calle sin orden de autoridad competente y sin que haya cometido un delito en flagrancia. Permanece varios días incomunicada y no se le informa el motivo de su detención.",
      pregunta: "¿Qué derechos fundamentales se vulneran en esta situación?",
      opciones: ["El derecho a la propiedad privada y el derecho al trabajo.", "El derecho a la educación y el derecho a la vivienda.", "El derecho de petición y el derecho a la libre asociación.", "El derecho a la libertad personal y el derecho a la defensa y al debido proceso."],
      correcta: 3,
      explicacion: "Una detención sin orden judicial ni flagrancia, seguida de incomunicación y de la falta de información sobre los motivos, vulnera la libertad personal y las garantías del debido proceso y la defensa. Los demás derechos mencionados no son los que se afectan directamente en esta situación."
    },
    {
      tema: "constitucion",
      habilidad: "Mecanismos de participación",
      dificultad: "Fácil",
      texto: "En un municipio, las juntas de acción comunal de varios barrios quieren que el concejo discuta públicamente un proyecto sobre el servicio de agua. Solicitaron que se realice una sesión en la que los habitantes puedan intervenir directamente y exponer sus argumentos ante los concejales.",
      pregunta: "¿Qué mecanismo de participación ciudadana corresponde a la situación descrita?",
      opciones: ["El cabildo abierto.", "El plebiscito.", "La revocatoria del mandato.", "La acción de grupo."],
      correcta: 0,
      explicacion: "El cabildo abierto es la reunión pública del concejo municipal, de la asamblea departamental o de las juntas administradoras locales en la que los habitantes pueden intervenir directamente para discutir asuntos de interés para la comunidad. El plebiscito y la revocatoria del mandato son mecanismos de participación política, y la acción de grupo es una acción judicial para reparar perjuicios."
    },
    {
      tema: "constitucion",
      habilidad: "Deberes ciudadanos",
      dificultad: "Fácil",
      texto: "Un grupo de estudiantes elabora un cartel titulado «Deberes que tenemos como ciudadanos». El docente les pide revisar el artículo 95 de la Constitución y proponer ejemplos de la vida escolar y comunitaria.",
      pregunta: "¿Qué acción de la lista corresponde a un deber constitucional de la persona y del ciudadano?",
      opciones: ["Exigir que el Estado resuelva todos los problemas sin participar ni colaborar en la comunidad.", "Respetar a las autoridades legítimamente constituidas y cumplir con las obligaciones cívicas, como pagar los impuestos que establezca la ley.", "Elegir a los gobernantes solo cuando se recibe un beneficio personal.", "Desconocer las leyes que no comparto y actuar al margen de ellas."],
      correcta: 1,
      explicacion: "El artículo 95 de la Constitución establece deberes como respetar y apoyar a las autoridades democráticas, participar en la vida política y comunitaria, colaborar con la administración de justicia, proteger los recursos naturales y contribuir al financiamiento del Estado, lo que incluye pagar los impuestos. Las otras opciones expresan lo contrario de un deber ciudadano."
    },
    {
      tema: "constitucion",
      habilidad: "Mecanismos constitucionales",
      dificultad: "Medio",
      texto: "Una ciudadana necesita conocer el presupuesto destinado a las obras de acueducto de su barrio y decide presentar una solicitud formal ante la alcaldía. Quiere que la entidad le entregue la información y le responda de fondo.",
      pregunta: "¿Qué mecanismo le permite solicitar esa información y obtener una respuesta de fondo de la administración?",
      opciones: ["La acción de tutela, porque la información sobre obras siempre es un derecho fundamental autónomo.", "El referendo, porque los ciudadanos pueden votar para obligar a la alcaldía a responder.", "El derecho de petición, porque permite solicitar información y obtener una respuesta de fondo de las autoridades dentro de los términos legales.", "La moción de censura, porque el Concejo puede destituir al alcalde de inmediato."],
      correcta: 2,
      explicacion: "El derecho de petición, reconocido en el artículo 23 de la Constitución, permite presentar solicitudes respetuosas ante las autoridades y obtener una respuesta oportuna y de fondo. La tutela es un mecanismo subsidiario para proteger derechos fundamentales cuando son vulnerados o amenazados; el referendo es un mecanismo de participación política; y la moción de censura es un control político del Congreso sobre los ministros."
    },
    {
      tema: "constitucion",
      habilidad: "Derechos colectivos",
      dificultad: "Medio",
      texto: "Una empresa vierte residuos a un río que abastece a varios barrios, contamina el agua y afecta el derecho de la comunidad a gozar de un ambiente sano. Un grupo de habitantes quiere acudir a la justicia para que se protejan esos derechos colectivos y se ordene detener la contaminación.",
      pregunta: "¿Qué acción constitucional es más adecuada?",
      opciones: ["La acción de tutela, porque solo protege derechos colectivos.", "El habeas corpus, porque se trata de la libertad de circulación.", "El cabildo abierto, porque es una decisión judicial que ordena cerrar la empresa.", "La acción popular, porque protege derechos e intereses colectivos como el ambiente sano."],
      correcta: 3,
      explicacion: "La acción popular, reconocida en el artículo 88 de la Constitución, protege los derechos e intereses colectivos, como el ambiente sano, y puede interponerse ante la justicia para evitar un daño o exigir su reparación. La tutela protege derechos fundamentales individuales, el habeas corpus protege la libertad personal y el cabildo abierto es un mecanismo de participación ciudadana, no una acción judicial."
    },
    {
      tema: "constitucion",
      habilidad: "Control del Estado",
      dificultad: "Medio",
      texto: "En un municipio se denuncia que un funcionario encargado de una obra pública desvió dineros del presupuesto. Los ciudadanos quieren que una entidad estatal vigile el manejo de los recursos públicos y determine si hubo detrimento patrimonial.",
      pregunta: "¿Qué entidad tiene entre sus funciones la vigilancia fiscal de los recursos públicos?",
      opciones: ["La Contraloría General de la República o la contraloría territorial correspondiente.", "La Defensoría del Pueblo, porque representa a los ciudadanos ante la justicia.", "El Congreso de la República, porque es la única entidad que puede recuperar dineros públicos.", "La Registraduría Nacional del Estado Civil, porque lleva el censo de los funcionarios."],
      correcta: 0,
      explicacion: "La Contraloría General de la República y las contralorías territoriales ejercen la vigilancia y el control fiscal de los recursos públicos y pueden establecer si hubo detrimento patrimonial. La Defensoría del Pueblo promueve y protege los derechos humanos; el Congreso hace control político y aprueba leyes; y la Registraduría organiza las elecciones y el registro civil."
    },
    {
      tema: "constitucion",
      habilidad: "Autonomía territorial",
      dificultad: "Medio",
      texto: "Un alcalde afirma: «Como el municipio es una entidad territorial autónoma, puedo hacer cualquier cosa que quiera, incluso desconocer la Constitución y las leyes nacionales». Un concejal le responde que la autonomía territorial tiene límites.",
      pregunta: "¿Qué razón justifica la respuesta del concejal?",
      opciones: ["Los municipios no tienen ninguna autonomía y todas sus decisiones las toma el Gobierno nacional.", "Los municipios son autónomos, pero esa autonomía se ejerce dentro de la Constitución y la ley, y debe respetar el interés general y las competencias de otras entidades.", "La autonomía municipal significa que el alcalde puede ignorar los derechos fundamentales de los habitantes.", "La autonomía territorial solo existe para los departamentos y no para los municipios."],
      correcta: 1,
      explicacion: "La Constitución reconoce a los municipios como entidades territoriales autónomas para gestionar sus intereses, pero dentro de los límites de la Constitución y la ley. Esa autonomía no es arbitraria ni permite desconocer derechos fundamentales o invadir competencias de otras entidades. Por eso las otras opciones son incorrectas."
    },
    {
      tema: "constitucion",
      habilidad: "Control social",
      dificultad: "Medio",
      texto: "Un grupo de vecinos quiere hacer seguimiento a la construcción de un parque y al gasto de los recursos públicos destinados a esa obra. No desean ocupar cargos en la administración ni presentarse a elecciones; solo quieren observar, pedir información y presentar informes con recomendaciones.",
      pregunta: "¿Qué mecanismo de participación ciudadana se ajusta mejor a lo que quieren hacer?",
      opciones: ["La revocatoria del mandato del alcalde.", "El plebiscito.", "La veeduría ciudadana.", "La asamblea constituyente."],
      correcta: 2,
      explicacion: "La veeduría ciudadana es un mecanismo de control social que permite a los ciudadanos vigilar la gestión pública, pedir información y presentar informes y recomendaciones sin ocupar cargos públicos ni aspirar a elecciones. La revocatoria del mandato, el plebiscito y la asamblea constituyente tienen finalidades distintas."
    },
    {
      tema: "constitucion",
      habilidad: "Diversidad étnica",
      dificultad: "Medio",
      texto: "El Estado planea construir una obra de infraestructura en territorio de una comunidad indígena. La comunidad solicita ser consultada antes de que se tomen decisiones, pues la obra puede afectar su territorio, sus fuentes de agua y sus formas de vida.",
      pregunta: "¿Qué principio constitucional respalda la solicitud de la comunidad?",
      opciones: ["El derecho a la propiedad privada absoluta del Estado sobre todos los territorios.", "La prohibición de que las comunidades indígenas participen en asuntos públicos.", "El principio de que las mayorías pueden decidir sobre los derechos de las minorías sin límites.", "La protección de la diversidad étnica y cultural y el derecho de los pueblos indígenas a participar en las decisiones que los afectan."],
      correcta: 3,
      explicacion: "La Constitución de 1991 reconoce y protege la diversidad étnica y cultural de la Nación y garantiza a los pueblos indígenas el derecho a participar en las decisiones que puedan afectarlos, incluida la consulta previa cuando se proyectan medidas sobre sus territorios. Las otras opciones contradicen esos principios."
    },
    {
      tema: "constitucion",
      habilidad: "Ponderación de derechos",
      dificultad: "Difícil",
      texto: "En una red social, un vecino publica: «El dueño de la panadería del barrio es un ladrón; robó el dinero de la asociación de padres». No presenta pruebas y la acusación es falsa. El panadero quiere que se retire la publicación y que se responda por los daños causados. El vecino alega que tiene derecho a expresar su opinión.",
      pregunta: "¿Cómo debería analizarse este conflicto a la luz de la Constitución de 1991?",
      opciones: ["La libertad de expresión es un derecho fundamental, pero no protege afirmaciones falsas que dañen el buen nombre y la honra de otra persona; por eso deben ponderarse ambos derechos y puede haber responsabilidad posterior.", "La libertad de expresión ampara cualquier afirmación, incluso las acusaciones falsas contra una persona, sin responsabilidad alguna.", "El panadero no tiene ningún derecho constitucional porque el vecino usó una red social.", "El Estado debe prohibir de forma previa toda publicación en redes sociales para evitar conflictos."],
      correcta: 0,
      explicacion: "La libertad de expresión es un derecho fundamental, pero no es absoluta: debe armonizarse con otros derechos como el buen nombre y la honra. Las afirmaciones falsas que imputan delitos pueden generar responsabilidad posterior, sin que ello implique censura previa. Por eso las demás opciones son incorrectas: ni la libertad de expresión ampara cualquier afirmación, ni el afectado carece de derechos, ni cabe prohibir previamente toda publicación."
    },
    {
      tema: "constitucion",
      habilidad: "Estados de excepción",
      dificultad: "Difícil",
      texto: "Una inundación de gran magnitud afecta a varios municipios. El presidente declara el estado de emergencia económica, social y ecológica y expide decretos para atender la calamidad. Un grupo de ciudadanos teme que, con esa medida, el Gobierno suspenda los derechos fundamentales, cierre el Congreso y destituya a los jueces.",
      pregunta: "¿Qué afirmación sobre esta situación es correcta según la Constitución de 1991?",
      opciones: ["El estado de emergencia permite al presidente suspender todos los derechos humanos y gobernar sin control judicial mientras dure la calamidad.", "El Gobierno puede adoptar medidas para atender la emergencia mediante decretos, pero no puede suspender los derechos humanos ni paralizar el funcionamiento de las ramas del poder público, y la Corte Constitucional controla los decretos.", "El presidente puede declarar el estado de emergencia de manera indefinida y sin motivar la decisión.", "El estado de emergencia solo puede declararlo el Congreso y no permite ninguna medida económica."],
      correcta: 1,
      explicacion: "El artículo 215 de la Constitución permite al Gobierno adoptar medidas para atender una calamidad pública mediante decretos legislativos motivados, sometidos a control automático de la Corte Constitucional. El artículo 214 prohíbe suspender los derechos humanos y libertades fundamentales e interrumpir el normal funcionamiento de las ramas del poder público. El estado de emergencia no es indefinido ni lo declara el Congreso, sino el presidente con la firma de todos los ministros."
    },
    {
      tema: "constitucion",
      habilidad: "Reforma constitucional",
      dificultad: "Difícil",
      texto: "En una reunión de concejo municipal, un concejal propone: «Como la Constitución es la norma de normas, aprobemos un acuerdo municipal para cambiar el artículo que organiza el Congreso y permitir que los alcaldes sean reelegidos indefinidamente». Otro concejal le recuerda que el municipio no tiene esa competencia.",
      pregunta: "¿Por qué es válido el argumento del segundo concejal?",
      opciones: ["Porque los concejos municipales pueden modificar cualquier artículo de la Constitución con la mayoría de sus miembros.", "Porque la Constitución no tiene jerarquía sobre las normas municipales.", "Porque la Constitución solo puede ser reformada por el Congreso mediante acto legislativo, por una Asamblea Constituyente o por el pueblo mediante referendo, según los procedimientos del título XIII, y no por un acuerdo municipal.", "Porque solo el presidente de la República puede reformar la Constitución mediante decreto."],
      correcta: 2,
      explicacion: "El artículo 374 de la Constitución establece que esta puede ser reformada por el Congreso mediante acto legislativo, por una Asamblea Constituyente o por el pueblo mediante referendo, siguiendo los procedimientos del título XIII. Los concejos municipales no tienen competencia para reformar la Constitución y sus acuerdos deben respetar la jerarquía normativa."
    },
    {
      tema: "constitucion",
      habilidad: "Pluralidad y derechos",
      dificultad: "Difícil",
      texto: "En una junta de vecinos, la mayoría vota a favor de prohibir que un grupo de familias migrantes utilice el salón comunal para sus reuniones y para celebrar sus tradiciones. Algunos vecinos argumentan que «la mayoría decide» y que quienes no están de acuerdo deben aceptarlo.",
      pregunta: "¿Qué afirmación es más coherente con la Constitución de 1991 y con las competencias ciudadanas?",
      opciones: ["La decisión de la mayoría es válida sin discusión, porque en una democracia la mayoría puede limitar los derechos de cualquier grupo.", "La decisión es válida porque las tradiciones de las familias migrantes no están protegidas por la Constitución.", "El salón comunal es propiedad privada de la mayoría, por lo que puede excluir a cualquier grupo sin límite constitucional.", "La decisión de la mayoría no puede usarse para discriminar ni para vulnerar la dignidad y los derechos fundamentales de las minorías; por eso debe revisarse y garantizarse la igualdad y la participación de todos."],
      correcta: 3,
      explicacion: "En un Estado Social de Derecho, la regla de la mayoría no puede vulnerar la dignidad humana ni los derechos fundamentales de las minorías. Excluir a familias migrantes de un espacio comunitario por sus tradiciones constituye discriminación y contradice la igualdad y la pluralidad. Por eso la decisión debe revisarse y garantizar la participación de todos, sin que la mayoría pueda imponer límites arbitrarios a los derechos ajenos."
    }
  ],

  "colombia/saber11/biologia": [
    {
      tema: "celula",
      habilidad: "Explicación de fenómenos · Estructura celular",
      dificultad: "Fácil",
      texto: "En el laboratorio, un estudiante observa al microscopio dos muestras: células de la epidermis de una cebolla y células de una hoja de elodea. Ambos tipos de células tienen pared celular, membrana, citoplasma y núcleo. Las células de la hoja de elodea se ven verdes y, al iluminarlas, producen burbujas de oxígeno; las de la cebolla no producen burbujas.",
      pregunta: "¿Cuál es la mejor explicación de por qué las células de la cebolla no producen oxígeno aunque reciban luz?",
      opciones: [
        "Carecen de cloroplastos, que son los orgánulos donde ocurre la fotosíntesis.",
        "No tienen membrana celular que permita el intercambio de gases.",
        "Su núcleo impide que la luz llegue al citoplasma.",
        "No realizan respiración celular y por eso no producen gases."
      ],
      correcta: 0,
      explicacion: "La producción de oxígeno al iluminar la hoja de elodea es señal de fotosíntesis, proceso que ocurre en los cloroplastos. Las células de la epidermis de la cebolla no tienen cloroplastos, aunque sí tienen membrana, citoplasma, núcleo y mitocondrias; por eso no pueden hacer fotosíntesis. La respiración celular ocurre en ambos tipos de células, pero consume oxígeno y no lo produce."
    },
    {
      tema: "celula",
      habilidad: "Indagación · Análisis de datos",
      dificultad: "Medio",
      texto: "Para estudiar el paso del agua a través de la membrana, un grupo de estudiantes pesó tiras de papa de igual tamaño, las dejó 30 minutos en soluciones de sal de distintas concentraciones y volvió a pesarlas. La tabla muestra el cambio porcentual de la masa de cada tira.",
      tabla: {
        encabezados: ["Concentración de sal (%)", "Cambio de masa (%)"],
        filas: [
          ["0", "+9"],
          ["5", "0"],
          ["10", "-8"],
          ["15", "-15"]
        ]
      },
      pregunta: "¿Qué explicación es más coherente con los datos de la tabla?",
      opciones: [
        "En la solución sin sal, la papa absorbe sal del agua y por eso aumenta su masa.",
        "En las soluciones más concentradas, el agua sale de las células de la papa porque el medio tiene mayor concentración de solutos.",
        "La papa pierde masa en todas las soluciones porque la sal destruye la pared celular.",
        "El agua se mueve de la solución más concentrada hacia la menos concentrada en todos los casos."
      ],
      correcta: 1,
      explicacion: "La membrana de las células de la papa es permeable al agua pero no a la sal. El agua se mueve por ósmosis desde donde hay menor concentración de solutos hacia donde hay mayor concentración. En la solución sin sal, el agua entra en las células y la masa aumenta (+9 %). En la de 5 % no hay cambio neto apreciable (0 %). En las de 10 % y 15 %, el medio es más concentrado que el interior celular, el agua sale y la masa disminuye (-8 % y -15 %)."
    },
    {
      tema: "celula",
      habilidad: "Explicación de fenómenos · Respiración celular",
      dificultad: "Medio",
      texto: "Un grupo de investigación aplica a células musculares en cultivo una sustancia que bloquea selectivamente la entrada de oxígeno a las mitocondrias, sin afectar otras partes de la célula.",
      pregunta: "¿Cuál sería el efecto más directo de esta sustancia sobre las células musculares?",
      opciones: [
        "Aumentaría la producción de ATP en las mitocondrias.",
        "Se detendría por completo la entrada de glucosa a la célula.",
        "Disminuiría la producción de ATP por la respiración aerobia y aumentaría la fermentación, con acumulación de lactato.",
        "Se activaría la fotosíntesis para compensar la falta de oxígeno."
      ],
      correcta: 2,
      explicacion: "Las mitocondrias usan el oxígeno como aceptor final de electrones en la respiración aerobia, que produce la mayor parte del ATP de la célula muscular. Si el oxígeno no llega a las mitocondrias, esta vía se frena y la célula obtiene menos ATP; para seguir consiguiendo energía recurre más a la glucólisis anaerobia (fermentación láctica), que produce poco ATP y acumula lactato. Las células musculares no hacen fotosíntesis y la glucosa puede seguir entrando por transportadores de la membrana."
    },
    {
      tema: "celula",
      habilidad: "Indagación · Análisis de datos",
      dificultad: "Difícil",
      texto: "En un experimento se cultivan células animales. A la mitad del cultivo se le añade una sustancia X y, después de 24 horas, se cuentan las células que están en cada fase del ciclo celular. La tabla compara los porcentajes obtenidos.",
      tabla: {
        encabezados: ["Fase del ciclo", "Cultivo control (%)", "Cultivo con sustancia X (%)"],
        filas: [
          ["G1", "70", "40"],
          ["S", "15", "5"],
          ["G2", "5", "50"],
          ["Mitosis (M)", "10", "5"]
        ]
      },
      pregunta: "Según los datos, ¿en qué fase parece detener la sustancia X el ciclo celular?",
      opciones: [
        "En G2, porque las células se acumulan en esa fase y disminuyen las que entran a mitosis.",
        "En G1, porque es la fase con mayor porcentaje en ambos cultivos.",
        "En S, porque la duplicación del ADN se reduce de 15 % a 5 %.",
        "En mitosis, porque las células que se dividen pasan de 10 % a 5 %."
      ],
      correcta: 0,
      explicacion: "Si una sustancia bloquea el paso de las células de una fase a la siguiente, las células que ya habían superado las fases anteriores se quedan acumuladas justo antes del bloqueo. Con la sustancia X, la proporción de células en G2 sube de 5 % a 50 %, mientras que las de mitosis bajan de 10 % a 5 %. Eso indica que muchas células completan S y G2 pero no logran iniciar la mitosis: el bloqueo está en la transición de G2 a mitosis, es decir, en G2."
    },
    {
      tema: "celula",
      habilidad: "Uso comprensivo del conocimiento científico · Célula y salud",
      dificultad: "Medio",
      texto: "La penicilina es un antibiótico que impide que las bacterias formen su pared celular. Cuando las bacterias en división quedan sin pared, se rompen por la presión osmótica. En cambio, las células humanas no sufren ese efecto.",
      pregunta: "¿Cuál es la mejor explicación de que la penicilina afecte a las bacterias y no a las células humanas?",
      opciones: [
        "Las células humanas tienen una pared celular más gruesa que las bacterias.",
        "Las bacterias no tienen membrana celular y por eso el antibiótico las destruye.",
        "Las células humanas dejan de dividirse cuando hay antibióticos y así se protegen.",
        "Las células humanas no poseen pared celular, que es la estructura que la penicilina impide formar en las bacterias."
      ],
      correcta: 3,
      explicacion: "La penicilina bloquea la síntesis del peptidoglicano, el componente principal de la pared celular bacteriana. Las células humanas no tienen pared celular (solo membrana, citoplasma y orgánulos), por lo que no poseen esa estructura ni la maquinaria para construirla; así, el antibiótico actúa de forma selectiva sobre las bacterias. Las bacterias sí tienen membrana celular, y las células humanas no dejan de dividirse por el simple contacto con el antibiótico."
    },
    {
      tema: "genetica",
      habilidad: "Explicación de fenómenos · Herencia mendeliana",
      dificultad: "Fácil",
      texto: "En una planta ornamental, el alelo que produce flores moradas (M) es dominante sobre el alelo que produce flores blancas (m). Un cultivador cruza una planta heterocigota (Mm) con una planta de flores blancas (mm) y obtiene 200 descendientes.",
      pregunta: "¿Cuántos descendientes se espera que tengan flores blancas?",
      opciones: [
        "0 plantas",
        "50 plantas",
        "100 plantas",
        "150 plantas"
      ],
      correcta: 2,
      explicacion: "La planta Mm forma gametos M y m en igual proporción, y la planta mm solo forma gametos m. Al combinar los gametos, la mitad de la descendencia es Mm (flores moradas, porque M es dominante) y la otra mitad es mm (flores blancas). La mitad de 200 es 100. Se espera aproximadamente la mitad (100) con flores blancas y la otra mitad con flores moradas."
    },
    {
      tema: "genetica",
      habilidad: "Explicación de fenómenos · Dominancia incompleta",
      dificultad: "Medio",
      texto: "En cierta especie de flor, el color se hereda por dominancia incompleta: las plantas RR tienen flores rojas, las BB tienen flores blancas y las heterocigotas RB tienen flores rosadas. Se cruzan dos plantas de flores rosadas.",
      pregunta: "¿Qué proporción fenotípica se espera en la descendencia?",
      opciones: [
        "50 % flores rojas y 50 % flores blancas.",
        "25 % flores rojas, 50 % flores rosadas y 25 % flores blancas.",
        "75 % flores rojas y 25 % flores blancas.",
        "100 % flores rosadas."
      ],
      correcta: 1,
      explicacion: "Cada planta rosada (RB) produce gametos R y B en igual proporción. Al combinar los gametos, las combinaciones son RR (25 %), RB (50 %) y BB (25 %). Como RR es roja, RB es rosada y BB es blanca, la proporción fenotípica esperada es 25 % rojas, 50 % rosadas y 25 % blancas."
    },
    {
      tema: "genetica",
      habilidad: "Uso comprensivo del conocimiento científico · Herencia ligada al sexo",
      dificultad: "Medio",
      texto: "El daltonismo es un rasgo recesivo ligado al cromosoma X. Una mujer portadora tiene un cromosoma X con el alelo normal (D) y otro con el alelo para daltonismo (d); su pareja tiene visión normal.",
      pregunta: "Si la pareja tiene un hijo varón, ¿qué probabilidad hay de que sea daltónico?",
      opciones: [
        "0 %",
        "25 %",
        "50 %",
        "100 %"
      ],
      correcta: 2,
      explicacion: "La madre portadora transmite a cada hijo uno de sus dos cromosomas X: el que lleva el alelo normal (D) o el que lleva el alelo del daltonismo (d), con igual probabilidad (50 % cada uno). Los varones reciben del padre el cromosoma Y, así que su visión depende solo del cromosoma X materno. Por eso, si el hijo es varón, hay 50 % de probabilidad de que herede el cromosoma X con d y sea daltónico. Las hijas no serían daltónicas en este cruce, porque el padre aporta un cromosoma X con el alelo normal."
    },
    {
      tema: "genetica",
      habilidad: "Explicación de fenómenos · Mutaciones",
      dificultad: "Difícil",
      texto: "En el gen que codifica una enzima digestiva se produce la inserción de un solo nucleótido dentro de la región codificante. Como resultado, la enzima es más corta y no funciona. El resto del ADN del paciente no presenta otras alteraciones.",
      pregunta: "¿Cuál es la explicación más probable de este resultado?",
      opciones: [
        "La inserción cambió un solo aminoácido, pero la proteína conservó su función.",
        "La inserción añade un nucleótido de más y la enzima resultante tiene exactamente un aminoácido adicional.",
        "La inserción impide que el ADN se transcriba a ARN mensajero en su totalidad.",
        "La inserción desplaza la pauta de lectura y puede generar un codón de parada prematuro, lo que acorta la proteína."
      ],
      correcta: 3,
      explicacion: "El ADN se lee en tripletes de nucleótidos (codones). Si se inserta un nucleótido dentro de la región codificante, todos los codones que vienen después se leen desplazados en una unidad (cambio en la pauta de lectura). Como consecuencia, la secuencia de aminoácidos cambia y es frecuente que aparezca antes un codón de parada, de modo que la proteína queda más corta y pierde su función. Una inserción no añade un solo aminoácido ni necesariamente impide la transcripción."
    },
    {
      tema: "genetica",
      habilidad: "Indagación · Análisis de datos",
      dificultad: "Difícil",
      texto: "Un genetista cruza dos líneas puras de guisantes: una de semillas amarillas y lisas con una de semillas verdes y rugosas. Toda la primera generación (F1) tiene semillas amarillas y lisas. Luego deja que las plantas de la F1 se autofecunden y cuenta las semillas de la F2.",
      tabla: {
        encabezados: ["Fenotipo", "Semillas observadas en F2"],
        filas: [
          ["Amarillas y lisas", "315"],
          ["Amarillas y rugosas", "101"],
          ["Verdes y lisas", "108"],
          ["Verdes y rugosas", "32"]
        ]
      },
      pregunta: "¿Qué conclusión apoyan mejor los datos de la F2?",
      opciones: [
        "El color y la forma de la semilla se heredan como un solo rasgo controlado por un gen con cuatro alelos.",
        "Los dos rasgos se heredan de forma independiente y cada uno sigue una proporción 3:1, lo que produce una proporción cercana a 9:3:3:1.",
        "Los alelos para el color y la forma están completamente ligados y siempre se heredan juntos.",
        "La forma rugosa es dominante sobre la lisa, porque las semillas rugosas aparecen en menor cantidad."
      ],
      correcta: 1,
      explicacion: "La F1 uniforme (amarilla y lisa) muestra que el amarillo y lo liso son dominantes. En la F2, la proporción 315 : 101 : 108 : 32 es aproximadamente 9 : 3 : 3 : 1 (315/32 ≈ 9,8; 101/32 ≈ 3,2; 108/32 ≈ 3,4; 32/32 = 1). Esa proporción es la esperada cuando dos genes independientes se distribuyen al azar en los gametos y cada gen presenta dominancia completa. Si los genes estuvieran completamente ligados, casi solo aparecerían los dos fenotipos de los progenitores; además, lo rugoso no puede ser dominante porque toda la F1 es lisa."
    },
    {
      tema: "evolucion",
      habilidad: "Explicación de fenómenos · Selección natural",
      dificultad: "Medio",
      texto: "En una población de insectos que ataca un cultivo se aplica un insecticida. En la primera aplicación muere el 95 % de los insectos, pero sobreviven unos pocos. Después de varias generaciones de aplicar el mismo insecticida, la mayoría de los insectos sobrevive al tratamiento.",
      pregunta: "¿Cuál es la mejor explicación de lo ocurrido?",
      opciones: [
        "El insecticida provocó mutaciones dirigidas en cada insecto para que se hicieran resistentes.",
        "Los insectos aprendieron a evitar el insecticida y transmitieron ese aprendizaje a sus descendientes.",
        "Antes del tratamiento ya existían algunos individuos con resistencia; al sobrevivir y reproducirse, transmitieron sus alelos y la resistencia se hizo más frecuente.",
        "El insecticida perdió potencia con el tiempo y por eso dejó de matar a los insectos."
      ],
      correcta: 2,
      explicacion: "La selección natural actúa sobre la variación que ya existe en la población. En este caso, algunos insectos tenían por azar variantes que les daban cierta resistencia al insecticida; esos individuos sobrevivieron, se reprodujeron y transmitieron sus alelos a la siguiente generación. Repetir el tratamiento hace que la frecuencia de esos alelos aumente hasta que la población resulta mayoritariamente resistente. Las mutaciones no surgen dirigidas por el insecticida y los insectos no transmiten conocimientos aprendidos."
    },
    {
      tema: "evolucion",
      habilidad: "Uso comprensivo del conocimiento científico · Evidencias de la evolución",
      dificultad: "Fácil",
      texto: "Al comparar el esqueleto del brazo humano, la aleta del delfín y el ala de un murciélago se encuentra que todos tienen el mismo conjunto básico de huesos (húmero, radio, cúbito, carpo, metacarpo y falanges), aunque sus tamaños y proporciones varían y cumplen funciones diferentes: manipular, nadar y volar.",
      pregunta: "¿Qué evidencia de la evolución aporta esta comparación?",
      opciones: [
        "Estructuras homólogas: un ancestro común con extremidades anteriores ya tenía ese plan básico de huesos, que se modificó en cada linaje.",
        "Estructuras análogas: los tres órganos aparecieron de forma independiente por evolución convergente.",
        "Que las especies adquieren los huesos que necesitan según el uso que les dan.",
        "Que el brazo humano es más evolucionado que la aleta y el ala, porque realiza más funciones."
      ],
      correcta: 0,
      explicacion: "Los órganos que comparten un mismo plan estructural y un origen embrionario común, aunque tengan funciones distintas, se llaman estructuras homólogas. La semejanza de los huesos del brazo humano, la aleta del delfín y el ala del murciélago indica que proceden de un ancestro común en el que ya existía ese plan de extremidad anterior, que se fue modificando en cada linaje. No son estructuras análogas (como las alas de un insecto y de un ave), porque en las análogas la estructura interna es distinta aunque la función sea parecida."
    },
    {
      tema: "evolucion",
      habilidad: "Indagación · Análisis de datos",
      dificultad: "Medio",
      texto: "Con un estudio de ADN se calculó el porcentaje de diferencias entre un mismo fragmento de cuatro especies de roedores. La tabla muestra los resultados.",
      tabla: {
        encabezados: ["", "Especie 1", "Especie 2", "Especie 3", "Especie 4"],
        filas: [
          ["Especie 1", "—", "1", "7", "8"],
          ["Especie 2", "1", "—", "7", "8"],
          ["Especie 3", "7", "7", "—", "1"],
          ["Especie 4", "8", "8", "1", "—"]
        ]
      },
      pregunta: "¿Qué relación filogenética apoya mejor la tabla?",
      opciones: [
        "La especie 1 está más emparentada con la 3 que con la 2.",
        "Las especies 1 y 2 forman un grupo cercano, y las especies 3 y 4 forman otro grupo cercano.",
        "Las especies 2 y 3 están más emparentadas que las especies 3 y 4.",
        "Las cuatro especies se separaron al mismo tiempo, porque todas difieren entre sí."
      ],
      correcta: 1,
      explicacion: "Cuanto menor es el porcentaje de diferencias en el ADN, más reciente es el ancestro común que comparten dos especies. La tabla muestra 1 % de diferencias entre la 1 y la 2, y también 1 % entre la 3 y la 4; en cambio, entre una especie de un par y otra del otro par hay 7 % u 8 % de diferencias. Por eso lo más razonable es agrupar (1, 2) por un lado y (3, 4) por otro, cada pareja con su ancestro común más reciente."
    },
    {
      tema: "evolucion",
      habilidad: "Uso comprensivo del conocimiento científico · Selección artificial",
      dificultad: "Fácil",
      texto: "Los perros domésticos descienden de lobos antiguos. A lo largo de miles de años, las personas eligieron para reproducirse a los individuos con rasgos que les resultaban útiles o agradables (tamaño, pelaje, temperamento) y así obtuvieron muchas razas diferentes.",
      pregunta: "¿Qué proceso ilustra este ejemplo y cómo se diferencia de la selección natural?",
      opciones: [
        "Selección natural: el ambiente eligió a los lobos más aptos para sobrevivir en la naturaleza.",
        "Mutación dirigida: las personas provocaron cambios específicos en el ADN de los lobos para crear cada raza.",
        "Selección artificial: el ser humano decide qué individuos se reproducen; en la selección natural, el ambiente favorece a los individuos con rasgos que les permiten sobrevivir y reproducirse mejor.",
        "Deriva genética: los cambios ocurrieron al azar, sin que interviniera la elección de rasgos por parte de las personas."
      ],
      correcta: 2,
      explicacion: "En la selección artificial, un agente externo (en este caso, las personas) elige qué individuos se aparean según los rasgos que quiere conservar, y así cambia la frecuencia de esos rasgos en la población a lo largo de las generaciones. La selección natural también cambia las frecuencias de rasgos heredables, pero el agente que «filtra» es el ambiente: sobreviven y se reproducen más los individuos cuyos rasgos les resultan ventajosos en su entorno. No se trata de mutaciones dirigidas ni de simple azar."
    },
    {
      tema: "evolucion",
      habilidad: "Indagación · Análisis de datos",
      dificultad: "Difícil",
      texto: "En una isla se estudió una población de aves que se alimenta de semillas. La tabla resume los datos registrados antes y después de una sequía prolongada.",
      tabla: {
        encabezados: ["Momento", "Lluvia anual (mm)", "Semillas duras disponibles (%)", "Longitud promedio del pico (mm)", "Número de aves"],
        filas: [
          ["Antes de la sequía", "450", "20", "8,0", "120"],
          ["Después de la sequía", "120", "85", "9,2", "40"]
        ]
      },
      pregunta: "¿Cuál es la explicación más coherente con los datos?",
      opciones: [
        "Durante la sequía, cada ave alargó su pico para poder comer semillas duras y transmitió ese cambio a sus crías.",
        "La sequía redujo las semillas duras y por eso aumentó el número de aves con picos largos.",
        "Las aves con picos más cortos emigraron todas a la isla vecina y por eso bajó el número de aves.",
        "Las aves con picos más largos pudieron alimentarse mejor de las semillas duras que dominaron tras la sequía, sobrevivieron y dejaron más descendencia; por eso aumentó el promedio del pico."
      ],
      correcta: 3,
      explicacion: "Antes de la sequía había variación en el tamaño del pico dentro de la población. Con la sequía, las plantas que producían semillas suaves disminuyeron y el 85 % de las semillas disponibles fueron duras; las aves con picos más largos y robustos pudieron abrirlas y alimentarse mejor, mientras que muchas de pico corto murieron sin reproducirse. Al sobrevivir y reproducirse las primeras, los alelos asociados a picos más largos se hicieron más frecuentes en la siguiente generación, y el promedio de la población subió de 8,0 a 9,2 mm. Los caracteres adquiridos durante la vida del ave no se transmiten a las crías."
    },
    {
      tema: "ecologia",
      habilidad: "Indagación · Análisis de datos",
      dificultad: "Medio",
      texto: "En una isla se introdujeron cabras para que sirvieran de alimento a los habitantes. Un equipo de biólogos registró durante 15 años la cobertura de vegetación, la erosión del suelo y el número de aves insectívoras. La tabla muestra los resultados.",
      tabla: {
        encabezados: ["Años después de la introducción", "Cobertura vegetal (%)", "Suelo erosionado (%)", "Aves insectívoras (individuos)"],
        filas: [
          ["0", "80", "5", "100"],
          ["5", "55", "15", "82"],
          ["10", "30", "35", "55"],
          ["15", "18", "55", "30"]
        ]
      },
      pregunta: "¿Qué conclusión apoyan mejor los datos?",
      opciones: [
        "Las cabras mejoraron el ecosistema, porque el aumento de la erosión favoreció a las aves insectívoras.",
        "La tala de árboles por los habitantes fue la única causa de la pérdida de vegetación.",
        "Las cabras disminuyeron las aves insectívoras solo porque se las comieron.",
        "El pastoreo de las cabras redujo la cobertura vegetal y aumentó la erosión, y la pérdida de vegetación se relaciona con la disminución de las aves insectívoras."
      ],
      correcta: 3,
      explicacion: "Los datos muestran que, a medida que pasan los años desde la introducción de las cabras, la cobertura vegetal cae del 80 % al 18 %, la erosión del suelo sube del 5 % al 55 % y las aves insectívoras bajan de 100 a 30 individuos. La explicación más coherente es que las cabras se alimentan de la vegetación, dejan el suelo expuesto y favorecen la erosión; al reducirse la vegetación también se reducen los insectos y los sitios donde anidan y se alimentan las aves insectívoras. Los datos no muestran que las aves hayan sido comidas ni que la causa haya sido la tala."
    },
    {
      tema: "ecologia",
      habilidad: "Explicación de fenómenos · Flujo de energía",
      dificultad: "Fácil",
      texto: "En un ecosistema terrestre, las plantas captan la energía del Sol y la transforman en materia orgánica. Los herbívoros comen plantas, los carnívoros comen herbívoros y los descomponedores aprovechan restos y desechos de todos los niveles.",
      pregunta: "¿Por qué en general las cadenas alimenticias tienen solo cuatro o cinco niveles tróficos?",
      opciones: [
        "Porque los carnívoros son más grandes que los herbívoros y necesitan menos alimento.",
        "Porque solo una fracción pequeña (alrededor del 10 %) de la energía pasa de un nivel al siguiente, y la energía disponible se agota tras pocos niveles.",
        "Porque las plantas no pueden ser comidas por más de una especie de animal.",
        "Porque los descomponedores compiten con los carnívoros por la misma energía del Sol."
      ],
      correcta: 1,
      explicacion: "En cada paso de una cadena alimenticia, los organismos usan gran parte de la energía que asimilan para respirar, moverse, mantener su temperatura o crecer, y otra parte se pierde como calor y en los desechos. En promedio, solo cerca del 10 % de la energía de un nivel queda disponible para el siguiente. Por eso, después de pocas transferencias (tres o cuatro, que corresponden a cuatro o cinco niveles tróficos) queda tan poca energía que no alcanza para sostener un nivel adicional con una población viable. Los descomponedores reciclan materia y obtienen energía de restos de todos los niveles, pero no reciben energía directa del Sol."
    },
    {
      tema: "ecologia",
      habilidad: "Explicación de fenómenos · Ciclos de la materia",
      dificultad: "Medio",
      texto: "En un lago cercano a cultivos agrícolas, las lluvias arrastraron fertilizantes ricos en nitrógeno y fósforo. Meses después se observó una gran floración de algas en la superficie, seguida de un descenso del oxígeno disuelto en el fondo y de la muerte de muchos peces.",
      pregunta: "¿Cuál es la secuencia de causas más probable de la muerte de los peces?",
      opciones: [
        "Los fertilizantes enriquecen el agua → crecen en exceso las algas → al morir, las algas son descompuestas por bacterias que consumen oxígeno → baja el oxígeno y los peces mueren.",
        "Los fertilizantes enriquecen el agua → las algas consumen oxígeno para crecer → baja el oxígeno y los peces mueren.",
        "Los fertilizantes enriquecen el agua → los peces comen demasiadas algas → aumentan de peso → mueren por sobrealimentación.",
        "Los fertilizantes enriquecen el agua → las algas bloquean la luz → los peces no pueden ver → mueren por falta de luz."
      ],
      correcta: 0,
      explicacion: "El exceso de nitrógeno y fósforo favorece el crecimiento desmedido de algas (eutrofización). Cuando esas algas mueren, las bacterias descomponedoras las consumen y usan el oxígeno disuelto del agua. Eso reduce el oxígeno disponible para los peces y otros animales, que mueren por hipoxia. Aunque las algas producen oxígeno durante el día, el balance se vuelve negativo cuando la materia orgánica acumulada se descompone."
    },
    {
      tema: "ecologia",
      habilidad: "Indagación · Análisis de datos",
      dificultad: "Medio",
      texto: "En el laboratorio se cultivaron dos especies de algas unicelulares (A y B) por separado y juntas, con la misma cantidad de luz y nutrientes. Después de 7 días se midió la densidad de cada población. La tabla muestra los resultados.",
      tabla: {
        encabezados: ["Condición", "Densidad de A (células/mL)", "Densidad de B (células/mL)"],
        filas: [
          ["A sola", "80", "—"],
          ["B sola", "—", "75"],
          ["A y B juntas", "25", "70"]
        ]
      },
      pregunta: "¿Qué relación ecológica explica mejor los resultados del cultivo conjunto?",
      opciones: [
        "Mutualismo, porque ambas especies aumentan su densidad cuando están juntas.",
        "Comensalismo, porque B obtiene beneficio sin afectar a A.",
        "Depredación, porque B se alimenta de A.",
        "Competencia interespecífica por recursos: cuando comparten el mismo medio, A se ve muy afectada y B casi no cambia, lo que sugiere que B aprovecha mejor los recursos disponibles."
      ],
      correcta: 3,
      explicacion: "Cuando cada especie crece sola alcanza densidades altas (A: 80; B: 75 células/mL), pero en el cultivo conjunto A baja a 25 y B se mantiene cerca de 70. Las dos especies usan la misma luz y los mismos nutrientes, así que compiten por ellos; la marcada disminución de A indica que B la desplaza al aprovechar mejor el recurso. No es mutualismo porque A no se beneficia, ni comensalismo porque A resulta perjudicada, y tampoco depredación: B no aumenta por encima de su densidad cuando crece sola, como cabría esperar si usara a A como alimento."
    },
    {
      tema: "ecologia",
      habilidad: "Indagación · Análisis de datos",
      dificultad: "Fácil",
      texto: "En una isla sin depredadores se introdujo una pequeña población de conejos. Cada dos años se estimó el número de individuos. La tabla muestra los datos.",
      tabla: {
        encabezados: ["Año", "Conejos estimados"],
        filas: [
          ["0", "10"],
          ["2", "40"],
          ["4", "150"],
          ["6", "380"],
          ["8", "480"],
          ["10", "495"],
          ["12", "490"]
        ]
      },
      pregunta: "¿Qué explica mejor que el crecimiento de la población se desacelere entre los años 6 y 12?",
      opciones: [
        "Que la población alcanzó la capacidad de carga del ambiente: al acercarse a los recursos disponibles, la competencia por alimento y espacio reduce los nacimientos y aumenta las muertes.",
        "Que los conejos dejaron de reproducirse porque ya no tenían depredadores.",
        "Que la población crece de forma exponencial sin ningún límite en ese periodo.",
        "Que la isla se quedó sin conejos y la población comenzó a extinguirse entre los años 8 y 12."
      ],
      correcta: 0,
      explicacion: "Entre los años 0 y 6 la población crece rápido, pero luego el crecimiento se frena y se estabiliza alrededor de 490-495 individuos. Esa meseta indica que la población se acercó a la capacidad de carga del ambiente: al haber menos alimento y espacio disponible por individuo, la competencia hace que nazcan menos crías y mueran más, hasta que los nacimientos y las muertes se equilibran. No es crecimiento exponencial ilimitado ni una extinción: la población se mantiene estable cerca de 490 individuos."
    },
    {
      tema: "celula",
      habilidad: "Uso comprensivo del conocimiento científico · Organelos celulares",
      dificultad: "Fácil",
      texto: "En una biopsia de páncreas se observan células encargadas de secretar enzimas digestivas al exterior. Al microscopio electrónico, estas células muestran una gran cantidad de retículo endoplasmático rugoso y de aparato de Golgi, y muchas vesículas cerca de la membrana plasmática.",
      pregunta: "¿Qué relación explica mejor la abundancia de estas estructuras en ese tipo de células?",
      opciones: ["El retículo rugoso sintetiza proteínas que el aparato de Golgi modifica y empaca en vesículas para su secreción.", "Los cloroplastos del retículo producen glucosa que el aparato de Golgi exporta como enzima.", "Los lisosomas del aparato de Golgi fabrican enzimas digestivas y las vierten directamente a la sangre.", "El retículo liso almacena almidón y el aparato de Golgi lo convierte en proteínas para exportar."],
      correcta: 0,
      explicacion: "Las enzimas digestivas son proteínas. En las células que las secretan, los ribosomas del retículo endoplasmático rugoso las sintetizan, el aparato de Golgi las modifica, clasifica y empaca en vesículas secretoras, y estas se fusionan con la membrana para liberarlas. Las células animales no tienen cloroplastos; los lisosomas degradan materiales y no fabrican enzimas para exportarlas a la sangre; además, el retículo liso no almacena almidón ni convierte almidón en proteínas."
    },
    {
      tema: "celula",
      habilidad: "Explicación de fenómenos · Célula procariota y eucariota",
      dificultad: "Fácil",
      texto: "En una muestra de agua de una quebrada se encuentran dos microorganismos unicelulares: uno es una bacteria y el otro es una levadura. Ambos tienen membrana plasmática, citoplasma, ribosomas y ADN.",
      pregunta: "¿Cuál característica permite diferenciar mejor a la bacteria de la levadura?",
      opciones: ["La bacteria carece de membrana plasmática, mientras que la levadura sí la tiene.", "La bacteria fabrica sus proteínas en el núcleo, mientras que la levadura las fabrica en el citoplasma.", "La bacteria no tiene material genético, mientras que la levadura sí lo posee.", "La bacteria tiene el ADN en una región sin envoltura nuclear y carece de orgánulos membranosos internos; la levadura tiene núcleo y orgánulos como mitocondrias."],
      correcta: 3,
      explicacion: "La bacteria es procariota: su ADN se encuentra en una región llamada nucleoide, sin envoltura nuclear, y no posee orgánulos rodeados por membrana como mitocondrias o retículo endoplasmático. La levadura es un hongo unicelular eucariota, con núcleo definido y orgánulos membranosos. Las otras opciones son falsas porque ambos microorganismos tienen membrana plasmática y ADN, y en la bacteria las proteínas se sintetizan en ribosomas del citoplasma, no dentro de un núcleo."
    },
    {
      tema: "celula",
      habilidad: "Explicación de fenómenos · Diferenciación celular",
      dificultad: "Medio",
      texto: "En un cultivo, células madre embrionarias se separan en dos grupos. Tras agregar señales diferentes, un grupo origina neuronas y el otro, células musculares. Al comparar ambos tipos de células se encuentra que contienen exactamente el mismo genoma y el mismo ADN mitocondrial heredado.",
      pregunta: "¿Cuál es la mejor explicación de que tengan formas y funciones tan distintas?",
      opciones: ["Las neuronas eliminaron los genes musculares durante su formación y las células musculares eliminaron los genes neuronales.", "Ambos tipos celulares expresan conjuntos distintos de genes: las mismas instrucciones producen proteínas diferentes según las señales recibidas.", "Las señales externas provocaron mutaciones dirigidas que cambiaron el ADN de cada grupo.", "El ADN mitocondrial produjo todas las diferencias, porque cada tejido usa un código genético distinto."],
      correcta: 1,
      explicacion: "La diferenciación celular ocurre por expresión diferencial de genes: todas las células del cultivo conservan el mismo genoma, pero las señales recibidas activan unos genes y silencian otros, de modo que se fabrican proteínas distintas y la célula adquiere una forma y una función especializadas. No hay pérdida de genes ni mutaciones dirigidas por las señales, y el código genético es prácticamente universal, no distinto en cada tejido. El ADN mitocondrial es el mismo en ambos grupos y no explica por sí solo todas las diferencias."
    },
    {
      tema: "celula",
      habilidad: "Indagación · Interpretación de resultados experimentales",
      dificultad: "Medio",
      texto: "Un estudiante mezcla peróxido de hidrógeno con un extracto de hígado fresco. La mezcla produce burbujas de oxígeno. Luego repite la mezcla usando extracto de hígado que había sido hervido durante 10 minutos y no observa casi producción de burbujas. Al añadir peróxido nuevo al extracto hervido, el resultado sigue siendo el mismo.",
      pregunta: "¿Qué explicación es más coherente con estos resultados?",
      opciones: ["El calor eliminó el sustrato de la reacción, por eso ya no hubo burbujas.", "El calor desnaturalizó la catalasa del hígado, que perdió su forma activa y ya no pudo descomponer el peróxido de hidrógeno.", "El calor aumentó la energía de activación de la reacción y por eso esta se detuvo.", "El extracto hervido consumió todo el oxígeno del aire y por eso dejó de formar burbujas."],
      correcta: 1,
      explicacion: "El hígado contiene catalasa, una enzima que descompone el peróxido de hidrógeno en agua y oxígeno. Al hervir el extracto, la enzima se desnaturaliza: pierde su estructura tridimensional y su sitio activo deja de funcionar, de manera que añadir más sustrato no recupera la reacción. El calor no elimina el sustrato, que además se vuelve a añadir; tampoco aumenta la energía de activación ni el oxígeno del aire es el que se libera en las burbujas."
    },
    {
      tema: "celula",
      habilidad: "Uso comprensivo del conocimiento científico · Mitosis y cromosomas",
      dificultad: "Medio",
      texto: "En células de la raíz de una planta se sabe que el número diploide es 2n = 16. Una célula de esa raíz entra en mitosis después de haber duplicado su ADN.",
      pregunta: "Durante la anafase de esa mitosis, ¿cuántas cromátidas hermanas se separan en total y cuántos cromosomas recibe cada célula hija al terminar la división?",
      opciones: ["Se separan 16 cromátidas y cada célula hija recibe 8 cromosomas.", "Se separan 8 cromátidas y cada célula hija recibe 16 cromosomas.", "Se separan 32 cromátidas y cada célula hija recibe 16 cromosomas.", "Se separan 32 cromátidas y cada célula hija recibe 32 cromosomas."],
      correcta: 2,
      explicacion: "Antes de entrar en mitosis, la célula duplicó su ADN: sus 16 cromosomas tienen ahora dos cromátidas hermanas cada uno, para un total de 32 cromátidas. En la anafase, las cromátidas hermanas se separan hacia polos opuestos y cada una pasa a considerarse un cromosoma independiente. Por eso se separan 32 cromátidas y cada polo, y por tanto cada célula hija, recibe 16 cromosomas, conservando el número diploide 2n = 16."
    },
    {
      tema: "celula",
      habilidad: "Indagación · Cálculo de aumentos microscópicos",
      dificultad: "Medio",
      texto: "Un estudiante observa una célula con un microscopio óptico usando un ocular de 10x y un objetivo de 40x. En la imagen proyectada, la célula mide 20 mm de longitud.",
      pregunta: "¿Cuál es el tamaño real aproximado de la célula?",
      opciones: ["2 µm", "50 µm", "200 µm", "800 µm"],
      correcta: 1,
      explicacion: "El aumento total es el producto del aumento del ocular por el del objetivo: 10 × 40 = 400 aumentos. El tamaño real es el tamaño de la imagen dividido entre el aumento total: 20 mm ÷ 400 = 0,05 mm. Como 1 mm equivale a 1000 µm, 0,05 mm = 50 µm. Las otras opciones corresponden a divisiones o multiplicaciones incorrectas del tamaño de la imagen entre los aumentos."
    },
    {
      tema: "celula",
      habilidad: "Uso comprensivo del conocimiento científico · Teoría endosimbiótica",
      dificultad: "Difícil",
      texto: "Las mitocondrias y los cloroplastos tienen doble membrana, ADN circular propio, ribosomas semejantes a los de las bacterias y se dividen por fisión binaria dentro de la célula. Además, algunos antibióticos que afectan la síntesis de proteínas bacterianas también alteran la síntesis de proteínas en estos orgánulos.",
      pregunta: "¿Qué explicación evolutiva es más coherente con todas estas observaciones?",
      opciones: ["Las mitocondrias y los cloroplastos se originaron a partir de bacterias ancestrales que fueron incorporadas al interior de una célula hospedadora y establecieron una relación de beneficio mutuo.", "Las mitocondrias y los cloroplastos surgieron por invaginaciones de la membrana nuclear de la célula hospedadora.", "Las mitocondrias y los cloroplastos son virus grandes que se instalaron en el citoplasma y perdieron su cubierta.", "Los cloroplastos se originaron a partir de mitocondrias que adquirieron clorofila al recibir luz solar."],
      correcta: 0,
      explicacion: "El conjunto de rasgos —doble membrana, ADN circular, ribosomas de tipo bacteriano, división por fisión binaria y sensibilidad a antibióticos bacterianos— respalda la teoría endosimbiótica: mitocondrias y cloroplastos descienden de bacterias de vida libre que fueron incorporadas por células hospedadoras ancestrales. Invaginaciones de la membrana nuclear no explican el ADN circular ni los ribosomas bacterianos; los virus no tienen ribosomas ni realizan fisión binaria, y los cloroplastos y las mitocondrias proceden de linajes bacterianos distintos, no unos de otros."
    },
    {
      tema: "celula",
      habilidad: "Indagación · Cinética enzimática",
      dificultad: "Difícil",
      texto: "En un experimento se mide la velocidad de una enzima con concentraciones crecientes de sustrato. Sin sustancia Z, la velocidad máxima es Vmax. Al agregar una cantidad fija de Z, la velocidad máxima sigue siendo Vmax, pero se necesita una concentración de sustrato cuatro veces mayor para alcanzar la mitad de Vmax.",
      pregunta: "¿Qué interpretación de los datos es más adecuada?",
      opciones: ["Z destruye de forma irreversible una fracción de las moléculas de enzima, por eso disminuye la velocidad máxima.", "Z se une a un sitio diferente del sitio activo y cambia la forma de la enzima de manera permanente.", "Z impide que el sustrato entre a la célula, por eso se necesita más sustrato para alcanzar la misma velocidad.", "Z actúa como inhibidor competitivo: compite con el sustrato por el sitio activo y el exceso de sustrato puede desplazarla."],
      correcta: 3,
      explicacion: "En la inhibición competitiva, el inhibidor se parece al sustrato y compite con él por el sitio activo. Como el sustrato puede desplazar al inhibidor al aumentar su concentración, la velocidad máxima no cambia, pero se necesita más sustrato para alcanzar la mitad de Vmax, tal como ocurre con Z. Si Z destruyera la enzima o la modificara de forma no competitiva, la Vmax disminuiría; además, el experimento se realiza con la enzima y el sustrato mezclados, no depende de la entrada del sustrato a una célula."
    },
    {
      tema: "genetica",
      habilidad: "Explicación de fenómenos · Herencia de grupos sanguíneos",
      dificultad: "Fácil",
      texto: "En el sistema sanguíneo ABO, los alelos IA e IB son codominantes y el alelo i es recesivo. Un hombre de grupo sanguíneo A heterocigoto (IA i) y una mujer de grupo B heterocigota (IB i) esperan un hijo.",
      pregunta: "¿Qué probabilidad hay de que el hijo tenga grupo sanguíneo O?",
      opciones: ["0 %", "12,5 %", "25 %", "50 %"],
      correcta: 2,
      explicacion: "El hombre IA i produce gametos IA e i en igual proporción, y la mujer IB i produce gametos IB e i. Al combinarlos, las cuatro posibilidades son IAIB (grupo AB), IAi (grupo A), IBi (grupo B) e ii (grupo O), cada una con probabilidad de 1/4. Como el grupo O necesita dos alelos i, la probabilidad es 25 %."
    },
    {
      tema: "genetica",
      habilidad: "Uso comprensivo del conocimiento científico · Transcripción del ADN",
      dificultad: "Fácil",
      texto: "Una hebra molde de ADN tiene la secuencia de bases 3'-TAC GGA TCA-5'. Durante la transcripción se sintetiza una molécula de ARN mensajero complementaria y antiparalela.",
      pregunta: "¿Cuál es la secuencia del ARN mensajero resultante?",
      opciones: ["5'-AUG CCU AGU-3'", "5'-UAC GGA UCA-3'", "5'-ATG CCT AGT-3'", "5'-AUG GGU AGU-3'"],
      correcta: 0,
      explicacion: "En el ARN, la base complementaria de T es A, la de A es U, la de C es G y la de G es C. Al leer la hebra molde 3'-TAC GGA TCA-5' y construir la cadena antiparalela en sentido 5'→3', se obtiene 5'-AUG CCU AGU-3'. La opción 5'-UAC GGA UCA-3' copia la hebra molde sin respetar la complementariedad; 5'-ATG CCT AGT-3' contiene timina, que no forma parte del ARN; y 5'-AUG GGU AGU-3' tiene un segundo codón incorrecto."
    },
    {
      tema: "genetica",
      habilidad: "Explicación de fenómenos · Herencia autosómica recesiva",
      dificultad: "Medio",
      texto: "La fibrosis quística es una enfermedad autosómica recesiva. Una pareja sin la enfermedad tiene un hijo afectado. La pareja consulta cuál es la probabilidad de que un segundo hijo nazca con la enfermedad y cuál es la probabilidad de que su primer hijo, que no está afectado, sea portador.",
      pregunta: "¿Cuáles son, respectivamente, esas dos probabilidades?",
      opciones: ["25 % y 50 %.", "25 % y 75 %.", "25 % y 66,7 % (2/3).", "50 % y 25 %."],
      correcta: 2,
      explicacion: "Si ambos progenitores no están afectados pero tienen un hijo con una enfermedad autosómica recesiva, ambos deben ser heterocigotos (Ff). En cada embarazo, el cruzamiento Ff × Ff da 25 % FF, 50 % Ff y 25 % ff; por eso la probabilidad de que el próximo hijo esté afectado es 25 %, independiente de lo ocurrido antes. El primer hijo sano puede ser FF o Ff, pero entre los sanos hay una probabilidad de 1/3 de ser FF y de 2/3 de ser Ff, es decir, 66,7 % de ser portador."
    },
    {
      tema: "genetica",
      habilidad: "Uso comprensivo del conocimiento científico · Alteraciones cromosómicas",
      dificultad: "Medio",
      texto: "Un recién nacido presenta rasgos clínicos compatibles con síndrome de Down. El cariotipo muestra 47 cromosomas, con tres copias del cromosoma 21. Los padres tienen cariotipos normales (46 cromosomas).",
      pregunta: "¿Qué evento explica con mayor probabilidad la presencia de tres copias del cromosoma 21 en el niño?",
      opciones: ["Una duplicación del cromosoma 21 durante la fecundación, seguida de una mitosis anormal en el cigoto.", "La no disyunción de los cromosomas 21 durante la meiosis de uno de los progenitores, lo que produjo un gameto con dos cromosomas 21.", "Una translocación equilibrada heredada de uno de los padres, que aportó un cromosoma 21 adicional.", "La pérdida de un cromosoma sexual durante la meiosis, que fue compensada por una copia extra del cromosoma 21."],
      correcta: 1,
      explicacion: "La trisomía 21 por no disyunción se origina cuando los dos cromosomas 21 de una célula precursora no se separan correctamente durante la meiosis. Se forma así un gameto con dos copias del cromosoma 21 que, al unirse a un gameto normal, da un cigoto con tres copias (47 cromosomas). La translocación heredada suele producir 46 cromosomas y requeriría un cariotipo parental alterado; la pérdida de un cromosoma sexual y la duplicación en la fecundación no explican la trisomía 21 con cariotipos parentales normales."
    },
    {
      tema: "genetica",
      habilidad: "Explicación de fenómenos · Mutaciones puntuales",
      dificultad: "Medio",
      texto: "En la anemia falciforme, una mutación en el gen de la hemoglobina cambia el codón GAG por GUG. Como resultado, la proteína tiene valina en lugar de glutamato en la posición 6 de la cadena beta. Cuando la hemoglobina mutante pierde oxígeno, forma agregados que deforman los glóbulos rojos en forma de hoz.",
      pregunta: "¿Qué tipo de mutación ocurrió y por qué produce el fenotipo descrito?",
      opciones: ["Una inserción de un nucleótido que desplaza la pauta de lectura y acorta la proteína.", "Una duplicación del gen completo que duplica la cantidad de hemoglobina en cada glóbulo rojo.", "Una deleción de tres nucleótidos que elimina un aminoácido completo de la proteína.", "Una sustitución de un solo nucleótido que cambia un aminoácido por otro y altera la forma y la solubilidad de la hemoglobina."],
      correcta: 3,
      explicacion: "El cambio de GAG a GUG corresponde a la sustitución de un solo nucleótido, que cambia un codón por otro y hace que se coloque valina donde normalmente va glutamato. Esa diferencia en un aminoácido hace que la hemoglobina mutante (HbS) sea menos soluble cuando pierde oxígeno y forme agregados que deforman el glóbulo rojo. No se inserta ni se elimina un nucleótido, no se duplica el gen completo y no se elimina un aminoácido entero."
    },
    {
      tema: "genetica",
      habilidad: "Indagación · Análisis de datos de filiación",
      dificultad: "Medio",
      texto: "En un estudio de filiación se amplificaron varios marcadores de ADN de una niña, de su madre y de dos hombres, X e Y. Todas las bandas de la niña también aparecen en la madre o en el hombre X; en cambio, el hombre Y no presenta varias de las bandas de la niña que no están en la madre.",
      pregunta: "Si los marcadores se heredan de forma mendeliana, una banda de cada progenitor, ¿qué conclusión es más razonable?",
      opciones: ["El hombre Y es el padre biológico, porque la niña tiene bandas que no están en la madre.", "Ninguno de los dos hombres puede ser el padre, porque el hombre X no tiene todas las bandas de la niña.", "El hombre X es compatible con ser el padre biológico, porque posee las bandas que la niña no pudo heredar de la madre; el hombre Y queda excluido.", "La madre es la única que aporta bandas, así que el análisis no permite decir nada sobre los presuntos padres."],
      correcta: 2,
      explicacion: "Cada hijo hereda aproximadamente la mitad de sus marcadores de la madre y la otra mitad del padre. Por eso el padre no necesita tener todas las bandas de la niña: las que no están en la madre deben provenir del padre. El hombre X posee todas esas bandas no maternas, así que es compatible con la paternidad; el hombre Y carece de varias de ellas y queda excluido. La madre no aporta todas las bandas, pues también hay material genético paterno."
    },
    {
      tema: "genetica",
      habilidad: "Indagación · Ligamiento genético",
      dificultad: "Difícil",
      texto: "En una especie de insecto, los genes A y B están en el mismo cromosoma, a una distancia que corresponde a una frecuencia de recombinación del 12 %. Se cruza un individuo heterocigoto en fase de acoplamiento (AB/ab) con un individuo homocigoto recesivo (ab/ab), y se cuenta la descendencia.",
      pregunta: "¿Qué porcentaje de la descendencia se espera que tenga un fenotipo recombinante (Ab o aB)?",
      opciones: ["12 %", "6 %", "44 %", "88 %"],
      correcta: 0,
      explicacion: "El heterocigoto AB/ab produce cuatro tipos de gametos. Los recombinantes Ab y aB aparecen en conjunto con una frecuencia igual a la frecuencia de recombinación, 12 %, es decir, 6 % de cada uno; los parentales AB y ab suman el 88 % restante, 44 % de cada uno. Como el otro progenitor solo aporta gametos ab, el fenotipo de la descendencia refleja directamente el gameto del heterocigoto. Por eso los fenotipos recombinantes Ab y aB suman 12 %, no 6 % (que es solo uno de ellos) ni 44 % u 88 % (que corresponden a los parentales)."
    },
    {
      tema: "genetica",
      habilidad: "Uso comprensivo del conocimiento científico · Equilibrio de Hardy-Weinberg",
      dificultad: "Difícil",
      texto: "En una población grande de insectos que se aparea al azar, no hay migración, mutación ni selección sobre un gen autosómico con dos alelos. El 16 % de los individuos presenta un fenotipo recesivo (aa).",
      pregunta: "¿Qué porcentaje de la población se espera que sea heterocigota (Aa)?",
      opciones: ["16 %", "24 %", "36 %", "48 %"],
      correcta: 3,
      explicacion: "En equilibrio de Hardy-Weinberg, la frecuencia del genotipo recesivo aa es q² = 0,16, de donde q = 0,4. La frecuencia del alelo dominante es p = 1 − q = 0,6. La frecuencia de heterocigotos es 2pq = 2 × 0,6 × 0,4 = 0,48, es decir, 48 %. El 16 % corresponde a los homocigotos recesivos, y 24 % y 36 % no resultan de aplicar correctamente la fórmula."
    },
    {
      tema: "evolucion",
      habilidad: "Explicación de fenómenos · Evolución convergente",
      dificultad: "Fácil",
      texto: "Los cactus del continente americano y las euforbias suculentas de África habitan ambientes secos. Ambos tienen tallos carnosos que almacenan agua y estructuras en forma de espina que reducen la pérdida de agua; sin embargo, sus flores, sus semillas y su anatomía interna son muy diferentes, y sus fósiles indican que provienen de ancestros distintos.",
      pregunta: "¿Cuál interpretación evolutiva es más adecuada?",
      opciones: ["Las dos plantas son homólogas: heredaron los tallos carnosos y las espinas de un ancestro común cercano.", "Las semejanzas son analogías producidas por evolución convergente: linajes distintos se adaptaron de forma parecida a condiciones secas similares.", "La semejanza demuestra que las euforbias son cactus que migraron de América a África.", "Las diferencias internas son irrelevantes, porque la selección natural actúa solo sobre la apariencia externa."],
      correcta: 1,
      explicacion: "Cuando linajes con ancestros distintos desarrollan rasgos parecidos porque enfrentan presiones ambientales similares, se habla de evolución convergente y de estructuras análogas. Los tallos carnosos y las espinas de cactus y euforbias cumplen funciones parecidas en ambientes secos, pero sus diferencias florales, internas y fósiles indican que no las heredaron de un ancestro común cercano. Por eso no son estructuras homólogas ni prueban una migración reciente, y la selección natural no actúa solo sobre la apariencia externa."
    },
    {
      tema: "evolucion",
      habilidad: "Uso comprensivo del conocimiento científico · Órganos vestigiales",
      dificultad: "Fácil",
      texto: "Las ballenas actuales no tienen extremidades posteriores externas, pero en su esqueleto se encuentran huesos pequeños de la pelvis y del fémur, sin función en la natación. Además, las aves que no vuelan, como el avestruz, conservan alas reducidas que no les sirven para volar.",
      pregunta: "¿Qué evidencia de la evolución aportan estos casos?",
      opciones: ["Estructuras análogas que aparecieron de forma independiente en cada especie.", "Prueba de que las ballenas y las aves no voladoras están adquiriendo extremidades por uso.", "Órganos vestigiales: estructuras reducidas que se conservan de ancestros en los que sí eran funcionales.", "Mutaciones dirigidas que eliminan las extremidades cuando dejan de usarse."],
      correcta: 2,
      explicacion: "Los huesos de la pelvis y el fémur en las ballenas, y las alas reducidas de aves no voladoras, son órganos vestigiales: estructuras que se conservan aunque hayan perdido total o parcialmente su función original, porque sus ancestros sí las tenían desarrolladas. No son estructuras análogas, pues no surgieron de forma independiente para una función nueva; tampoco se originan por uso o desuso ni por mutaciones dirigidas, sino por acumulación de cambios heredables a lo largo de las generaciones."
    },
    {
      tema: "evolucion",
      habilidad: "Explicación de fenómenos · Deriva genética",
      dificultad: "Medio",
      texto: "Una tormenta deja aislados a solo 12 individuos de una población de lagartijas. Antes del evento, un alelo neutro que no afecta la supervivencia tenía una frecuencia del 50 %. Tres generaciones después, su frecuencia es del 10 % en una población de 60 lagartijas, sin que haya llegado ningún migrante.",
      pregunta: "¿Qué proceso explica mejor el cambio en la frecuencia del alelo?",
      opciones: ["Deriva genética por efecto de cuello de botella: al reducirse drásticamente la población, el muestreo al azar de pocos individuos hizo cambiar las frecuencias alélicas.", "Selección natural: el alelo redujo la supervivencia de las lagartijas y por eso fue eliminado poco a poco.", "Flujo génico: la llegada de lagartijas de otra población introdujo alelos diferentes.", "Mutación dirigida: la tormenta indujo cambios específicos en el ADN para adaptarse al nuevo ambiente."],
      correcta: 0,
      explicacion: "Un cuello de botella ocurre cuando una población se reduce drásticamente y unos pocos individuos, elegidos al azar, dan origen a la siguiente generación. En poblaciones pequeñas, la deriva genética puede cambiar las frecuencias de los alelos aunque estos sean neutros, como ocurre aquí al pasar del 50 % al 10 %. No se puede atribuir a selección natural porque el alelo no afecta la supervivencia; no hubo flujo génico porque no llegaron migrantes, y las mutaciones no surgen dirigidas por las necesidades del ambiente."
    },
    {
      tema: "evolucion",
      habilidad: "Uso comprensivo del conocimiento científico · Biogeografía",
      dificultad: "Medio",
      texto: "Se encuentran fósiles muy parecidos de un mismo grupo de reptiles terrestres no voladores en rocas de la misma edad en el noreste de Brasil y en el oeste de África. Esos animales no podían cruzar el océano Atlántico actual, que separa ambos continentes.",
      pregunta: "¿Cuál explicación es más coherente con este hallazgo?",
      opciones: ["Los reptiles nadaron miles de kilómetros a través del Atlántico para colonizar el otro continente.", "Los fósiles fueron llevados accidentalmente por seres humanos desde África hasta América.", "Ambas poblaciones evolucionaron de manera independiente a partir de ancestros diferentes, sin ninguna conexión.", "Los continentes estuvieron unidos cuando vivieron esos reptiles y luego se separaron por la deriva continental, lo que explica la distribución actual."],
      correcta: 3,
      explicacion: "La distribución de fósiles de organismos terrestres no voladores en costas que hoy están separadas por un océano se explica porque esos continentes formaron parte de un mismo bloque (Pangea/Gondwana) cuando vivieron los organismos; después se separaron por deriva continental. Así, una misma población quedó dividida en masas de tierra que se alejaron. La opción de cruzar el océano es inviable para estos reptiles, el transporte humano es anacrónico y la evolución independiente no explica la gran semejanza de fósiles de la misma edad."
    },
    {
      tema: "evolucion",
      habilidad: "Explicación de fenómenos · Fósiles de transición",
      dificultad: "Medio",
      texto: "Se han descrito fósiles de peces antiguos con aletas lobuladas que contienen huesos comparables a los de la extremidad de un tetrápodo, un cuello incipiente y una caja torácica compatible con pulmones. Estos fósiles aparecen en rocas de hace unos 375 millones de años, antes de los primeros tetrápodos completamente terrestres.",
      pregunta: "¿Qué aportan estos fósiles a la explicación de la evolución de los tetrápodos?",
      opciones: ["Demuestran que los peces actuales están dejando de tener aletas para convertirse en anfibios.", "Muestran formas de transición con caracteres intermedios entre peces y tetrápodos, lo que apoya que las extremidades y la respiración aérea se adquirieron de forma gradual.", "Prueban que la evolución ocurre en saltos bruscos, sin formas intermedias.", "Indican que los tetrápodos son más antiguos que los peces, porque sus rasgos aparecen antes."],
      correcta: 1,
      explicacion: "Los fósiles de transición presentan una mezcla de caracteres de dos grupos: en este caso, rasgos de pez, como las aletas lobuladas, junto con rasgos que anuncian a los tetrápodos, como huesos comparables a los de una extremidad, cuello y una caja torácica compatible con pulmones. Su posición en rocas anteriores a los tetrápodos plenamente terrestres respalda una adquisición gradual de esas estructuras. No demuestran que los peces actuales estén transformándose en anfibios, no apoyan saltos bruscos sin intermediarios y no hacen a los tetrápodos más antiguos que los peces."
    },
    {
      tema: "evolucion",
      habilidad: "Uso comprensivo del conocimiento científico · Especies y aislamiento reproductivo",
      dificultad: "Difícil",
      texto: "Dos poblaciones de ranas viven en valles separados por una cadena de montañas. En el laboratorio, individuos de una y otra población se cruzan y producen renacuajos que sobreviven hasta la edad adulta, pero todos son estériles. En la naturaleza nunca se cruzan porque sus cantos de apareamiento son distintos.",
      pregunta: "Según el concepto biológico de especie, ¿qué conclusión es más adecuada?",
      opciones: ["Son una sola especie, porque sus híbridos son viables y llegan a la edad adulta.", "Son una sola especie, porque el aislamiento geográfico por sí solo no indica especiación.", "Son dos especies distintas, porque presentan aislamiento reproductivo: no se reconocen como pareja en la naturaleza y sus híbridos son estériles.", "No se puede hablar de especies, porque el concepto biológico solo se aplica a organismos asexuales."],
      correcta: 2,
      explicacion: "Para el concepto biológico de especie, una especie es un conjunto de poblaciones que pueden entrecruzarse y producir descendencia fértil, y que están aisladas reproductivamente de otros grupos. Aquí hay aislamiento precigótico en la naturaleza (cantos distintos) y aislamiento poscigótico en el laboratorio (híbridos estériles); por eso se trata de dos especies. Que los híbridos sean viables no basta para considerarlas una sola especie, pues la esterilidad impide el flujo génico; el aislamiento geográfico por sí solo no basta, pero aquí hay además aislamiento reproductivo; y el concepto biológico se aplica precisamente a organismos con reproducción sexual."
    },
    {
      tema: "evolucion",
      habilidad: "Explicación de fenómenos · Selección sexual y estabilizadora",
      dificultad: "Difícil",
      texto: "En una población de aves, los machos con colas muy cortas casi no consiguen pareja. Los machos con colas muy largas son más atractivos para las hembras, pero también son más visibles para los depredadores y sobreviven menos. Los machos con colas de longitud intermedia dejan, en promedio, más descendencia que los de colas extremas.",
      pregunta: "¿Qué proceso explica mejor el mantenimiento de una longitud de cola intermedia en esta población?",
      opciones: ["Selección direccional a favor de colas cada vez más largas, porque las hembras siempre eligen a los machos más llamativos.", "Un equilibrio entre selección sexual, que favorece colas largas, y selección natural, que penaliza las colas demasiado largas; el resultado es una selección estabilizadora sobre la longitud de la cola.", "Deriva genética, porque la longitud de la cola cambia al azar sin relación con el éxito reproductivo.", "Herencia de caracteres adquiridos: los machos alargan la cola durante la vida y transmiten ese alargamiento a sus hijos."],
      correcta: 1,
      explicacion: "La selección sexual favorece a los machos con colas llamativas porque consiguen más parejas, pero la selección natural impone un costo a las colas demasiado largas porque aumentan la visibilidad ante los depredadores. Cuando los extremos dejan menos descendencia y los valores intermedios dejan más, la selección estabilizadora mantiene la longitud intermedia. No es selección direccional porque las colas más largas no tienen siempre mayor éxito; no es deriva porque el rasgo se relaciona de forma consistente con la descendencia; y los caracteres adquiridos durante la vida no se heredan."
    },
    {
      tema: "ecologia",
      habilidad: "Uso comprensivo del conocimiento científico · Relaciones simbióticas",
      dificultad: "Fácil",
      texto: "Un líquen es una asociación entre un hongo y un alga o cianobacteria. El alga o cianobacteria realiza fotosíntesis y aporta materia orgánica al hongo; el hongo proporciona agua, minerales y protección, y ambos sobreviven mejor juntos que separados en condiciones adversas.",
      pregunta: "¿Qué tipo de relación ecológica describe mejor esta asociación?",
      opciones: ["Mutualismo, porque ambas especies obtienen beneficio de la interacción.", "Parasitismo, porque el hongo se nutre a costa del alga sin aportar nada.", "Comensalismo, porque solo el hongo se beneficia y el alga no recibe nada.", "Competencia interespecífica, porque ambos organismos luchan por los mismos recursos."],
      correcta: 0,
      explicacion: "En el mutualismo, dos especies interactúan y ambas obtienen beneficios. En el líquen, el alga o cianobacteria obtiene agua, minerales y protección del hongo, mientras que el hongo recibe materia orgánica producida por la fotosíntesis; por eso ambos sobreviven mejor juntos. No es parasitismo ni comensalismo porque el alga también se beneficia, y no es competencia porque no se perjudican mutuamente al disputar los mismos recursos."
    },
    {
      tema: "ecologia",
      habilidad: "Uso comprensivo del conocimiento científico · Flujo de energía",
      dificultad: "Fácil",
      texto: "En una cadena alimenticia de un pastizal, las plantas contienen 10 000 kcal de energía almacenada. Supón que en cada transferencia entre niveles tróficos solo el 10 % de la energía pasa al siguiente nivel.",
      pregunta: "¿Cuánta energía queda disponible para las serpientes si la cadena es pasto → saltamontes → ranas → serpientes?",
      opciones: ["1000 kcal", "100 kcal", "10 kcal", "1 kcal"],
      correcta: 2,
      explicacion: "En cada nivel trófico solo pasa el 10 % de la energía al siguiente. El pasto tiene 10 000 kcal; los saltamontes reciben 10 % de 10 000 = 1000 kcal; las ranas reciben 10 % de 1000 = 100 kcal; y las serpientes reciben 10 % de 100 = 10 kcal. Las otras opciones corresponden a detenerse uno o dos niveles antes o aplicar mal el porcentaje."
    },
    {
      tema: "ecologia",
      habilidad: "Explicación de fenómenos · Cascada trófica",
      dificultad: "Medio",
      texto: "En una costa rocosa, las nutrias marinas se alimentan de erizos. Al desaparecer las nutrias por la caza, los erizos aumentaron mucho y arrasaron con los bosques de algas gigantes. Con ello disminuyeron peces e invertebrados que usaban las algas como refugio y criadero.",
      pregunta: "¿Cuál es la mejor explicación de estos cambios?",
      opciones: ["Las nutrias se alimentaban directamente de las algas gigantes y de los peces, así que su desaparición permitió que crecieran.", "La desaparición de las nutrias hizo que los erizos cambiaran de dieta y se convirtieran en depredadores de los peces.", "El aumento de erizos fue causado por la pérdida de algas, que fertilizó el agua y mejoró su alimento.", "Al desaparecer el depredador, los erizos aumentaron y sobrepastorearon las algas; la pérdida del bosque de algas afectó a peces e invertebrados en un efecto en cascada."],
      correcta: 3,
      explicacion: "Las nutrias son depredadoras de los erizos y mantienen controlada su población. Al desaparecer, los erizos aumentaron y consumieron en exceso las algas gigantes, que son su alimento y hábitat de muchos peces e invertebrados. La pérdida de las algas redujo entonces el refugio y los sitios de cría, disminuyendo esas poblaciones: es una cascada trófica. Las otras opciones invierten las relaciones tróficas o suponen cambios de dieta y causas que no se desprenden de la información."
    },
    {
      tema: "ecologia",
      habilidad: "Indagación · Análisis de datos",
      dificultad: "Medio",
      texto: "En un lago contaminado con mercurio se midió la concentración de este metal en distintos organismos: fitoplancton, 0,002 ppm; zooplancton, 0,02 ppm; peces pequeños que comen zooplancton, 0,5 ppm; y peces grandes que comen peces pequeños, 4 ppm. El mercurio se elimina muy lentamente y se acumula en los tejidos de los organismos.",
      pregunta: "¿Qué explica mejor el aumento de la concentración de mercurio a lo largo de la cadena y cuántas veces es mayor en los peces grandes que en el fitoplancton?",
      opciones: ["El mercurio se diluye al subir de nivel trófico; la concentración en los peces grandes es 2 veces mayor.", "El mercurio se biomagnifica porque los organismos lo acumulan y lo transmiten a sus consumidores; la concentración en los peces grandes es 2000 veces mayor que en el fitoplancton.", "El mercurio se biomagnifica porque cada consumidor lo transforma en más mercurio; la concentración es 20 veces mayor.", "El mercurio aumenta porque los peces grandes beben más agua contaminada; la concentración es 400 veces mayor."],
      correcta: 1,
      explicacion: "El mercurio se acumula en los tejidos y se elimina muy lentamente, de modo que un organismo conserva gran parte del mercurio contenido en todo lo que come a lo largo de su vida. Por eso su concentración por unidad de masa aumenta en cada nivel trófico (biomagnificación). La comparación numérica es 4 ppm ÷ 0,002 ppm = 2000 veces. No se diluye ni se multiplica por transformación biológica, y beber agua no explica el patrón observado."
    },
    {
      tema: "ecologia",
      habilidad: "Indagación · Estimación de tamaño poblacional",
      dificultad: "Medio",
      texto: "Para estimar el número de ratones de un bosque, un equipo capturó 80 ratones, les marcó una pequeña anilla y los liberó en el mismo lugar. Dos semanas después capturó 100 ratones, de los cuales 16 tenían la anilla. Supón que no hubo nacimientos, muertes ni migración apreciable durante el estudio y que los animales marcados se mezclaron al azar con los demás.",
      pregunta: "¿Cuál es la estimación más razonable del tamaño total de la población y qué supuesto sostiene el método?",
      opciones: ["180 ratones; se supone que todos los ratones marcados fueron recapturados la segunda vez.", "16 ratones; se supone que la proporción de marcados es igual al número de recapturados.", "500 ratones; se supone que la proporción de individuos marcados en la segunda muestra es semejante a la proporción de marcados en la población.", "5000 ratones; se supone que cada ratón marcado representa 10 ratones no capturados."],
      correcta: 2,
      explicacion: "El método de captura-marcaje-recaptura estima la población total N con la proporción: N = (número marcado inicialmente × número capturado después) ÷ número de marcados recapturados. Aquí N = (80 × 100) ÷ 16 = 500 ratones. El supuesto básico es que los individuos marcados se mezclan al azar y que la proporción de marcados en la segunda muestra representa la proporción de marcados en toda la población; además, la población debe permanecer cerrada durante el estudio. Las otras cifras no aplican correctamente esa proporción."
    },
    {
      tema: "ecologia",
      habilidad: "Explicación de fenómenos · Ciclos biogeoquímicos",
      dificultad: "Difícil",
      texto: "Desde mediados del siglo XX, la concentración de dióxido de carbono (CO2) en la atmósfera ha aumentado de forma sostenida. El océano absorbe parte de ese CO2 y se ha registrado una disminución del pH del agua superficial. Los arrecifes de coral y los moluscos marinos construyen sus esqueletos y conchas con carbonato de calcio, que se forma a partir de iones carbonato presentes en el agua.",
      pregunta: "¿Qué cadena de efectos explica mejor por qué el aumento de CO2 puede dificultar la formación de conchas y esqueletos?",
      opciones: ["El CO2 reacciona con el agua y forma compuestos ácidos que reducen la disponibilidad de iones carbonato; así, corales y moluscos encuentran más difícil precipitar carbonato de calcio.", "El CO2 disuelto se convierte en oxígeno y provoca que los corales crezcan demasiado rápido y agoten el carbonato.", "El aumento de CO2 eleva el pH del océano y hace que el carbonato de calcio se disuelva de forma inmediata en todas las profundidades.", "El CO2 disuelto aumenta la salinidad del océano y eso impide que los moluscos absorban calcio por ósmosis."],
      correcta: 0,
      explicacion: "Cuando el CO2 se disuelve en el agua forma ácido carbónico, que libera iones hidrógeno y disminuye el pH (acidificación oceánica). Esos iones reaccionan con los iones carbonato y reducen su disponibilidad para formar carbonato de calcio, de modo que corales y moluscos gastan más energía en construir y mantener sus estructuras. Las otras opciones se contradicen con la disminución del pH registrada, no explican el agotamiento del carbonato o atribuyen el efecto a la salinidad y a la ósmosis, que no son el mecanismo principal."
    },
    {
      tema: "ecologia",
      habilidad: "Indagación · Diseño experimental",
      dificultad: "Difícil",
      texto: "Para probar si un hongo micorrízico ayuda a las plántulas a tolerar la sequía, se asignaron al azar plántulas a cuatro tratamientos: (1) con hongo y riego normal, (2) sin hongo y riego normal, (3) con hongo y sequía, (4) sin hongo y sequía. Después de un mes se midió la biomasa final de las plántulas.",
      pregunta: "¿Qué comparación responde directamente si el hongo confiere una ventaja bajo sequía y qué resultado la apoyaría?",
      opciones: ["Comparar 1 y 2; si la biomasa es mayor en 1, el hongo confiere ventaja bajo sequía.", "Comparar 1 y 3; si la biomasa es mayor en 1, la sequía favorece al hongo.", "Comparar 2 y 4; si la biomasa es mayor en 2, la sequía no afecta a las plántulas.", "Comparar 3 y 4; si la biomasa es mayor en 3 que en 4, el hongo confiere ventaja bajo sequía."],
      correcta: 3,
      explicacion: "Para saber si el hongo ayuda específicamente cuando hay sequía, hay que comparar dos grupos que estén en sequía y que solo se diferencien en la presencia del hongo: los tratamientos 3 y 4. Si la biomasa es mayor en el grupo con hongo, se apoya la idea de que el hongo confiere una ventaja bajo esa condición. La comparación 1 frente a 2 evalúa el efecto del hongo con riego normal; 1 frente a 3 cambia la disponibilidad de agua y no aísla el efecto del hongo; y 2 frente a 4 compara sequía contra riego normal sin hongo."
    }
  ],

  "colombia/saber11/fisica": [
    {
      tema: "movimiento",
      habilidad: "Explicación de fenómenos · Cinemática",
      dificultad: "Fácil",
      texto: "En una etapa plana, un ciclista mantiene una rapidez constante de 15 m/s durante 20 s.",
      pregunta: "¿Qué distancia recorre el ciclista en ese tiempo?",
      opciones: [
        "300 m",
        "35 m",
        "150 m",
        "600 m"
      ],
      correcta: 0,
      explicacion: "Con rapidez constante, la distancia es el producto de la rapidez por el tiempo: d = v · t = 15 m/s × 20 s = 300 m. Sumar 15 y 20 o dividir la rapidez entre el tiempo no corresponde a la relación entre distancia, rapidez y tiempo."
    },
    {
      tema: "movimiento",
      habilidad: "Indagación · Análisis de datos",
      dificultad: "Medio",
      texto: "En una prueba de frenado, un auto viaja en línea recta y frena de manera uniforme. La tabla registra su velocidad en cada segundo.",
      tabla: {
        encabezados: ["Tiempo (s)", "Velocidad (m/s)"],
        filas: [
          ["0", "20"],
          ["1", "15"],
          ["2", "10"],
          ["3", "5"],
          ["4", "0"]
        ]
      },
      pregunta: "¿Qué distancia recorre el auto durante los 4 s de frenado?",
      opciones: [
        "20 m",
        "40 m",
        "80 m",
        "100 m"
      ],
      correcta: 1,
      explicacion: "La velocidad disminuye de forma uniforme de 20 m/s a 0 m/s en 4 s, así que la velocidad media es (20 + 0) ÷ 2 = 10 m/s. La distancia es d = velocidad media × tiempo = 10 m/s × 4 s = 40 m. Multiplicar 20 m/s por 4 s da 80 m, pero eso supondría que el auto mantuvo la velocidad inicial todo el tiempo."
    },
    {
      tema: "movimiento",
      habilidad: "Uso comprensivo del conocimiento científico · Dinámica",
      dificultad: "Fácil",
      texto: "Un carrito de 2 kg está sobre una superficie horizontal sin fricción. Se le aplica una fuerza horizontal neta de 6 N.",
      pregunta: "¿Qué aceleración adquiere el carrito?",
      opciones: [
        "12 m/s²",
        "0,33 m/s²",
        "3 m/s²",
        "6 m/s²"
      ],
      correcta: 2,
      explicacion: "Según la segunda ley de Newton, la aceleración es la fuerza neta dividida entre la masa: a = F ÷ m = 6 N ÷ 2 kg = 3 m/s². Multiplicar la fuerza por la masa, dividir la masa entre la fuerza o igualar la aceleración a la fuerza no corresponde a esa relación."
    },
    {
      tema: "movimiento",
      habilidad: "Explicación de fenómenos · Fuerzas y movimiento",
      dificultad: "Medio",
      texto: "Un camión se mueve en línea recta por una carretera plana con rapidez constante. El motor ejerce una fuerza hacia adelante y el aire y el pavimento ejercen fuerzas de resistencia hacia atrás.",
      pregunta: "¿Cuál es la fuerza neta que actúa sobre el camión?",
      opciones: [
        "La fuerza del motor, porque es la que impulsa el movimiento.",
        "Una fuerza neta hacia adelante, porque el camión se mueve hacia adelante.",
        "Una fuerza neta hacia atrás, porque el aire y el pavimento se oponen al movimiento.",
        "Cero, porque las fuerzas hacia adelante y hacia atrás se equilibran y la velocidad no cambia."
      ],
      correcta: 3,
      explicacion: "Si la rapidez y la dirección no cambian, la aceleración es cero y, por la segunda ley de Newton, la fuerza neta también es cero. Eso no significa que no haya fuerzas, sino que la fuerza del motor y las de resistencia tienen la misma magnitud y sentidos opuestos, y se cancelan."
    },
    {
      tema: "movimiento",
      habilidad: "Indagación · Análisis de datos",
      dificultad: "Difícil",
      texto: "Un objeto se lanza verticalmente hacia arriba desde el suelo con una velocidad inicial de 20 m/s. Se desprecia el rozamiento con el aire y se toma g = 10 m/s². La tabla muestra su velocidad en distintos instantes; los valores negativos indican movimiento hacia abajo.",
      tabla: {
        encabezados: ["Tiempo (s)", "Velocidad (m/s)"],
        filas: [
          ["0", "20"],
          ["1", "10"],
          ["2", "0"],
          ["3", "-10"],
          ["4", "-20"]
        ]
      },
      pregunta: "¿Cuál es la altura máxima que alcanza el objeto y en qué instante la alcanza?",
      opciones: [
        "20 m, a los 2 s.",
        "10 m, a los 1 s.",
        "40 m, a los 2 s.",
        "20 m, a los 4 s."
      ],
      correcta: 0,
      explicacion: "El objeto deja de subir cuando su velocidad se hace cero, lo que ocurre a los 2 s según la tabla. La distancia recorrida hacia arriba es el área bajo la gráfica de velocidad-tiempo entre 0 y 2 s: un triángulo de base 2 s y altura 20 m/s, cuya área es (2 s × 20 m/s) ÷ 2 = 20 m. También se obtiene con h = (velocidad inicial)² ÷ (2g) = (20 m/s)² ÷ (2 × 10 m/s²) = 20 m."
    },
    {
      tema: "energia",
      habilidad: "Uso comprensivo del conocimiento científico · Energía mecánica",
      dificultad: "Fácil",
      texto: "Una maceta de 2 kg está en el borde de un balcón ubicado a 10 m de altura sobre el suelo. Se toma g = 10 m/s².",
      pregunta: "¿Cuál es la energía potencial gravitacional de la maceta respecto al suelo?",
      opciones: [
        "20 J",
        "200 J",
        "100 J",
        "2000 J"
      ],
      correcta: 1,
      explicacion: "La energía potencial gravitacional es energía potencial = masa × gravedad × altura = 2 kg × 10 m/s² × 10 m = 200 J. El resultado se expresa en julios (J), la unidad de energía. Sumar masa, gravedad y altura, o multiplicar solo masa por altura, no corresponde a la fórmula."
    },
    {
      tema: "energia",
      habilidad: "Explicación de fenómenos · Conservación de la energía",
      dificultad: "Medio",
      texto: "En una pista de montaña rusa sin rozamiento, un carrito parte del reposo desde una altura de 20 m sobre el punto más bajo. Se toma g = 10 m/s².",
      pregunta: "¿Con qué rapidez llega el carrito al punto más bajo?",
      opciones: [
        "10 m/s",
        "14,1 m/s",
        "20 m/s",
        "400 m/s"
      ],
      correcta: 2,
      explicacion: "Por conservación de la energía mecánica, la energía potencial inicial se transforma en energía cinética en el punto más bajo: masa × gravedad × altura = ½ × masa × velocidad². La masa se cancela y queda v = √(2 × g × h) = √(2 × 10 m/s² × 20 m) = √(400 m²/s²) = 20 m/s. Si se olvida el factor 2 se obtiene √200 ≈ 14,1 m/s, y 400 m/s es el valor de v², no de v."
    },
    {
      tema: "energia",
      habilidad: "Uso comprensivo del conocimiento científico · Transformaciones de energía",
      dificultad: "Fácil",
      texto: "Una linterna funciona con pilas. Al encenderla, la energía almacenada en las pilas se transforma hasta que sale luz por el bombillo.",
      pregunta: "¿Qué cadena de transformaciones de energía describe mejor lo que ocurre?",
      opciones: [
        "Eléctrica → química → sonora",
        "Solar → química → eléctrica",
        "Mecánica → eléctrica → química",
        "Química → eléctrica → luminosa"
      ],
      correcta: 3,
      explicacion: "Las pilas almacenan energía química; las reacciones químicas producen energía eléctrica que circula por el circuito y el bombillo la convierte en energía luminosa (y algo de energía térmica). Las demás cadenas no corresponden a lo que ocurre en una linterna: no usa luz solar como fuente, no almacena energía química al encenderse ni funciona con energía mecánica como fuente principal."
    },
    {
      tema: "energia",
      habilidad: "Indagación · Análisis de datos",
      dificultad: "Medio",
      texto: "Un estudiante deja caer una pelota desde 5 m de altura sobre el piso y registra la altura máxima que alcanza después de cada rebote. La tabla resume sus datos.",
      tabla: {
        encabezados: ["Rebote", "Altura máxima (m)"],
        filas: [
          ["0 (caída inicial)", "5,0"],
          ["1", "3,2"],
          ["2", "2,0"],
          ["3", "1,3"],
          ["4", "0,8"]
        ]
      },
      pregunta: "La altura máxima disminuye después de cada rebote. ¿Cuál es la mejor explicación?",
      opciones: [
        "En cada choque con el piso, parte de la energía mecánica se transforma en energía térmica y sonora; la energía total se conserva.",
        "La energía se destruye en cada rebote, por eso cada vez queda menos energía mecánica.",
        "La gravedad aumenta después de cada rebote y atrae con más fuerza a la pelota.",
        "La pelota pierde masa cada vez que choca con el piso y por eso rebota menos."
      ],
      correcta: 0,
      explicacion: "En los choques con el piso, la pelota se deforma y produce sonido y calor: parte de su energía mecánica se transforma en energía térmica y sonora, que no vuelve a convertirse en energía mecánica del rebote. La energía total del sistema se conserva (no se destruye), y la masa y la gravedad no cambian de esa manera."
    },
    {
      tema: "energia",
      habilidad: "Indagación · Trabajo y potencia",
      dificultad: "Difícil",
      texto: "Un montacargas eleva cajas de 50 kg hasta una altura de 6 m, con rapidez constante, en tres ensayos. Se toma g = 10 m/s². La tabla muestra el tiempo y la potencia media desarrollada en cada ensayo.",
      tabla: {
        encabezados: ["Ensayo", "Tiempo (s)", "Potencia media (W)"],
        filas: [
          ["1", "5", "600"],
          ["2", "10", "300"],
          ["3", "15", "200"]
        ]
      },
      pregunta: "En el ensayo 1, el motor del montacargas consume 5000 J de energía eléctrica. ¿Cuál es el rendimiento (eficiencia) del montacargas en ese ensayo?",
      opciones: [
        "40 %",
        "60 %",
        "80 %",
        "100 %"
      ],
      correcta: 1,
      explicacion: "El trabajo útil para elevar la caja es masa × gravedad × altura = 50 kg × 10 m/s² × 6 m = 3000 J. En la tabla, el ensayo 1 desarrolla 600 W durante 5 s, y potencia × tiempo = 600 W × 5 s = 3000 J, lo que confirma el cálculo. La eficiencia es energía útil ÷ energía total consumida × 100 = 3000 J ÷ 5000 J × 100 = 60 %. El 40 % restante se disipa principalmente como calor y rozamiento."
    },
    {
      tema: "ondas",
      habilidad: "Uso comprensivo del conocimiento científico · Características de las ondas",
      dificultad: "Fácil",
      texto: "Una onda periódica viaja por una cuerda con una frecuencia de 2 Hz y una longitud de onda de 3 m.",
      pregunta: "¿Cuál es la rapidez de la onda?",
      opciones: [
        "1,5 m/s",
        "0,67 m/s",
        "6 m/s",
        "12 m/s"
      ],
      correcta: 2,
      explicacion: "La rapidez de una onda es el producto de la frecuencia por la longitud de onda: v = f · λ = 2 Hz × 3 m = 6 m/s. Recuerda que 1 Hz equivale a 1 oscilación por segundo. Dividir la frecuencia entre la longitud de onda o multiplicar por el doble no corresponde a la fórmula."
    },
    {
      tema: "ondas",
      habilidad: "Explicación de fenómenos · Propagación del sonido",
      dificultad: "Medio",
      texto: "Durante una tormenta, una persona ve primero el destello de un rayo y 3 s después escucha el trueno. La luz del rayo llega casi instantáneamente, mientras que el sonido viaja en el aire a unos 340 m/s.",
      pregunta: "¿A qué distancia aproximada de la persona cayó el rayo?",
      opciones: [
        "340 m",
        "34 m",
        "3000 m",
        "1020 m"
      ],
      correcta: 3,
      explicacion: "Como la luz llega prácticamente al instante, los 3 s son el tiempo que tarda el sonido en recorrer la distancia hasta la persona. d = v · t = 340 m/s × 3 s = 1020 m, cerca de 1 km. El resultado se obtiene multiplicando la velocidad del sonido por el tiempo de retraso; 340 m correspondería a 1 s de retraso."
    },
    {
      tema: "ondas",
      habilidad: "Indagación · Análisis de datos",
      dificultad: "Medio",
      texto: "En el laboratorio se generan tres ondas que viajan por el mismo medio. La tabla registra la frecuencia y la longitud de onda de cada una.",
      tabla: {
        encabezados: ["Onda", "Frecuencia (Hz)", "Longitud de onda (m)"],
        filas: [
          ["A", "2", "4"],
          ["B", "4", "2"],
          ["C", "8", "1"]
        ]
      },
      pregunta: "¿Qué conclusión es coherente con los datos de la tabla?",
      opciones: [
        "Las tres ondas tienen la misma rapidez, 8 m/s; al duplicarse la frecuencia, la longitud de onda se reduce a la mitad.",
        "La onda A es la más rápida, porque tiene la mayor longitud de onda.",
        "La onda C es la más rápida, porque tiene la mayor frecuencia.",
        "La onda A es la más lenta, porque su frecuencia es 2 Hz."
      ],
      correcta: 0,
      explicacion: "La rapidez se calcula con v = f · λ. Para la onda A: 2 Hz × 4 m = 8 m/s; para la B: 4 Hz × 2 m = 8 m/s; para la C: 8 Hz × 1 m = 8 m/s. Las tres viajan a la misma rapidez porque están en el mismo medio. Además, cada vez que la frecuencia se duplica, la longitud de onda se reduce a la mitad, de modo que el producto se mantiene constante."
    },
    {
      tema: "ondas",
      habilidad: "Explicación de fenómenos · Reflexión del sonido",
      dificultad: "Medio",
      texto: "En una habitación grande, una persona aplaude una sola vez frente a una pared y escucha el eco 0,2 s después. La velocidad del sonido en el aire es 340 m/s.",
      pregunta: "¿A qué distancia está la pared de la persona?",
      opciones: [
        "68 m",
        "34 m",
        "17 m",
        "170 m"
      ],
      correcta: 1,
      explicacion: "El sonido viaja desde la persona hasta la pared y luego regresa hasta sus oídos, así que recorre dos veces la misma distancia en 0,2 s. La distancia total es 340 m/s × 0,2 s = 68 m; la mitad, que es la distancia a la pared, es 34 m. Si no se divide entre dos, se obtiene equivocadamente 68 m."
    },
    {
      tema: "ondas",
      habilidad: "Indagación · Análisis de datos",
      dificultad: "Difícil",
      texto: "Un estudiante agita el extremo de una cuerda y registra cuántas oscilaciones completas produce en cierto tiempo y la distancia entre dos crestas consecutivas (longitud de onda). La tabla muestra sus mediciones para dos ondas.",
      tabla: {
        encabezados: ["Onda", "Número de oscilaciones", "Tiempo (s)", "Distancia entre crestas (m)"],
        filas: [
          ["A", "15", "5", "2,0"],
          ["B", "20", "4", "1,5"]
        ]
      },
      pregunta: "¿Cuál es la rapidez de cada onda?",
      opciones: [
        "Onda A: 3 m/s; onda B: 5 m/s.",
        "Onda A: 6 m/s; onda B: 5 m/s.",
        "Onda A: 6 m/s; onda B: 7,5 m/s.",
        "Onda A: 30 m/s; onda B: 30 m/s."
      ],
      correcta: 2,
      explicacion: "Primero se calcula la frecuencia dividiendo las oscilaciones entre el tiempo. Onda A: f = 15 ÷ 5 s = 3 Hz, y v = f · λ = 3 Hz × 2,0 m = 6 m/s. Onda B: f = 20 ÷ 4 s = 5 Hz, y v = f · λ = 5 Hz × 1,5 m = 7,5 m/s. Si se multiplican las oscilaciones por la longitud de onda sin dividir entre el tiempo, se obtiene 30 m/s en ambos casos."
    },
    {
      tema: "electricidad",
      habilidad: "Uso comprensivo del conocimiento científico · Carga eléctrica",
      dificultad: "Fácil",
      texto: "Al frotar un globo con un paño de lana, el globo queda cargado con electricidad estática. Luego, el globo atrae pequeños trozos de papel que están sobre una mesa.",
      pregunta: "¿Cuál es la mejor explicación de lo que ocurre?",
      opciones: [
        "El globo adquiere propiedades magnéticas y por eso atrae los papeles, que son de hierro.",
        "El paño le transmite masa al globo y por eso los papeles se pegan a su superficie.",
        "El globo y los papeles quedan con cargas del mismo signo y por eso se atraen.",
        "Al frotarse, el globo gana electrones y queda cargado eléctricamente; esa carga atrae los papeles por atracción electrostática."
      ],
      correcta: 3,
      explicacion: "Al frotar el globo con la lana, pasan electrones de un material a otro y el globo queda con carga eléctrica neta. Esa carga atrae pequeños objetos ligeros como los papelitos, porque induce cargas de signo opuesto en ellos. Las cargas del mismo signo se repelen; las de signo opuesto se atraen, y el papel no es un material magnético como el hierro."
    },
    {
      tema: "electricidad",
      habilidad: "Uso comprensivo del conocimiento científico · Circuitos en serie y en paralelo",
      dificultad: "Medio",
      texto: "Dos bombillos idénticos se conectan, primero en serie y luego en paralelo, a una misma batería. En ambos casos la batería funciona correctamente.",
      pregunta: "¿En cuál conexión brillan más los bombillos y por qué?",
      opciones: [
        "En paralelo, porque cada bombillo recibe todo el voltaje de la batería; en serie, el voltaje se reparte entre los dos.",
        "En serie, porque la corriente tiene que pasar por los dos bombillos y se hace más fuerte.",
        "En paralelo, porque la corriente total se divide y llega menos corriente a cada bombillo.",
        "Brillan igual en los dos casos, porque son los mismos bombillos y la misma batería."
      ],
      correcta: 0,
      explicacion: "En una conexión en paralelo, cada bombillo está conectado directamente a los dos polos de la batería y recibe todo su voltaje, así que la corriente por cada uno es mayor y brillan más (la batería entrega más corriente total). En serie, el mismo voltaje se reparte entre los dos bombillos y la corriente que pasa por ambos es menor, por lo que brillan menos. La resistencia de cada bombillo no cambia por conectarlos de una u otra forma."
    },
    {
      tema: "electricidad",
      habilidad: "Indagación · Análisis de datos",
      dificultad: "Medio",
      texto: "Para estudiar un resistor, un grupo de estudiantes midió el voltaje aplicado y la corriente que pasa por él. La tabla muestra los datos.",
      tabla: {
        encabezados: ["Voltaje (V)", "Corriente (A)"],
        filas: [
          ["6", "0,30"],
          ["12", "0,60"],
          ["18", "0,90"],
          ["24", "1,20"]
        ]
      },
      pregunta: "¿Cuál es la resistencia del resistor y qué relación muestran los datos?",
      opciones: [
        "20 Ω; la corriente disminuye cuando aumenta el voltaje.",
        "20 Ω; la corriente es directamente proporcional al voltaje.",
        "0,05 Ω; la corriente es directamente proporcional al voltaje.",
        "2 Ω; la corriente aumenta de forma independiente del voltaje."
      ],
      correcta: 1,
      explicacion: "Según la ley de Ohm, R = V ÷ I. Con cualquier pareja de datos se obtiene el mismo valor: 6 V ÷ 0,30 A = 20 Ω; 12 V ÷ 0,60 A = 20 Ω; 18 V ÷ 0,90 A = 20 Ω. La tabla también muestra que, al duplicar o triplicar el voltaje, la corriente se duplica o triplica, es decir, son directamente proporcionales. Dividir la corriente entre el voltaje daría 0,05, que no es la resistencia."
    },
    {
      tema: "electricidad",
      habilidad: "Uso comprensivo del conocimiento científico · Potencia eléctrica",
      dificultad: "Medio",
      texto: "En una casa con voltaje de 120 V se conecta una plancha eléctrica que trabaja a 1200 W. Cuando la plancha está encendida, funciona normalmente.",
      pregunta: "¿Cuál es la corriente que pasa por la plancha?",
      opciones: [
        "0,1 A",
        "12 A",
        "10 A",
        "144 000 A"
      ],
      correcta: 2,
      explicacion: "La potencia eléctrica es el producto del voltaje por la corriente: P = V · I. Por eso I = P ÷ V = 1200 W ÷ 120 V = 10 A. Multiplicar potencia y voltaje daría 144 000 A, un valor absurdo para una plancha, y dividir al revés daría 0,1 A. Una corriente de 10 A es razonable para una plancha eléctrica."
    },
    {
      tema: "electricidad",
      habilidad: "Indagación · Análisis de datos",
      dificultad: "Difícil",
      texto: "Dos resistencias, R1 y R2, se conectan juntas a una batería de 12 V. En el circuito se mide una corriente de 0,2 A que pasa por ambas resistencias, y el voltaje entre los extremos de cada una es 4 V y 8 V, respectivamente. La tabla resume las mediciones.",
      tabla: {
        encabezados: ["Resistencia", "Voltaje (V)", "Corriente (A)"],
        filas: [
          ["R1", "4", "0,20"],
          ["R2", "8", "0,20"]
        ]
      },
      pregunta: "¿Cómo están conectadas las resistencias y cuáles son sus resistencias aproximadas?",
      opciones: [
        "En paralelo, con R1 = 20 Ω y R2 = 40 Ω.",
        "En serie, con R1 = 40 Ω y R2 = 20 Ω.",
        "En paralelo, con R1 = 0,05 Ω y R2 = 0,025 Ω.",
        "En serie, con R1 = 20 Ω y R2 = 40 Ω."
      ],
      correcta: 3,
      explicacion: "En una conexión en serie, la corriente que pasa por todas las resistencias es la misma (0,20 A) y los voltajes se suman (4 V + 8 V = 12 V, el voltaje de la batería); en paralelo, en cambio, el voltaje sería el mismo en ambas y la corriente se repartiría. Aplicando la ley de Ohm, R1 = V1 ÷ I = 4 V ÷ 0,20 A = 20 Ω y R2 = 8 V ÷ 0,20 A = 40 Ω. La resistencia equivalente es 20 Ω + 40 Ω = 60 Ω, y 12 V ÷ 60 Ω = 0,20 A, lo que confirma la medición."
    },
    {
      tema: "movimiento",
      habilidad: "Cinemática · Rapidez media",
      dificultad: "Fácil",
      texto: "Un tren recorre 240 km entre dos ciudades en 2,5 horas, manteniendo una rapidez constante.",
      pregunta: "¿Cuál es la rapidez media del tren durante el recorrido?",
      opciones: ["96 km/h", "600 km/h", "60 km/h", "48 km/h"],
      correcta: 0,
      explicacion: "La rapidez media se obtiene dividiendo la distancia recorrida entre el tiempo empleado: v = d ÷ t = 240 km ÷ 2,5 h = 96 km/h. Multiplicar 240 km por 2,5 h da 600, pero la rapidez no se obtiene multiplicando distancia y tiempo. Las opciones 60 km/h y 48 km/h no resultan de dividir 240 km entre 2,5 h."
    },
    {
      tema: "movimiento",
      habilidad: "Cinemática · Aceleración",
      dificultad: "Fácil",
      texto: "Un automóvil que viaja a 10 m/s en línea recta acelera de manera uniforme hasta alcanzar 20 m/s en 5 s.",
      pregunta: "¿Cuál es la aceleración del automóvil?",
      opciones: ["4 m/s²", "2 m/s²", "6 m/s²", "0,5 m/s²"],
      correcta: 1,
      explicacion: "La aceleración mide el cambio de velocidad por unidad de tiempo: a = (velocidad final − velocidad inicial) ÷ t = (20 m/s − 10 m/s) ÷ 5 s = 10 m/s ÷ 5 s = 2 m/s². Dividir la velocidad final entre el tiempo (20 ÷ 5 = 4 m/s²) ignora la velocidad inicial; sumar las dos velocidades y dividir entre 5 (30 ÷ 5 = 6 m/s²) no representa el cambio de velocidad; e invertir la división (5 ÷ 10 = 0,5) da un resultado con unidades incorrectas."
    },
    {
      tema: "movimiento",
      habilidad: "Cinemática · Caída libre",
      dificultad: "Medio",
      texto: "Una piedra se deja caer, partiendo del reposo, desde una ventana situada a 45 m de altura sobre el suelo. Se desprecia el rozamiento con el aire y se toma g = 10 m/s².",
      pregunta: "¿Cuánto tarda la piedra en llegar al suelo y con qué rapidez llega?",
      opciones: ["3 s y 15 m/s", "4,5 s y 45 m/s", "3 s y 30 m/s", "9 s y 90 m/s"],
      correcta: 2,
      explicacion: "En caída libre desde el reposo, la altura recorrida es h = ½ · g · t². Al despejar, t = √(2h ÷ g) = √(2 × 45 m ÷ 10 m/s²) = √(9 s²) = 3 s. La rapidez al llegar al suelo es v = g · t = 10 m/s² × 3 s = 30 m/s. La pareja 3 s y 15 m/s usa la mitad de la rapidez correcta; 4,5 s y 45 m/s no cumplen h = ½ · g · t²; 9 s y 90 m/s resultan de olvidar la raíz cuadrada al despejar el tiempo."
    },
    {
      tema: "movimiento",
      habilidad: "Cinemática · Movimiento relativo",
      dificultad: "Medio",
      texto: "En una acera recta, Sofía camina hacia el este con rapidez constante de 1,5 m/s y su amigo camina hacia el oeste, en sentido contrario, con rapidez constante de 2,0 m/s. En cierto instante están separados por 140 m.",
      pregunta: "Si ambos mantienen sus rapideces y direcciones, ¿cuánto tiempo pasa hasta que se cruzan?",
      opciones: ["280 s", "70 s", "93,3 s", "40 s"],
      correcta: 3,
      explicacion: "Como caminan en sentidos opuestos, la distancia entre ellos disminuye con la suma de sus rapideces: rapidez relativa = 1,5 m/s + 2,0 m/s = 3,5 m/s. El tiempo hasta cruzarse es t = d ÷ rapidez relativa = 140 m ÷ 3,5 m/s = 40 s. Los 280 s salen de restar las rapideces (140 ÷ 0,5), lo cual sería adecuado si caminaran en el mismo sentido. Los 70 s usan solo la rapidez de 2,0 m/s, y los 93,3 s usan solo 1,5 m/s; en ambos casos se ignora el movimiento del otro."
    },
    {
      tema: "movimiento",
      habilidad: "Cinemática · Frenado uniforme",
      dificultad: "Medio",
      texto: "Una motocicleta que se desplaza en línea recta a 15 m/s frena con aceleración constante de 2,5 m/s² en sentido opuesto a su movimiento, hasta detenerse.",
      pregunta: "¿Qué distancia recorre la motocicleta desde que comienza a frenar hasta que se detiene?",
      opciones: ["45 m", "90 m", "30 m", "6 m"],
      correcta: 0,
      explicacion: "La velocidad final es 0 m/s. Con la ecuación velocidad final² = velocidad inicial² − 2 · a · d, se despeja d = velocidad inicial² ÷ (2a) = (15 m/s)² ÷ (2 × 2,5 m/s²) = 225 ÷ 5 m = 45 m. Primero se puede hallar el tiempo de frenado: t = (15 m/s) ÷ (2,5 m/s²) = 6 s; la velocidad media es (15 + 0) ÷ 2 = 7,5 m/s, y d = 7,5 m/s × 6 s = 45 m. Los 90 m resultan de olvidar el factor 2 en el denominador; los 6 m corresponden al tiempo de frenado expresado en segundos, no a una distancia; los 30 m no cumplen la relación entre velocidad, aceleración y distancia."
    },
    {
      tema: "movimiento",
      habilidad: "Dinámica · Segunda ley de Newton",
      dificultad: "Medio",
      texto: "Sobre una superficie horizontal sin fricción se encuentra una caja de 8 kg. En ella actúan únicamente dos fuerzas horizontales: una de 50 N hacia la derecha y otra de 18 N hacia la izquierda.",
      pregunta: "¿Cuál es la aceleración de la caja?",
      opciones: ["8,5 m/s² hacia la derecha", "4 m/s² hacia la derecha", "4 m/s² hacia la izquierda", "2,25 m/s² hacia la izquierda"],
      correcta: 1,
      explicacion: "Las fuerzas tienen sentidos opuestos, así que la fuerza neta es la diferencia: 50 N − 18 N = 32 N hacia la derecha. Según la segunda ley de Newton, a = fuerza neta ÷ masa = 32 N ÷ 8 kg = 4 m/s², en el mismo sentido de la fuerza neta, es decir, hacia la derecha. Sumar las fuerzas daría 68 N y una aceleración de 8,5 m/s², incorrecta porque están en sentidos opuestos. Usar solo la fuerza de 18 N da 2,25 m/s², y asignar el resultado hacia la izquierda invierte el sentido de la fuerza neta."
    },
    {
      tema: "movimiento",
      habilidad: "Cinemática · Movimiento parabólico",
      dificultad: "Difícil",
      texto: "Un avión que vuela horizontalmente a 40 m/s, a una altura de 80 m sobre el suelo, suelta un paquete. Se desprecia el rozamiento con el aire y se toma g = 10 m/s².",
      pregunta: "¿Cuánto tarda el paquete en llegar al suelo y qué distancia horizontal recorre desde que se suelta hasta que cae?",
      opciones: ["2,8 s y 113 m", "4 s y 40 m", "4 s y 160 m", "8 s y 320 m"],
      correcta: 2,
      explicacion: "Al soltarse, el paquete conserva la velocidad horizontal del avión (40 m/s) y además cae por la acción de la gravedad. El movimiento vertical es una caída libre desde el reposo: h = ½ · g · t², de donde t = √(2h ÷ g) = √(2 × 80 m ÷ 10 m/s²) = √(16 s²) = 4 s. Como no hay rozamiento, la velocidad horizontal permanece constante en 40 m/s, así que la distancia horizontal es x = v_horizontal · t = 40 m/s × 4 s = 160 m. Los 2,8 s y 113 m salen de olvidar el factor 2 dentro de la raíz (t = √(h ÷ g) = √8 s ≈ 2,8 s); los 4 s y 40 m usan el tiempo correcto, pero confunden la distancia con la rapidez horizontal; los 8 s y 320 m duplican indebidamente el tiempo de caída."
    },
    {
      tema: "movimiento",
      habilidad: "Cinemática · Composición de velocidades",
      dificultad: "Difícil",
      texto: "Un bote intenta cruzar un río de 60 m de ancho. El bote se dirige perpendicularmente a la orilla con una rapidez de 3 m/s respecto al agua, mientras la corriente del río va paralela a la orilla a 4 m/s. Se desprecia el rozamiento con el agua.",
      pregunta: "¿Cuál es la rapidez del bote respecto a la orilla y cuánto tarda en cruzar el río?",
      opciones: ["7 m/s y 20 s", "7 m/s y 12 s", "5 m/s y 12 s", "5 m/s y 20 s"],
      correcta: 3,
      explicacion: "La velocidad del bote respecto a la orilla es la suma vectorial de su velocidad perpendicular a la orilla (3 m/s) y la de la corriente, paralela a la orilla (4 m/s). Como son perpendiculares, la rapidez resultante es v = √(3² + 4²) m/s = √25 m/s = 5 m/s. Para cruzar, solo cuenta la componente perpendicular: t = ancho ÷ 3 m/s = 60 m ÷ 3 m/s = 20 s; la corriente lo desplaza río abajo, pero no lo hace alejarse ni acercarse a la otra orilla. Sumar 3 + 4 = 7 m/s es incorrecto porque las velocidades son perpendiculares. Dividir 60 m entre 5 m/s da 12 s, pero la rapidez resultante no es la componente que atraviesa el río."
    },
    {
      tema: "energia",
      habilidad: "Trabajo mecánico",
      dificultad: "Fácil",
      texto: "Un estudiante arrastra una maleta por el piso con una fuerza horizontal constante de 60 N. La maleta se desplaza 5 m en la misma dirección de la fuerza.",
      pregunta: "¿Cuál es el trabajo mecánico realizado por la fuerza del estudiante sobre la maleta?",
      opciones: ["65 J", "300 J", "12 J", "3000 J"],
      correcta: 1,
      explicacion: "Cuando la fuerza es constante y apunta en la misma dirección del desplazamiento, el trabajo es W = F · d = 60 N × 5 m = 300 J. El trabajo se mide en julios (J), que equivalen a newton por metro (N·m). Sumar 60 + 5 = 65 no corresponde a la fórmula; dividir 60 ÷ 5 = 12 daría N/m, unidades que no son de trabajo; multiplicar por 10 para obtener 3000 introduce un factor que no aparece en la fórmula y que aquí no se justifica."
    },
    {
      tema: "energia",
      habilidad: "Energía cinética",
      dificultad: "Fácil",
      texto: "Una bicicleta y su ciclista tienen una masa total de 70 kg y se desplazan por una vía recta con una rapidez de 6 m/s.",
      pregunta: "¿Cuál es la energía cinética del sistema bicicleta-ciclista?",
      opciones: ["1260 J", "2520 J", "420 J", "12 600 J"],
      correcta: 0,
      explicacion: "La energía cinética se calcula como Ec = ½ · m · v². Primero se eleva la rapidez al cuadrado: (6 m/s)² = 36 m²/s². Luego Ec = ½ × 70 kg × 36 m²/s² = 35 × 36 J = 1260 J. Si se omite el factor ½ se obtiene 2520 J; si se olvida elevar al cuadrado y se hace 70 × 6 = 420, el resultado es incorrecto; 12 600 J añade un factor 10 que no está en la fórmula."
    },
    {
      tema: "energia",
      habilidad: "Conservación de la energía · Trabajo de la fricción",
      dificultad: "Medio",
      texto: "Una caja de 4 kg se suelta desde el reposo en la parte superior de una rampa curva sin fricción, a 5 m de altura sobre el nivel del suelo. Al llegar al suelo, continúa deslizándose sobre un tramo horizontal con fricción hasta detenerse, después de recorrer 8 m. Se toma g = 10 m/s².",
      pregunta: "Determine la magnitud de la fuerza de fricción media que frena la caja en el tramo horizontal.",
      opciones: ["50 N", "200 N", "25 N", "40 N"],
      correcta: 2,
      explicacion: "En la rampa, la energía potencial inicial se convierte en energía cinética al llegar al suelo: Ep = m · g · h = 4 kg × 10 m/s² × 5 m = 200 J. En el tramo horizontal, toda esa energía mecánica se disipa por el trabajo de la fricción: W_fricción = F · d = 200 J. Por tanto, F = 200 J ÷ 8 m = 25 N. Los 200 N confunden la energía (en J) con una fuerza; los 40 N corresponden al peso de la caja (m · g = 40 N), que actúa en dirección vertical y no es la fricción; los 50 N no cumplen F = 200 J ÷ 8 m."
    },
    {
      tema: "energia",
      habilidad: "Teorema del trabajo y la energía",
      dificultad: "Medio",
      texto: "Un bloque de 2 kg se desliza sobre una superficie horizontal a 4 m/s. Una fuerza de frenado constante de 8 N, que actúa en sentido contrario al movimiento, lo detiene por completo.",
      pregunta: "¿Qué distancia recorre el bloque desde que comienza a actuar la fuerza hasta que se detiene?",
      opciones: ["2 m", "4 m", "1 m", "16 m"],
      correcta: 0,
      explicacion: "La energía cinética inicial del bloque es Ec = ½ · m · v² = ½ × 2 kg × (4 m/s)² = 16 J. Al detenerse, su energía cinética final es cero, así que el trabajo de la fuerza de frenado debe ser −16 J. En magnitud, W = F · d = 16 J, de donde d = 16 J ÷ 8 N = 2 m. Si se omite el ½ de la energía cinética se obtiene Ec = 32 J y d = 4 m. Los 16 m confunden el valor de la energía con la distancia, y 1 m no resulta de dividir 16 J entre 8 N."
    },
    {
      tema: "energia",
      habilidad: "Energía mecánica total",
      dificultad: "Medio",
      texto: "Un ave de 1,5 kg vuela horizontalmente a 8 m/s a una altura de 12 m sobre el suelo. Se toma g = 10 m/s² y se considera que el suelo es el nivel de referencia para la energía potencial.",
      pregunta: "¿Cuál es la energía mecánica total del ave en ese instante?",
      opciones: ["180 J", "48 J", "228 J", "132 J"],
      correcta: 2,
      explicacion: "La energía mecánica total es la suma de la energía cinética y la energía potencial gravitacional. Energía cinética: Ec = ½ · m · v² = ½ × 1,5 kg × (8 m/s)² = ½ × 1,5 × 64 J = 48 J. Energía potencial: Ep = m · g · h = 1,5 kg × 10 m/s² × 12 m = 180 J. Total: Em = 48 J + 180 J = 228 J. Los 180 J y los 48 J son solo la energía potencial y la cinética, respectivamente, no la suma. Los 132 J resultan de restar 180 J − 48 J, operación que no corresponde a la energía total."
    },
    {
      tema: "energia",
      habilidad: "Conservación de la energía · Disipación",
      dificultad: "Medio",
      texto: "Una caja de 5 kg se suelta desde el reposo en una rampa y desciende una altura de 3 m. Debido al rozamiento, al llegar a la parte baja de la rampa su rapidez es de 6 m/s. Se toma g = 10 m/s².",
      pregunta: "¿Cuánta energía mecánica se disipó por el rozamiento durante el descenso?",
      opciones: ["60 J", "150 J", "90 J", "240 J"],
      correcta: 0,
      explicacion: "En la parte alta, la energía mecánica es solo potencial: Ep = m · g · h = 5 kg × 10 m/s² × 3 m = 150 J. En la parte baja, la energía es solo cinética: Ec = ½ · m · v² = ½ × 5 kg × (6 m/s)² = ½ × 5 × 36 J = 90 J. La diferencia se transformó en energía térmica y sonora por el rozamiento: 150 J − 90 J = 60 J. Los 150 J y los 90 J son la energía inicial y la final, no la energía disipada; los 240 J corresponden a sumar 150 J + 90 J, lo cual no tiene sentido físico aquí porque la energía final es menor que la inicial."
    },
    {
      tema: "energia",
      habilidad: "Energía elástica y conservación",
      dificultad: "Difícil",
      texto: "Un resorte horizontal de constante elástica 400 N/m se comprime 0,2 m contra un bloque de 0,5 kg que está en reposo sobre una superficie horizontal sin fricción. Al soltar el resorte, este empuja al bloque y vuelve a su longitud natural. Se desprecia la masa del resorte.",
      pregunta: "¿Con qué rapidez sale el bloque cuando se separa del resorte?",
      opciones: ["8,0 m/s", "4,0 m/s", "2,0 m/s", "5,7 m/s"],
      correcta: 3,
      explicacion: "La energía potencial elástica almacenada es Ee = ½ · k · x² = ½ × 400 N/m × (0,2 m)² = ½ × 400 × 0,04 J = 8 J. Si no hay fricción, esta energía se convierte en energía cinética del bloque: ½ · m · v² = 8 J. Entonces v² = (2 × 8 J) ÷ 0,5 kg = 16 ÷ 0,5 m²/s² = 32 m²/s², y v = √32 m/s ≈ 5,7 m/s. Los 8,0 m/s resultan de olvidar el ½ de la energía elástica (se usaría E = 16 J); los 4,0 m/s resultan de olvidar el factor 2 al despejar v² (se usaría v² = 16 m²/s²); los 2,0 m/s no satisfacen la conservación de la energía."
    },
    {
      tema: "energia",
      habilidad: "Conservación de la energía · Razonamiento",
      dificultad: "Difícil",
      texto: "Un objeto se deja caer, partiendo del reposo, desde una altura de 80 m sobre el suelo. Se desprecia el rozamiento con el aire y se toma g = 10 m/s².",
      pregunta: "¿A qué altura sobre el suelo la energía cinética del objeto es igual a tres veces su energía potencial gravitacional?",
      opciones: ["60 m", "20 m", "40 m", "26,7 m"],
      correcta: 1,
      explicacion: "Como la energía mecánica se conserva, en cualquier punto Ec + Ep = m · g · H, con H = 80 m. La condición es Ec = 3 · Ep, así que 3 · Ep + Ep = 4 · Ep = m · g · H. Por tanto, Ep = m · g · h = m · g · H ÷ 4, de donde h = H ÷ 4 = 80 m ÷ 4 = 20 m. Comprobación: a 20 m, Ep = m · g × 20 y Ec = m · g × (80 − 20) = m · g × 60 = 3 × (m · g × 20). Los 60 m corresponden a la caída ya recorrida (80 − 20), no a la altura sobre el suelo; 40 m daría Ec = Ep, no Ec = 3 · Ep; 26,7 m resulta de dividir 80 m entre 3, no entre 4."
    },
    {
      tema: "ondas",
      habilidad: "Periodo y frecuencia",
      dificultad: "Fácil",
      texto: "Una boya que flota en el mar sube y baja por el paso de las olas. Un observador cuenta 12 oscilaciones completas en 6 s.",
      pregunta: "¿Cuál es el periodo de las olas?",
      opciones: ["2 s", "72 s", "0,5 s", "6 s"],
      correcta: 2,
      explicacion: "El periodo es el tiempo que tarda una oscilación completa. Si 12 oscilaciones tardan 6 s, entonces T = tiempo total ÷ número de oscilaciones = 6 s ÷ 12 = 0,5 s. La frecuencia sería el inverso, f = 12 ÷ 6 s = 2 Hz, pero la pregunta pide el periodo, no la frecuencia; por eso 2 s no es correcto. Multiplicar 6 s × 12 da 72 s y no representa el tiempo de una oscilación; 6 s es el tiempo de las 12 oscilaciones completas, no de una sola."
    },
    {
      tema: "ondas",
      habilidad: "Naturaleza y propagación del sonido",
      dificultad: "Fácil",
      texto: "En el laboratorio se coloca un despertador encendido dentro de una campana de vidrio conectada a una bomba de vacío. Mientras el despertador sigue sonando, se extrae poco a poco el aire de la campana.",
      pregunta: "¿Qué se observa respecto al sonido del despertador a medida que se hace el vacío?",
      opciones: ["El sonido se escucha más fuerte, porque el vacío amplifica las ondas sonoras.", "El sonido cambia de tono, porque la frecuencia aumenta al faltar aire.", "El sonido se sigue escuchando igual, porque las ondas sonoras no necesitan ningún medio.", "El sonido se atenúa hasta dejar de oírse, porque las ondas sonoras necesitan un medio material para propagarse."],
      correcta: 3,
      explicacion: "El sonido es una onda mecánica: se propaga mediante vibraciones de las partículas del medio material (en este caso, el aire). Al extraer el aire de la campana, quedan cada vez menos partículas para transmitir esas vibraciones, por lo que el sonido se atenúa hasta que deja de oírse cuando se hace el vacío. El vacío no amplifica el sonido ni cambia su frecuencia; además, las ondas sonoras no pueden propagarse en el vacío."
    },
    {
      tema: "ondas",
      habilidad: "Ondas · Cambio de medio",
      dificultad: "Medio",
      texto: "Una onda sonora de 500 Hz viaja por el aire con una rapidez de 340 m/s y luego entra al agua, donde se propaga con una rapidez de 1500 m/s.",
      pregunta: "Al pasar del aire al agua, ¿qué le ocurre a la frecuencia de la onda y cuál es su longitud de onda en el agua?",
      opciones: ["3,0 m; la frecuencia sigue siendo 500 Hz.", "3,0 m; la frecuencia aumenta a 2206 Hz.", "0,68 m; la frecuencia sigue siendo 500 Hz.", "0,23 m; la frecuencia disminuye a 113 Hz."],
      correcta: 0,
      explicacion: "Cuando una onda pasa de un medio a otro, su frecuencia la determina la fuente y no cambia: sigue siendo 500 Hz. Lo que cambia es la rapidez y, por ello, la longitud de onda. En el aire sería λ_aire = v_aire ÷ f = 340 m/s ÷ 500 Hz = 0,68 m. En el agua, λ_agua = v_agua ÷ f = 1500 m/s ÷ 500 Hz = 3,0 m. Así, la frecuencia permanece en 500 Hz y la longitud de onda crece de 0,68 m a 3,0 m. Las opciones que cambian la frecuencia son incorrectas; 0,23 m sale de combinar mal los datos (340 ÷ 1500 ≈ 0,23) y no corresponde a la longitud de onda en el agua."
    },
    {
      tema: "ondas",
      habilidad: "Ondas · Relación entre rapidez, frecuencia y longitud de onda",
      dificultad: "Medio",
      texto: "En una cuerda tensa viaja una onda transversal con una frecuencia de 4 Hz y una longitud de onda de 0,75 m. Se aumenta la tensión de la cuerda de modo que la rapidez de la onda se duplica, mientras la fuente mantiene la frecuencia en 4 Hz.",
      pregunta: "Tras duplicar la rapidez, ¿qué longitud de onda adquiere la perturbación en la cuerda?",
      opciones: ["0,375 m", "0,75 m", "1,5 m", "3,0 m"],
      correcta: 2,
      explicacion: "Primero se calcula la rapidez inicial: v = f · λ = 4 Hz × 0,75 m = 3 m/s. Si la rapidez se duplica, la nueva rapidez es 2 × 3 m/s = 6 m/s. Como la frecuencia se mantiene en 4 Hz, la nueva longitud de onda es λ = v ÷ f = 6 m/s ÷ 4 Hz = 1,5 m. También puede razonarse que, si v se duplica y f no cambia, λ debe duplicarse: 2 × 0,75 m = 1,5 m. Reducirla a la mitad daría 0,375 m (razonamiento inverso erróneo); 0,75 m sería válido solo si la rapidez no cambiara; 3,0 m resultaría de multiplicar la longitud inicial por 4."
    },
    {
      tema: "ondas",
      habilidad: "Efecto Doppler · Interpretación",
      dificultad: "Medio",
      texto: "Una ambulancia se desplaza por una vía recta con la sirena encendida y frecuencia constante. Primero se acerca a un peatón que está quieto en la acera y luego se aleja de él. La rapidez de la ambulancia es mucho menor que la del sonido.",
      pregunta: "¿Qué le ocurre a la frecuencia del sonido que percibe el peatón mientras la ambulancia se acerca y después cuando se aleja?",
      opciones: ["La frecuencia percibida es menor mientras se acerca y mayor mientras se aleja, porque el sonido se estira al acercarse.", "La frecuencia percibida es mayor mientras se acerca y menor mientras se aleja, aunque la sirena siga emitiendo la misma frecuencia.", "La frecuencia percibida es la misma en todo momento, porque la ambulancia y el peatón están en el mismo medio.", "La frecuencia percibida aumenta tanto al acercarse como al alejarse, porque el sonido viaja más rápido hacia el peatón."],
      correcta: 1,
      explicacion: "Este es el efecto Doppler. Cuando la fuente se acerca al observador, los frentes de onda se comprimen delante de ella: llegan más seguidos y el peatón percibe una frecuencia mayor, es decir, un sonido más agudo. Cuando la ambulancia pasa y se aleja, los frentes de onda se estiran detrás de ella y la frecuencia percibida disminuye, es decir, el sonido se oye más grave. La frecuencia emitida por la sirena no cambia; lo que cambia es la frecuencia recibida debido al movimiento relativo entre la fuente y el observador. Por eso las otras opciones, que invierten el efecto, lo niegan o lo aplican igual en ambos sentidos, son incorrectas."
    },
    {
      tema: "ondas",
      habilidad: "Propagación del sonido en distintos medios",
      dificultad: "Difícil",
      texto: "Un topógrafo golpea un riel de acero con un martillo. Un compañero situado a 680 m de distancia, con el oído junto al riel, escucha dos golpes: uno que llega por el acero y otro que llega por el aire. La rapidez del sonido es 5100 m/s en el acero y 340 m/s en el aire.",
      pregunta: "¿Cuánto tiempo transcurre entre la llegada de los dos sonidos?",
      opciones: ["0,13 s", "2,00 s", "2,13 s", "1,87 s"],
      correcta: 3,
      explicacion: "El tiempo de llegada por el acero es t_acero = d ÷ v_acero = 680 m ÷ 5100 m/s ≈ 0,133 s. El tiempo por el aire es t_aire = 680 m ÷ 340 m/s = 2,00 s. Como el sonido del acero llega primero, la diferencia de tiempos es 2,00 s − 0,133 s ≈ 1,87 s. Los 0,13 s son solo el tiempo por el acero; los 2,00 s son solo el tiempo por el aire; los 2,13 s resultan de sumar ambos tiempos, pero los sonidos viajan simultáneamente desde el mismo golpe, no uno después del otro."
    },
    {
      tema: "ondas",
      habilidad: "Ondas estacionarias en una cuerda",
      dificultad: "Difícil",
      texto: "Una cuerda sujeta por ambos extremos, de 1,5 m de longitud, vibra con una frecuencia de 60 Hz formando un patrón estacionario con tres vientres (tres segmentos) separados por nodos.",
      pregunta: "¿Cuál es la rapidez de las ondas que viajan por la cuerda?",
      opciones: ["60 m/s", "90 m/s", "30 m/s", "180 m/s"],
      correcta: 0,
      explicacion: "En una cuerda sujeta por ambos extremos, cada segmento o vientre corresponde a media longitud de onda. Si hay tres vientres, la cuerda contiene 3 longitudes de onda medias: L = 3 · (λ ÷ 2). Por tanto, λ = 2L ÷ 3 = 2 × 1,5 m ÷ 3 = 1,0 m. La rapidez de la onda es v = f · λ = 60 Hz × 1,0 m = 60 m/s. Los 90 m/s resultarían de usar λ = 1,5 m (confundir la longitud de la cuerda con una longitud de onda); los 30 m/s salen de usar λ = 0,5 m; los 180 m/s salen de usar λ = 3,0 m, como si cada vientre equivaliera a una longitud de onda completa en lugar de media."
    },
    {
      tema: "electricidad",
      habilidad: "Ley de Ohm",
      dificultad: "Fácil",
      texto: "El filamento de un bombillo tiene una resistencia constante de 12 Ω y se conecta a los extremos de una batería de 6 V.",
      pregunta: "¿Qué intensidad de corriente circula por el filamento del bombillo?",
      opciones: ["0,5 A", "2 A", "72 A", "0,25 A"],
      correcta: 0,
      explicacion: "Según la ley de Ohm, la corriente es el voltaje dividido entre la resistencia: I = V ÷ R = 6 V ÷ 12 Ω = 0,5 A. Dividir la resistencia entre el voltaje (12 ÷ 6 = 2) da un resultado incorrecto y con unidades que no son de corriente; multiplicar 6 × 12 = 72 no corresponde a la ley de Ohm; 0,25 A no resulta del cociente entre 6 V y 12 Ω."
    },
    {
      tema: "electricidad",
      habilidad: "Conductores y aislantes",
      dificultad: "Fácil",
      texto: "Los cables de una instalación eléctrica domiciliaria están hechos de cobre en su interior y están recubiertos por una capa de plástico.",
      pregunta: "¿Por qué se eligen estos dos materiales para fabricar los cables?",
      opciones: ["Porque el cobre es aislante y el plástico es conductor, así la corriente no se pierde.", "Porque el cobre conduce bien la corriente y el plástico aísla, evitando que la corriente pase al exterior.", "Porque el plástico produce la energía eléctrica y el cobre la almacena.", "Porque ambos materiales son conductores y juntos disminuyen la resistencia del aire."],
      correcta: 1,
      explicacion: "El cobre es un buen conductor eléctrico: permite que los electrones circulen con facilidad y transporten la corriente. El plástico es un aislante: no conduce bien la electricidad y sirve como recubrimiento para proteger el cable y evitar que la corriente pase al exterior, con lo que se previenen cortocircuitos y descargas. La primera opción invierte los papeles de los materiales; el plástico no genera energía eléctrica ni el cobre la almacena; y los dos materiales no son conductores, pues el plástico es aislante."
    },
    {
      tema: "electricidad",
      habilidad: "Potencia eléctrica",
      dificultad: "Medio",
      texto: "Un calefactor eléctrico tiene una resistencia de 200 Ω y se conecta a una red domiciliaria de 120 V.",
      pregunta: "¿Cuál es la potencia eléctrica que disipa el calefactor cuando funciona normalmente?",
      opciones: ["0,6 W", "72 W", "1,67 W", "24 000 W"],
      correcta: 1,
      explicacion: "Se puede usar la fórmula P = V² ÷ R: P = (120 V)² ÷ 200 Ω = 14 400 V² ÷ 200 Ω = 72 W. Otra vía es hallar primero la corriente: I = V ÷ R = 120 V ÷ 200 Ω = 0,6 A, y luego P = V · I = 120 V × 0,6 A = 72 W. Los 0,6 W corresponden al valor de la corriente (0,6 A), no a la potencia; 1,67 W sale de dividir 200 ÷ 120; 24 000 W sale de multiplicar 120 × 200, fórmula que no corresponde a la potencia."
    },
    {
      tema: "electricidad",
      habilidad: "Circuitos · Resistencias en paralelo",
      dificultad: "Medio",
      texto: "Dos resistencias, una de 6 Ω y otra de 3 Ω, se conectan en paralelo y el conjunto se conecta a una batería de 12 V.",
      pregunta: "¿Cuál es la resistencia equivalente del conjunto y la corriente total que entrega la batería?",
      opciones: ["9 Ω y 1,33 A", "2 Ω y 6 A", "4,5 Ω y 2,67 A", "18 Ω y 0,67 A"],
      correcta: 1,
      explicacion: "En paralelo, la resistencia equivalente cumple 1 ÷ R_eq = 1 ÷ R1 + 1 ÷ R2 = 1 ÷ 6 Ω + 1 ÷ 3 Ω = 1 ÷ 6 Ω + 2 ÷ 6 Ω = 3 ÷ 6 Ω = 1 ÷ 2 Ω. Por tanto, R_eq = 2 Ω. La corriente total es I = V ÷ R_eq = 12 V ÷ 2 Ω = 6 A. Los 9 Ω salen de sumar las resistencias como si estuvieran en serie, y darían 1,33 A; 4,5 Ω es el promedio de 6 Ω y 3 Ω, que no es la regla de las resistencias en paralelo, y daría 2,67 A; 18 Ω salen de multiplicar 6 × 3, y darían 0,67 A."
    },
    {
      tema: "electricidad",
      habilidad: "Energía eléctrica · Consumo",
      dificultad: "Medio",
      texto: "Un televisor de 100 W de potencia funciona en promedio 5 horas diarias durante los 30 días de un mes.",
      pregunta: "¿Cuánta energía eléctrica consume el televisor en ese mes?",
      opciones: ["0,5 kWh", "150 kWh", "15 kWh", "1500 kWh"],
      correcta: 2,
      explicacion: "Primero se expresa la potencia en kilovatios: 100 W = 0,1 kW. El tiempo total de funcionamiento en el mes es 5 h/día × 30 días = 150 h. La energía es potencia por tiempo: E = 0,1 kW × 150 h = 15 kWh. También se puede hacer en vatios-hora: 100 W × 150 h = 15 000 Wh, y como 1 kWh = 1000 Wh, resulta 15 kWh. Los 0,5 kWh corresponden al consumo de un solo día (0,1 kW × 5 h); 150 kWh confunden el número de horas (150 h) con la energía; 1500 kWh resultan de un error de conversión."
    },
    {
      tema: "electricidad",
      habilidad: "Circuitos mixtos",
      dificultad: "Difícil",
      texto: "En un circuito, una resistencia R1 de 4 Ω está conectada en serie con el grupo formado por R2 de 6 Ω y R3 de 3 Ω conectadas en paralelo. Todo el circuito se alimenta con una batería de 12 V.",
      pregunta: "En el circuito descrito, ¿qué intensidad de corriente atraviesa la resistencia de 4 Ω y qué diferencia de potencial hay entre sus terminales?",
      opciones: ["0,92 A y 3,69 V", "6 A y 12 V", "2 A y 4 V", "2 A y 8 V"],
      correcta: 3,
      explicacion: "Primero se halla la resistencia equivalente del paralelo: 1 ÷ R23 = 1 ÷ 6 Ω + 1 ÷ 3 Ω = 1 ÷ 2 Ω, así que R23 = 2 Ω. Como R1 está en serie, R_eq = 4 Ω + 2 Ω = 6 Ω. La corriente total, que es la misma que pasa por R1, es I = 12 V ÷ 6 Ω = 2 A. La diferencia de potencial en R1 es V1 = I × R1 = 2 A × 4 Ω = 8 V (los 4 V restantes quedan en el paralelo). Los 0,92 A y 3,69 V resultan de sumar 4 + 6 + 3 = 13 Ω como si todo estuviera en serie; 6 A y 12 V salen de ignorar R1 y usar solo el paralelo; 2 A y 4 V aciertan la corriente, pero asignan a R1 el voltaje del paralelo."
    },
    {
      tema: "electricidad",
      habilidad: "Potencia, resistencia y energía eléctrica",
      dificultad: "Difícil",
      texto: "Un calentador eléctrico de 1500 W se conecta a una red de 120 V y funciona durante 2 horas.",
      pregunta: "¿Cuál es la resistencia del calentador y cuánta energía consume en esas 2 horas?",
      opciones: ["12,5 Ω y 3 kWh", "0,08 Ω y 1,5 kWh", "9,6 Ω y 3000 kWh", "9,6 Ω y 3 kWh"],
      correcta: 3,
      explicacion: "La energía consumida es potencia por tiempo, con la potencia en kilovatios: 1500 W = 1,5 kW, y E = 1,5 kW × 2 h = 3 kWh. La corriente es I = P ÷ V = 1500 W ÷ 120 V = 12,5 A, y por la ley de Ohm la resistencia es R = V ÷ I = 120 V ÷ 12,5 A = 9,6 Ω. También se obtiene R = V² ÷ P = (120 V)² ÷ 1500 W = 14 400 ÷ 1500 Ω = 9,6 Ω. Los 12,5 son el valor de la corriente en amperios, no la resistencia. Los 0,08 salen de dividir 120 ÷ 1500 y no tienen las unidades correctas; además, 1,5 kWh correspondería a una sola hora de funcionamiento. Los 3000 kWh confunden 3000 Wh con 3000 kWh: 1 kWh equivale a 1000 Wh, así que 3000 Wh = 3 kWh."
    }
  ],

  "colombia/saber11/quimica": [
    {
      tema: "materia",
      habilidad: "Uso comprensivo del conocimiento científico · Densidad",
      dificultad: "Fácil",
      texto: "En el laboratorio, un estudiante mide la masa y el volumen de un trozo irregular de metal: obtiene 54 g y 20 cm³, respectivamente.",
      pregunta: "¿Cuál es la densidad del metal?",
      opciones: [
        "2,7 g/cm³",
        "0,37 g/cm³",
        "74 g/cm³",
        "1080 g/cm³"
      ],
      correcta: 0,
      explicacion: "La densidad es la masa dividida entre el volumen: 54 g ÷ 20 cm³ = 2,7 g/cm³. Dividir al revés da 0,37, sumar masa y volumen da 74 y multiplicar ambos da 1080; ninguna de esas operaciones corresponde a la densidad. Un valor de 2,7 g/cm³ es característico de metales ligeros como el aluminio."
    },
    {
      tema: "materia",
      habilidad: "Indagación · Análisis de datos",
      dificultad: "Medio",
      texto: "La tabla muestra la solubilidad del nitrato de potasio en agua a diferentes temperaturas. A 40 °C se preparan 100 g de agua con 50 g de nitrato de potasio y se agita hasta que todo se disuelve; después, la disolución se enfría lentamente hasta 20 °C.",
      tabla: {
        encabezados: ["Temperatura (°C)", "Solubilidad (g de sal por 100 g de agua)"],
        filas: [
          ["20", "32"],
          ["40", "64"],
          ["60", "110"]
        ]
      },
      pregunta: "¿Qué ocurre con la sal cuando la disolución llega a 20 °C?",
      opciones: [
        "Se disuelven 50 g y no cristaliza nada, porque el agua siempre puede disolver cualquier cantidad de sal.",
        "Permanecen disueltos 32 g y cristalizan 18 g de sal, porque a 20 °C solo caben 32 g en 100 g de agua.",
        "Cristalizan los 50 g, porque el agua fría no disuelve ninguna sal.",
        "Permanecen disueltos 18 g y cristalizan 32 g, porque a 20 °C la solubilidad baja a 18 g."
      ],
      correcta: 1,
      explicacion: "A 40 °C la solubilidad es 64 g por 100 g de agua, así que los 50 g se disuelven completamente. Al enfriar a 20 °C la solubilidad baja a 32 g por 100 g de agua: esos 32 g permanecen disueltos y el resto cristaliza, es decir, 50 g − 32 g = 18 g. El agua fría sí disuelve sal, pero en menor cantidad."
    },
    {
      tema: "materia",
      habilidad: "Explicación de fenómenos · Separación de mezclas",
      dificultad: "Medio",
      texto: "Una mezcla sólida está formada por limaduras de hierro, arena y sal común. Un estudiante quiere separar y recuperar los tres componentes por separado.",
      pregunta: "¿Cuál es la secuencia de procedimientos más adecuada?",
      opciones: [
        "Filtrar la mezcla directamente y recoger por separado el hierro, la arena y la sal.",
        "Calentar la mezcla hasta que se funda la sal y luego retirar el hierro con la mano.",
        "Pasar un imán para retirar las limaduras de hierro, agregar agua y filtrar para separar la arena; luego evaporar el agua del filtrado para recuperar la sal.",
        "Agregar agua, destilar primero para separar la arena y luego usar un imán para obtener la sal."
      ],
      correcta: 2,
      explicacion: "El hierro es la única sustancia de la mezcla atraída por un imán, así que se retira primero. La sal se disuelve en agua y la arena no, por lo que al filtrar la arena queda en el papel y la sal pasa al líquido. Finalmente, al evaporar el agua se recupera la sal sólida. La filtración directa no separa sustancias disueltas ni atrae el hierro, y calentar no es un método selectivo correcto para estos tres componentes."
    },
    {
      tema: "materia",
      habilidad: "Explicación de fenómenos · Cambios de estado",
      dificultad: "Fácil",
      texto: "En un día húmedo y caluroso, una persona llena un vaso con agua muy fría y lo deja sobre la mesa. Después de unos minutos, observa pequeñas gotas de agua en la superficie exterior del vaso.",
      pregunta: "¿Qué proceso explica la aparición de esas gotas?",
      opciones: [
        "El agua del interior atraviesa el vidrio y sale por los poros del vaso.",
        "El agua del interior se evapora y sale empujando las gotas hacia afuera.",
        "El agua del vaso se congela y el hielo se pega por fuera del vidrio.",
        "El vapor de agua del aire se condensa al entrar en contacto con la superficie fría del vaso."
      ],
      correcta: 3,
      explicacion: "El vaso contiene agua fría, así que su pared exterior también está fría. El vapor de agua que hay en el aire choca contra esa superficie, pierde energía y pasa de gas a líquido: ese cambio de estado se llama condensación. El vidrio no tiene poros por donde salga el agua, y no hay hielo ni ebullición en este caso."
    },
    {
      tema: "materia",
      habilidad: "Indagación · Análisis de datos",
      dificultad: "Difícil",
      texto: "Un gas se encuentra encerrado en un recipiente con émbolo móvil y se mantiene a temperatura constante. La tabla registra la presión y el volumen del gas en tres mediciones.",
      tabla: {
        encabezados: ["Presión (kPa)", "Volumen (L)"],
        filas: [
          ["100", "2,0"],
          ["200", "1,0"],
          ["400", "0,5"]
        ]
      },
      pregunta: "¿Qué relación muestran los datos y qué volumen ocupará el gas si la presión se aumenta a 500 kPa a la misma temperatura?",
      opciones: [
        "La presión y el volumen son inversamente proporcionales (P × V ≈ 200 kPa·L); a 500 kPa el volumen será 0,4 L.",
        "La presión y el volumen son directamente proporcionales; a 500 kPa el volumen será 2,5 L.",
        "La presión y el volumen son inversamente proporcionales, pero P × V cambia en cada medición; a 500 kPa el volumen será 0,2 L.",
        "No hay relación entre la presión y el volumen; a 500 kPa el volumen será 1,0 L."
      ],
      correcta: 0,
      explicacion: "Al multiplicar presión por volumen en cada medición se obtiene el mismo valor: 100 × 2,0 = 200; 200 × 1,0 = 200; 400 × 0,5 = 200 kPa·L. Cuando la presión aumenta, el volumen disminuye en la misma proporción: es la ley de Boyle (magnitudes inversamente proporcionales a temperatura constante). A 500 kPa, el volumen es 200 kPa·L ÷ 500 kPa = 0,4 L."
    },
    {
      tema: "atomo",
      habilidad: "Uso comprensivo del conocimiento científico · Estructura atómica",
      dificultad: "Fácil",
      texto: "En el laboratorio se estudia un átomo neutro de sodio (Na) que tiene número atómico 11 y número másico 23.",
      pregunta: "¿Cuántos protones, neutrones y electrones tiene ese átomo?",
      opciones: [
        "11 protones, 11 neutrones y 23 electrones.",
        "11 protones, 12 neutrones y 11 electrones.",
        "23 protones, 12 neutrones y 23 electrones.",
        "12 protones, 11 neutrones y 12 electrones."
      ],
      correcta: 1,
      explicacion: "El número atómico (11) indica la cantidad de protones. Como el átomo es neutro, tiene el mismo número de electrones que de protones: 11 electrones. El número másico (23) es la suma de protones y neutrones, así que los neutrones son 23 − 11 = 12."
    },
    {
      tema: "atomo",
      habilidad: "Indagación · Análisis de datos",
      dificultad: "Medio",
      texto: "La tabla muestra la composición de tres partículas diferentes de carbono que se encuentran en la naturaleza.",
      tabla: {
        encabezados: ["Partícula", "Protones", "Neutrones", "Electrones"],
        filas: [
          ["Carbono-12", "6", "6", "6"],
          ["Carbono-13", "6", "7", "6"],
          ["Carbono-14", "6", "8", "6"]
        ]
      },
      pregunta: "¿Cuál afirmación es correcta sobre estas tres partículas?",
      opciones: [
        "Son tres elementos distintos, porque tienen diferente número másico.",
        "Son tres iones del mismo elemento, porque tienen igual número de electrones.",
        "Son isótopos del mismo elemento: tienen igual número de protones y difieren en el número de neutrones.",
        "Son la misma partícula, porque todas tienen 6 electrones y son neutras."
      ],
      correcta: 2,
      explicacion: "Los isótopos son átomos del mismo elemento (igual número atómico, es decir, igual número de protones) que difieren en su número de neutrones y, por tanto, en su número másico. Las tres partículas tienen 6 protones y 6 electrones (son neutras), pero sus neutrones son 6, 7 y 8, respectivamente."
    },
    {
      tema: "atomo",
      habilidad: "Uso comprensivo del conocimiento científico · Configuración electrónica",
      dificultad: "Medio",
      texto: "Un átomo neutro de un elemento químico tiene la configuración electrónica 1s² 2s² 2p⁶ 3s¹.",
      pregunta: "¿Cuántos niveles de energía ocupa y cuántos electrones de valencia tiene?",
      opciones: [
        "1 nivel de energía y 3 electrones de valencia.",
        "3 niveles de energía y 11 electrones de valencia.",
        "2 niveles de energía y 8 electrones de valencia.",
        "3 niveles de energía y 1 electrón de valencia."
      ],
      correcta: 3,
      explicacion: "Los niveles de energía se indican con los números 1, 2 y 3 delante de los orbitales, así que el átomo ocupa tres niveles (en total tiene 2 + 8 + 1 = 11 electrones, como el sodio). Los electrones de valencia son los del último nivel, en este caso el único electrón del orbital 3s: hay 1 electrón de valencia."
    },
    {
      tema: "atomo",
      habilidad: "Explicación de fenómenos · Formación de iones",
      dificultad: "Medio",
      texto: "El magnesio (Mg) tiene número atómico 12 y configuración electrónica 2, 8, 2. El cloro (Cl) tiene número atómico 17 y configuración electrónica 2, 8, 7.",
      pregunta: "¿Qué iones se forman más probablemente cuando estos elementos se combinan y por qué?",
      opciones: [
        "Mg²⁺ y Cl⁻, porque el magnesio pierde 2 electrones y el cloro gana 1, y ambos alcanzan una configuración más estable.",
        "Mg²⁻ y Cl⁺, porque el magnesio gana 2 electrones y el cloro pierde 1.",
        "Mg⁺ y Cl⁻, porque ambos elementos pierden un electrón para igualarse.",
        "Mg²⁺ y Cl²⁻, porque ambos necesitan ganar dos electrones para completar ocho."
      ],
      correcta: 0,
      explicacion: "Los átomos ganan o pierden electrones para alcanzar una configuración electrónica más estable, por lo general con ocho electrones en el último nivel (octeto). El magnesio tiene 2 electrones en su último nivel y le resulta más fácil perderlos: forma Mg²⁺ con configuración 2, 8. El cloro tiene 7 electrones de valencia y necesita 1 para completar ocho: forma Cl⁻ con configuración 2, 8, 8. Las cargas opuestas hacen que los iones se atraigan y formen un compuesto iónico."
    },
    {
      tema: "atomo",
      habilidad: "Explicación de fenómenos · Iones y estructura atómica",
      dificultad: "Difícil",
      texto: "Un catión X²⁺ tiene 18 electrones y su número másico es 40. Se sabe que proviene de un átomo neutro que perdió dos electrones.",
      pregunta: "¿Cuántos protones y neutrones tiene ese átomo?",
      opciones: [
        "18 protones y 22 neutrones.",
        "20 protones y 20 neutrones.",
        "22 protones y 18 neutrones.",
        "18 protones y 20 neutrones."
      ],
      correcta: 1,
      explicacion: "El catión X²⁺ perdió 2 electrones, así que el átomo neutro del que proviene tenía 18 + 2 = 20 electrones; como es neutro, también tiene 20 protones (número atómico 20, como el calcio). El número másico es la suma de protones y neutrones: 40 = 20 + neutrones, de donde neutrones = 40 − 20 = 20."
    },
    {
      tema: "enlaces",
      habilidad: "Uso comprensivo del conocimiento científico · Enlace iónico",
      dificultad: "Fácil",
      texto: "El cloruro de sodio (NaCl) se forma cuando un átomo de sodio cede un electrón a un átomo de cloro y ambos quedan cargados eléctricamente.",
      pregunta: "¿Qué tipo de enlace se forma y por qué el NaCl sólido no conduce la electricidad, pero sí lo hace disuelto en agua?",
      opciones: [
        "Enlace covalente apolar; el agua rompe los enlaces covalentes y libera electrones.",
        "Enlace metálico; los iones quedan fijos en el sólido y se mueven libres en el agua.",
        "Enlace iónico; en el sólido los iones están fijos en una red y no pueden moverse, pero disueltos en agua se separan y pueden transportar carga.",
        "Enlace covalente polar; en el sólido los electrones saltan entre moléculas y en el agua se detienen."
      ],
      correcta: 2,
      explicacion: "La transferencia de un electrón del sodio (metal) al cloro (no metal) produce iones Na⁺ y Cl⁻ que se atraen electrostáticamente: es un enlace iónico. En el estado sólido los iones ocupan posiciones fijas en una red cristalina y no pueden desplazarse, por eso no conduce electricidad. Al disolverse en agua, las moléculas polares del agua separan los iones y estos pueden moverse y transportar carga eléctrica."
    },
    {
      tema: "enlaces",
      habilidad: "Indagación · Análisis de datos",
      dificultad: "Medio",
      texto: "Un laboratorio analiza tres sustancias puras y resume sus propiedades en la tabla. La conductividad eléctrica se probó en estado sólido y también disuelta o fundida.",
      tabla: {
        encabezados: ["Sustancia", "Punto de fusión (°C)", "Conduce electricidad en estado sólido", "Conduce electricidad disuelta o fundida"],
        filas: [
          ["A", "801", "No", "Sí"],
          ["B", "186", "No", "No"],
          ["C", "1085", "Sí", "Sí"]
        ]
      },
      pregunta: "¿Qué tipo de enlace o estructura corresponde mejor a cada sustancia?",
      opciones: [
        "A: metálico; B: iónico; C: covalente molecular.",
        "A: covalente molecular; B: metálico; C: iónico.",
        "A: metálico; B: covalente molecular; C: iónico.",
        "A: iónico; B: covalente molecular; C: metálico."
      ],
      correcta: 3,
      explicacion: "La sustancia A tiene punto de fusión alto y conduce electricidad solo cuando está fundida o disuelta, lo que indica iones que quedan libres al romperse la red: enlace iónico (como la sal). La sustancia B funde a baja temperatura y no conduce electricidad en ningún estado, típico de un sólido covalente molecular (como el azúcar). La sustancia C conduce electricidad incluso en estado sólido y tiene punto de fusión alto, propiedad de los metales con electrones libres."
    },
    {
      tema: "enlaces",
      habilidad: "Explicación de fenómenos · Polaridad",
      dificultad: "Medio",
      texto: "Al mezclar agua con aceite y agitar, se forman gotas de aceite que luego se separan y quedan sobre el agua. Las moléculas de agua son polares y forman puentes de hidrógeno entre sí; las del aceite son apolares.",
      pregunta: "¿Cuál es la mejor explicación de que el agua y el aceite no se mezclen?",
      opciones: [
        "Las fuerzas entre las moléculas polares del agua son más fuertes que las interacciones entre el agua y el aceite apolar, así que las moléculas de agua se atraen entre sí y excluyen al aceite.",
        "El agua y el aceite son ambos apolares, por eso no se atraen entre sí.",
        "Las moléculas de aceite son polares y forman puentes de hidrógeno más fuertes que los del agua.",
        "El agua y el aceite forman un enlace covalente entre ellos, pero la agitación lo rompe."
      ],
      correcta: 0,
      explicacion: "Sustancias polares se disuelven bien en sustancias polares y las apolares en apolares («semejante disuelve a semejante»). El agua es polar y sus moléculas se atraen fuertemente mediante puentes de hidrógeno; el aceite es apolar y no puede formar ese tipo de interacciones con el agua. Como las atracciones agua–agua son más fuertes que las posibles interacciones agua–aceite, las moléculas de aceite se agrupan entre sí y forman una fase separada."
    },
    {
      tema: "enlaces",
      habilidad: "Explicación de fenómenos · Geometría molecular",
      dificultad: "Medio",
      texto: "El metano (CH4) y el agua (H2O) tienen enlaces covalentes polares entre sus átomos. Sin embargo, experimentos con campo eléctrico muestran que la molécula de metano no se orienta, mientras que la de agua sí se orienta.",
      pregunta: "¿Cuál es la mejor explicación de esta diferencia?",
      opciones: [
        "El CH4 es polar porque tiene cuatro enlaces, y el H2O es apolar porque tiene solo dos.",
        "En el CH4 los enlaces están distribuidos de forma tetraédrica y simétrica, así que sus polaridades se cancelan; el H2O tiene forma angular y sus enlaces polares no se cancelan.",
        "El H2O es apolar porque el oxígeno es más electronegativo que el hidrógeno.",
        "Ninguna de las dos moléculas es polar, pero el agua pesa más y por eso se orienta."
      ],
      correcta: 1,
      explicacion: "Que un enlace sea polar no implica que toda la molécula lo sea: depende también de su geometría. El metano tiene cuatro enlaces C–H dispuestos en forma tetraédrica, muy simétrica; los momentos dipolares se cancelan y la molécula resulta apolar. El agua tiene forma angular (no lineal), de modo que los dos enlaces polares O–H no se cancelan y la molécula tiene un momento dipolar neto: es polar y se orienta en un campo eléctrico."
    },
    {
      tema: "enlaces",
      habilidad: "Indagación · Análisis de datos",
      dificultad: "Difícil",
      texto: "La tabla compara la masa molar y el punto de ebullición de cuatro hidruros del grupo 16.",
      tabla: {
        encabezados: ["Hidruro", "Masa molar (g/mol)", "Punto de ebullición (°C)"],
        filas: [
          ["H2O", "18", "100"],
          ["H2S", "34", "-60"],
          ["H2Se", "81", "-41"],
          ["H2Te", "130", "-2"]
        ]
      },
      pregunta: "El H2O tiene la menor masa molar, pero el punto de ebullición más alto. ¿Cuál es la mejor explicación?",
      opciones: [
        "El H2O tiene enlaces covalentes más débiles que los otros hidruros y por eso hierve a mayor temperatura.",
        "El H2O forma enlaces iónicos entre sus moléculas, mientras que los demás forman enlaces covalentes.",
        "El H2O forma puentes de hidrógeno entre sus moléculas, fuerzas intermoleculares más fuertes que las fuerzas dipolo-dipolo y de London de los otros hidruros.",
        "El punto de ebullición depende solo de la masa molar, así que los datos de la tabla son incorrectos."
      ],
      correcta: 2,
      explicacion: "El punto de ebullición depende de la fuerza de las atracciones entre moléculas. El agua puede formar puentes de hidrógeno, que son interacciones intermoleculares más fuertes que las fuerzas dipolo-dipolo o de dispersión de London que predominan en H2S, H2Se y H2Te. Por eso, aunque el agua tiene menor masa molar, necesita más energía para pasar al estado gaseoso y hierve a 100 °C."
    },
    {
      tema: "reacciones",
      habilidad: "Uso comprensivo del conocimiento científico · Tipos de reacciones",
      dificultad: "Fácil",
      texto: "Al encender una vela, la cera (un combustible formado sobre todo por carbono e hidrógeno) reacciona con el oxígeno del aire y produce dióxido de carbono y vapor de agua, con desprendimiento de luz y calor.",
      pregunta: "¿Qué tipo de reacción ocurre y cómo se reconoce?",
      opciones: [
        "Una síntesis, porque se unen dos sustancias para formar la cera.",
        "Una descomposición, porque la cera se separa en sus elementos sin usar oxígeno.",
        "Una reacción endotérmica, porque absorbe calor del entorno para mantener la llama.",
        "Una combustión (oxidación rápida) exotérmica, porque reacciona con oxígeno y libera energía en forma de luz y calor."
      ],
      correcta: 3,
      explicacion: "La combustión es una reacción de oxidación rápida en la que un combustible reacciona con oxígeno y libera energía, generalmente en forma de calor y luz, como ocurre con la vela. Se llama exotérmica porque cede energía al entorno. En una síntesis se combinan sustancias para formar un producto, en una descomposición una sustancia se separa en otras más simples, y una reacción endotérmica absorbe energía."
    },
    {
      tema: "reacciones",
      habilidad: "Uso comprensivo del conocimiento científico · Balanceo de ecuaciones",
      dificultad: "Medio",
      texto: "La combustión completa del metano se representa con la ecuación sin balancear: CH4 + O2 → CO2 + H2O.",
      pregunta: "¿Cuáles son los coeficientes que balancean correctamente la ecuación?",
      opciones: [
        "1, 2, 1 y 2.",
        "1, 1, 1 y 1.",
        "1, 2, 2 y 2.",
        "2, 2, 1 y 2."
      ],
      correcta: 0,
      explicacion: "La ecuación balanceada es CH4 + 2 O2 → CO2 + 2 H2O. Se necesitan 2 moléculas de oxígeno para aportar 4 átomos de oxígeno (2 en CO2 y 2 en 2 H2O), y al colocar 2 H2O se equilibran los 4 átomos de hidrógeno del metano. La ley de conservación de la masa exige el mismo número de átomos de cada elemento en reactivos y productos."
    },
    {
      tema: "reacciones",
      habilidad: "Indagación · Análisis de datos",
      dificultad: "Medio",
      texto: "Al calentar carbonato de calcio (CaCO3) puro, se descompone en óxido de calcio (CaO) y dióxido de carbono (CO2): CaCO3 → CaO + CO2. La tabla muestra los resultados de dos experimentos completos.",
      tabla: {
        encabezados: ["Experimento", "CaCO3 (g)", "CaO (g)", "CO2 (g)"],
        filas: [
          ["1", "100", "56", "44"],
          ["2", "50", "28", "22"]
        ]
      },
      pregunta: "En un tercer experimento se descomponen 250 g de CaCO3 puro y se recogen 110 g de CO2. ¿Cuánto CaO se debe obtener y qué ley se cumple?",
      opciones: [
        "110 g de CaO; se cumple la ley de conservación de la masa.",
        "140 g de CaO; se cumple la ley de conservación de la masa, porque 250 g = 140 g + 110 g.",
        "250 g de CaO; la masa de los productos no cambia respecto al reactivo.",
        "196 g de CaO; se cumple la ley de las proporciones definidas y no se conserva la masa."
      ],
      correcta: 1,
      explicacion: "En los dos primeros experimentos, la masa de CaCO3 es igual a la suma de las masas de CaO y CO2 (100 = 56 + 44; 50 = 28 + 22), lo que confirma la ley de conservación de la masa. En el tercer experimento, la masa de CaO debe ser 250 g − 110 g = 140 g. Además, las proporciones se mantienen: 140/110 es la misma relación que 56/44."
    },
    {
      tema: "reacciones",
      habilidad: "Indagación · Análisis de datos",
      dificultad: "Fácil",
      texto: "La tabla presenta el pH aproximado de varias sustancias de uso cotidiano, medido a la misma temperatura. El pH indica la acidez o basicidad de una disolución.",
      tabla: {
        encabezados: ["Sustancia", "pH"],
        filas: [
          ["Jugo de limón", "2"],
          ["Vinagre", "3"],
          ["Leche", "6"],
          ["Agua pura", "7"],
          ["Bicarbonato de sodio en agua", "9"],
          ["Agua con jabón", "10"]
        ]
      },
      pregunta: "¿Cuál sustancia tiene la mayor concentración de iones H⁺ y cuál la menor?",
      opciones: [
        "El agua con jabón tiene la mayor concentración de H⁺ y el jugo de limón la menor.",
        "El agua pura tiene la mayor concentración de H⁺ y el vinagre la menor.",
        "El jugo de limón (pH 2) tiene la mayor concentración de H⁺ y el agua con jabón (pH 10) la menor.",
        "El bicarbonato de sodio tiene la mayor concentración de H⁺ porque su pH es básico."
      ],
      correcta: 2,
      explicacion: "El pH indica la acidez de una disolución: cuanto menor es el pH, mayor es la concentración de iones H⁺. El jugo de limón tiene el pH más bajo de la tabla (2), así que es el más ácido y tiene más iones H⁺; el agua con jabón tiene el pH más alto (10), es la más básica y tiene la menor concentración de H⁺. El agua pura, con pH 7, es neutra."
    },
    {
      tema: "reacciones",
      habilidad: "Indagación · Cálculos estequiométricos",
      dificultad: "Difícil",
      texto: "El hidrógeno reacciona con el oxígeno para formar agua según la ecuación balanceada: 2 H2 + O2 → 2 H2O. En un recipiente se mezclan 2 g de H2 con 32 g de O2. La tabla muestra las masas molares.",
      tabla: {
        encabezados: ["Sustancia", "Masa disponible (g)", "Masa molar (g/mol)"],
        filas: [
          ["H2", "2", "2"],
          ["O2", "32", "32"],
          ["H2O", "—", "18"]
        ]
      },
      pregunta: "¿Cuál es el reactivo limitante y qué masa máxima de agua se puede formar?",
      opciones: [
        "El O2 es el reactivo limitante y se forman 36 g de H2O.",
        "El O2 es el reactivo limitante y se forman 18 g de H2O.",
        "El H2 es el reactivo limitante y se forman 36 g de H2O.",
        "El H2 es el reactivo limitante y se forman 18 g de H2O."
      ],
      correcta: 3,
      explicacion: "Primero se pasan las masas a moles: 2 g de H2 ÷ 2 g/mol = 1 mol de H2, y 32 g de O2 ÷ 32 g/mol = 1 mol de O2. La ecuación pide 2 mol de H2 por cada 1 mol de O2; para 1 mol de H2 solo se necesita 0,5 mol de O2, así que el O2 está en exceso y el H2 es el reactivo limitante. Un mol de H2 produce un mol de H2O: 1 mol × 18 g/mol = 18 g de agua como máximo. Sobran 0,5 mol de O2 (16 g)."
    },
    {
      tema: "materia",
      habilidad: "Densidad",
      dificultad: "Fácil",
      texto: "En el laboratorio, un estudiante pesa una probeta vacía y obtiene 45 g. Luego vierte en ella 200 mL de un líquido transparente y vuelve a pesar: la probeta con el líquido marca 203 g.",
      pregunta: "¿Cuál es la densidad del líquido?",
      opciones: ["1,02 g/mL", "0,79 g/mL", "0,23 g/mL", "0,025 g/mL"],
      correcta: 1,
      explicacion: "Primero se halla la masa del líquido restando la masa de la probeta: 203 g − 45 g = 158 g. La densidad es masa entre volumen: 158 g ÷ 200 mL = 0,79 g/mL. La opción 1,02 g/mL sale de dividir 203 g entre 200 mL sin descontar la probeta; 0,23 g/mL resulta de dividir 45 g entre 200 mL, y 0,025 g/mL de invertir la operación. Solo 0,79 g/mL usa la masa del líquido y su volumen."
    },
    {
      tema: "materia",
      habilidad: "Cambios de estado",
      dificultad: "Fácil",
      texto: "En un armario cerrado se colocan unas bolitas sólidas de naftalina. Después de varias semanas, las bolitas han disminuido de tamaño y en las paredes frías del armario aparecen cristales, sin que se vea líquido en ningún momento.",
      pregunta: "¿Qué cambio de estado ocurre y cómo se explica?",
      opciones: ["Fusión, porque el sólido pasa a líquido y luego ese líquido se evapora.", "Condensación, porque el vapor de agua del aire se convierte directamente en cristales sólidos.", "Sublimación, porque el sólido pasa directamente a vapor y luego ese vapor se deposita como sólido en las paredes frías.", "Ebullición, porque el sólido se calienta hasta hervir y después se seca en las paredes."],
      correcta: 2,
      explicacion: "La naftalina pasa directamente de sólido a vapor sin pasar por el estado líquido; ese cambio se llama sublimación. Al chocar con las paredes frías, el vapor cambia de gas a sólido mediante la deposición, formando cristales. La fusión y la ebullición implican la aparición de líquido, que aquí no se observa, y la condensación es el paso de gas a líquido, no a sólido."
    },
    {
      tema: "materia",
      habilidad: "Concentración",
      dificultad: "Medio",
      texto: "Para preparar una salmuera, un cocinero disuelve completamente 25 g de sal en 475 g de agua. La masa total de la disolución es la suma de la masa de sal y de agua.",
      pregunta: "¿Cuál es la concentración de la salmuera expresada en porcentaje en masa (% m/m)?",
      opciones: ["5 % m/m", "25 % m/m", "2,5 % m/m", "0,5 % m/m"],
      correcta: 0,
      explicacion: "La masa de la disolución es 25 g + 475 g = 500 g. El porcentaje en masa es (masa de soluto ÷ masa de disolución) × 100 = (25 g ÷ 500 g) × 100 = 5 % m/m. La opción 25 % m/m toma la masa de sal como si fuera el porcentaje; 2,5 % y 0,5 % son errores de posición decimal."
    },
    {
      tema: "materia",
      habilidad: "Densidad",
      dificultad: "Medio",
      texto: "Un taller necesita fabricar una pieza de aluminio cuya masa sea de 270 g. La densidad del aluminio es 2,7 g/cm³.",
      pregunta: "¿Qué volumen debe tener la pieza?",
      opciones: ["729 cm³", "0,01 cm³", "10 cm³", "100 cm³"],
      correcta: 3,
      explicacion: "De la fórmula de densidad, d = m ÷ V, se despeja el volumen: V = m ÷ d = 270 g ÷ 2,7 g/cm³ = 100 cm³. La opción 729 cm³ multiplica masa por densidad; 0,01 cm³ invierte la relación (densidad entre masa), y 10 cm³ es un error de posición decimal."
    },
    {
      tema: "materia",
      habilidad: "Solubilidad",
      dificultad: "Medio",
      texto: "Una botella de gaseosa se abre y se deja destapada al sol. Después de un rato, la bebida tiene menos gas y sabe menos efervescente. El gas disuelto es dióxido de carbono (CO₂).",
      pregunta: "¿Cuál es la mejor explicación de la pérdida de efervescencia de la gaseosa?",
      opciones: ["Al calentarse, el CO₂ reacciona con el agua y se transforma en azúcar.", "Al aumentar la temperatura, la solubilidad del CO₂ en el líquido disminuye y el gas escapa poco a poco a la atmósfera.", "El CO₂ se congela y forma cristales sólidos en el fondo de la botella.", "Al aumentar la temperatura, la solubilidad del CO₂ aumenta y el gas se separa del líquido."],
      correcta: 1,
      explicacion: "La solubilidad de un gas en un líquido disminuye cuando la temperatura aumenta. Al dejar la gaseosa al sol, el CO₂ disuelto se vuelve menos soluble y escapa al ambiente, por eso la bebida pierde efervescencia. El CO₂ no se convierte en azúcar, no se congela en una bebida que está al sol, y afirmar que la solubilidad aumenta contradice lo que ocurre."
    },
    {
      tema: "materia",
      habilidad: "Separación de mezclas",
      dificultad: "Medio",
      texto: "En una destilería artesanal se desea separar una mezcla de alcohol y agua. A presión atmosférica, el alcohol pasa al estado gaseoso alrededor de 78 °C y el agua a 100 °C.",
      pregunta: "¿Qué procedimiento permite separar mejor ambos líquidos y por qué?",
      opciones: ["Filtrar la mezcla con papel, porque el alcohol es líquido y el agua queda atrapada en el papel.", "Usar un imán, porque el alcohol y el agua tienen propiedades magnéticas diferentes.", "Calentar la mezcla y destilar: el alcohol, que se evapora primero, se condensa y se recoge aparte, mientras el agua queda en el recipiente.", "Evaporar toda la mezcla hasta sequedad y recoger juntos los vapores, porque así se separan los dos componentes."],
      correcta: 2,
      explicacion: "El alcohol y el agua son líquidos miscibles, es decir, forman una mezcla homogénea, así que la filtración no los separa. La destilación aprovecha la diferencia de puntos de ebullición: al calentar, el alcohol se evapora primero, se conduce a un condensador y se recoge como líquido aparte. Un imán no separa estos líquidos, y recoger juntos los vapores no logra separarlos."
    },
    {
      tema: "materia",
      habilidad: "Flotabilidad y densidad",
      dificultad: "Difícil",
      texto: "Un bloque de madera de masa 72 g ocupa un volumen de 80 cm³ y se coloca con cuidado sobre el agua. La densidad del agua es 1,0 g/cm³ y el bloque flota en equilibrio.",
      pregunta: "¿Cuál es la densidad del bloque y qué porcentaje de su volumen queda sumergido?",
      opciones: ["0,90 g/cm³ y queda sumergido el 10 % de su volumen.", "1,11 g/cm³ y queda sumergido el 90 % de su volumen.", "0,90 g/cm³ y queda sumergido el 100 % de su volumen.", "0,90 g/cm³ y queda sumergido el 90 % de su volumen."],
      correcta: 3,
      explicacion: "La densidad del bloque es 72 g ÷ 80 cm³ = 0,90 g/cm³. Como es menor que la del agua, el bloque flota y la fracción de su volumen que queda sumergida es igual al cociente entre su densidad y la del líquido: 0,90 ÷ 1,0 = 0,90, es decir, el 90 % sumergido; el 10 % restante sobresale del agua. La opción 1,11 g/cm³ invierte la división (80 ÷ 72), la del 10 % confunde la parte que sobresale con la sumergida, y no puede quedar 100 % sumergido si su densidad es menor que la del agua."
    },
    {
      tema: "materia",
      habilidad: "Concentración y densidad",
      dificultad: "Difícil",
      texto: "El frasco de un reactivo indica: «disolución de cloruro de sodio al 20 % m/m, densidad 1,2 g/mL». Un estudiante mide 50 mL de esa disolución.",
      pregunta: "¿Qué masa de cloruro de sodio contiene la porción medida?",
      opciones: ["10 g", "12 g", "60 g", "24 g"],
      correcta: 1,
      explicacion: "Primero se calcula la masa de la porción de disolución: m = densidad × volumen = 1,2 g/mL × 50 mL = 60 g. Como la concentración es 20 % m/m, el soluto es el 20 % de esa masa: 60 g × 0,20 = 12 g de cloruro de sodio. La opción 10 g ignora la densidad y toma 50 mL como si fueran 50 g; 60 g es la masa total de la disolución, no del soluto; y 24 g duplica el resultado."
    },
    {
      tema: "atomo",
      habilidad: "Modelos atómicos",
      dificultad: "Fácil",
      texto: "En el experimento de Rutherford, se dispararon partículas alfa contra una lámina muy delgada de oro. La mayoría de las partículas la atravesaba casi sin desviarse, pero unas pocas se desviaban mucho o rebotaban.",
      pregunta: "¿Qué conclusión sacó Rutherford de este resultado?",
      opciones: ["Que el átomo es una esfera maciza de carga positiva con electrones incrustados por todas partes.", "Que los electrones ocupan casi todo el volumen del átomo y tienen carga positiva.", "Que el átomo está formado en su mayor parte por espacio vacío y tiene un núcleo muy pequeño, denso y con carga positiva.", "Que la lámina de oro estaba formada por moléculas unidas mediante puentes de hidrógeno."],
      correcta: 2,
      explicacion: "Si la mayoría de las partículas alfa atraviesa la lámina sin desviarse, el átomo debe estar constituido en gran parte por espacio vacío. Las pocas que se desvían mucho o rebotan lo hacen al acercarse a una zona muy pequeña, densa y de carga positiva: el núcleo. La esfera maciza con electrones incrustados corresponde al modelo anterior de Thomson, los electrones tienen carga negativa y los puentes de hidrógeno no explican la dispersión de partículas alfa."
    },
    {
      tema: "atomo",
      habilidad: "Iones",
      dificultad: "Fácil",
      texto: "El flúor tiene número atómico 9. En algunas cremas dentales se usa el ion fluoruro (F⁻), que se forma cuando un átomo neutro de flúor gana un electrón.",
      pregunta: "¿Cuántos protones y electrones tiene el ion F⁻?",
      opciones: ["9 protones y 10 electrones.", "9 protones y 8 electrones.", "10 protones y 9 electrones.", "8 protones y 9 electrones."],
      correcta: 0,
      explicacion: "El número atómico 9 indica que el flúor tiene 9 protones, y ganar o perder electrones no cambia los protones. Un átomo neutro de flúor tiene 9 electrones; al ganar un electrón para formar F⁻ queda con 9 + 1 = 10 electrones. Así, la carga neta es 9 − 10 = −1. La opción con 8 electrones correspondería a perder un electrón (F⁺), no a ganarlo, y las otras intercambian protones y electrones."
    },
    {
      tema: "atomo",
      habilidad: "Masa atómica promedio",
      dificultad: "Medio",
      texto: "El neón natural está formado por dos isótopos: el neón-20, con 90 % de abundancia, y el neón-22, con 10 %. La masa atómica promedio se calcula como el promedio ponderado de las masas de sus isótopos.",
      pregunta: "¿Cuál es la masa atómica promedio del neón?",
      opciones: ["21,0 u", "22,0 u", "20,0 u", "20,2 u"],
      correcta: 3,
      explicacion: "Se multiplica la masa de cada isótopo por su abundancia expresada como fracción y se suman los resultados: (20 u × 0,90) + (22 u × 0,10) = 18,0 u + 2,2 u = 20,2 u. La opción 21,0 u es el promedio simple de 20 y 22, sin tener en cuenta la abundancia; 22,0 u es la masa del isótopo menos abundante, y 20,0 u es solo la masa del isótopo más abundante."
    },
    {
      tema: "atomo",
      habilidad: "Configuración electrónica",
      dificultad: "Medio",
      texto: "El calcio tiene número atómico 20. Un átomo neutro de calcio se representa mediante su configuración electrónica por niveles y subniveles.",
      pregunta: "¿Cuál es la configuración electrónica correcta del calcio y cuántos electrones de valencia tiene?",
      opciones: ["1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹ y 1 electrón de valencia.", "1s² 2s² 2p⁶ 3s² 3p⁶ 4s² y 2 electrones de valencia.", "1s² 2s² 2p⁶ 3s² 3p⁴ y 4 electrones de valencia.", "1s² 2s² 2p⁶ 3s² 3p⁶ 3d² y 2 electrones de valencia."],
      correcta: 1,
      explicacion: "Al distribuir 20 electrones según el orden de energía creciente se llenan 1s², 2s², 2p⁶, 3s², 3p⁶ y quedan 2 electrones en el orbital 4s: 1s² 2s² 2p⁶ 3s² 3p⁶ 4s². Los electrones de valencia son los del nivel más externo (n = 4), es decir, 2. La opción con 4s¹ y 1 electrón corresponde al potasio (19 electrones); la de 3p⁴ suma solo 16 electrones (azufre), y la de 3d² es incorrecta porque el subnivel 3d se llena después del 4s."
    },
    {
      tema: "atomo",
      habilidad: "Modelo de Bohr",
      dificultad: "Medio",
      texto: "Cuando se acerca una llama o una descarga eléctrica a una muestra de sal de sodio, la muestra emite una luz amarilla muy característica. Según el modelo de Bohr, los electrones absorben energía y saltan a niveles superiores.",
      pregunta: "¿Cómo se explica la emisión de esa luz?",
      opciones: ["Los electrones escapan del átomo y chocan entre sí en el aire, produciendo chispas amarillas.", "El núcleo se rompe y libera protones que emiten luz amarilla al moverse.", "Los electrones excitados regresan a niveles de menor energía y liberan la diferencia de energía en forma de radiación luminosa.", "Los electrones ganan energía y se quedan para siempre en el nivel más alto, emitiendo luz de forma continua."],
      correcta: 2,
      explicacion: "En el modelo de Bohr, los electrones solo pueden ocupar niveles de energía definidos. Al absorber energía (por la llama o la descarga) saltan a un nivel superior; como ese estado es inestable, regresan a un nivel de menor energía y emiten la diferencia de energía como un fotón de luz. En el sodio, esa radiación corresponde a una luz amarilla característica. No se rompe el núcleo ni los electrones escapan, y un electrón que permanece en el nivel alto no emite luz de manera continua."
    },
    {
      tema: "atomo",
      habilidad: "Electrones de valencia",
      dificultad: "Medio",
      texto: "El selenio (Se) es un elemento no metálico que tiene número atómico 34 y se encuentra en el periodo 4 de la tabla periódica. Un estudiante debe determinar cuántos electrones de valencia tiene un átomo neutro de selenio.",
      pregunta: "¿Cuántos electrones de valencia tiene un átomo neutro de selenio?",
      opciones: ["6", "4", "16", "8"],
      correcta: 0,
      explicacion: "El átomo neutro de selenio tiene 34 electrones. Al distribuirlos por niveles se obtiene 2, 8, 18 y 6 electrones, respectivamente, y la suma es 2 + 8 + 18 + 6 = 34. Los electrones de valencia son los del último nivel, que aporta 6 electrones (por eso el selenio pertenece al grupo 16). La opción 4 confunde el número de periodo con los electrones de valencia; 16 corresponde al grupo y no a los electrones del último nivel; 8 es el número máximo de electrones de un nivel completo, pero el nivel 4 del selenio está incompleto."
    },
    {
      tema: "atomo",
      habilidad: "Isótopos y abundancia",
      dificultad: "Difícil",
      texto: "La masa atómica promedio del cloro natural es 35,5 u. El cloro está formado únicamente por los isótopos cloro-35 y cloro-37, cuyas masas se toman como 35 u y 37 u, respectivamente.",
      pregunta: "¿Cuál es la abundancia porcentual aproximada de cada isótopo?",
      opciones: ["20 % de cloro-35 y 80 % de cloro-37.", "50 % de cloro-35 y 50 % de cloro-37.", "25 % de cloro-35 y 75 % de cloro-37.", "75 % de cloro-35 y 25 % de cloro-37."],
      correcta: 3,
      explicacion: "Sea x la fracción de abundancia del cloro-35; entonces la del cloro-37 es (1 − x). El promedio ponderado es 35x + 37(1 − x) = 35,5. Al resolver: 37 − 2x = 35,5, de donde 2x = 1,5 y x = 0,75. Así, el cloro-35 tiene 75 % de abundancia y el cloro-37 tiene 25 %. Se comprueba: 35 × 0,75 + 37 × 0,25 = 26,25 + 9,25 = 35,5 u. Si ambas abundancias fueran 50 %, la masa promedio sería 36 u; como 35,5 está más cerca de 35, debe predominar el cloro-35."
    },
    {
      tema: "atomo",
      habilidad: "Mol y número de Avogadro",
      dificultad: "Difícil",
      texto: "Se tienen 128 g de cobre puro (Cu). La masa molar del cobre es 64 g/mol y el número de Avogadro se aproxima a 6,0 × 10²³ partículas/mol.",
      pregunta: "¿Cuántos moles y cuántos átomos de cobre hay en la muestra?",
      opciones: ["0,5 mol y 3,0 × 10²³ átomos.", "2 mol y 1,2 × 10²⁴ átomos.", "2 mol y 6,0 × 10²³ átomos.", "128 mol y 7,7 × 10²⁵ átomos."],
      correcta: 1,
      explicacion: "Los moles se obtienen dividiendo la masa entre la masa molar: 128 g ÷ 64 g/mol = 2 mol. Cada mol contiene 6,0 × 10²³ átomos, así que en 2 mol hay 2 × 6,0 × 10²³ = 12,0 × 10²³ = 1,2 × 10²⁴ átomos. La opción 0,5 mol invierte la división (64 ÷ 128); la de 2 mol con 6,0 × 10²³ átomos olvida multiplicar por los 2 mol; y la de 128 mol confunde la masa en gramos con la cantidad de moles."
    },
    {
      tema: "enlaces",
      habilidad: "Enlace covalente",
      dificultad: "Fácil",
      texto: "El nitrógeno molecular (N₂) es el componente principal del aire y reacciona muy poco con otras sustancias a temperatura ambiente. En su molécula, cada átomo de nitrógeno comparte tres pares de electrones con el otro.",
      pregunta: "¿Qué tipo de enlace une a los dos átomos de nitrógeno y por qué la molécula es tan poco reactiva?",
      opciones: ["Un enlace iónico, porque un átomo cede tres electrones al otro y la atracción electrostática es muy fuerte.", "Un enlace covalente triple, que es muy fuerte y difícil de romper, por eso la molécula es poco reactiva.", "Un enlace metálico, porque los electrones se mueven libremente entre los dos núcleos.", "Un enlace covalente sencillo, porque cada átomo solo comparte un par de electrones."],
      correcta: 1,
      explicacion: "Cuando dos átomos no metálicos comparten electrones se forma un enlace covalente; si comparten tres pares, como en el N₂, el enlace es covalente triple. Este enlace es muy fuerte y se necesita mucha energía para romperlo, lo que explica la baja reactividad del nitrógeno a temperatura ambiente. No hay transferencia de electrones entre un metal y un no metal (iónico), ni electrones libres característicos del enlace metálico, y el texto indica tres pares compartidos, no uno."
    },
    {
      tema: "enlaces",
      habilidad: "Enlace metálico",
      dificultad: "Fácil",
      texto: "Los cables eléctricos de las instalaciones domésticas suelen fabricarse de cobre, un metal que conduce muy bien la electricidad y puede estirarse formando hilos delgados.",
      pregunta: "¿Qué característica del enlace metálico explica que el cobre conduzca la corriente eléctrica?",
      opciones: ["Que los electrones están transferidos por completo a un solo átomo, formando iones positivos aislados.", "Que los átomos comparten pares de electrones en moléculas discretas que no pueden moverse.", "Que los iones negativos de cobre se desplazan libremente por todo el cable.", "Que los electrones de valencia se comparten entre todos los átomos y forman una nube de electrones libres que puede moverse por el metal."],
      correcta: 3,
      explicacion: "En un metal, los átomos pierden parte de sus electrones de valencia y forman cationes ordenados en una red, rodeados por una nube de electrones deslocalizados que se mueven por todo el sólido. Esa movilidad de los electrones libres permite transportar la corriente eléctrica y también explica la maleabilidad del cobre. No se forman moléculas discretas ni iones negativos de cobre, y la transferencia completa de electrones entre átomos aislados corresponde más bien a un enlace iónico."
    },
    {
      tema: "enlaces",
      habilidad: "Polaridad del enlace",
      dificultad: "Medio",
      texto: "La polaridad de un enlace covalente depende de la diferencia de electronegatividad entre los átomos que lo forman. Se tienen los valores aproximados: H = 2,1; F = 4,0; Cl = 3,0; Br = 2,8; I = 2,5.",
      pregunta: "¿Cuál de los siguientes enlaces H–X presenta la mayor polaridad?",
      opciones: ["H–F", "H–Cl", "H–Br", "H–I"],
      correcta: 0,
      explicacion: "La polaridad aumenta con la diferencia de electronegatividad entre los dos átomos. Para cada enlace: H–F tiene 4,0 − 2,1 = 1,9; H–Cl tiene 3,0 − 2,1 = 0,9; H–Br tiene 2,8 − 2,1 = 0,7; H–I tiene 2,5 − 2,1 = 0,4. La mayor diferencia corresponde a H–F, así que es el enlace más polar y el que presenta la mayor separación de carga."
    },
    {
      tema: "enlaces",
      habilidad: "Geometría molecular",
      dificultad: "Medio",
      texto: "El amoníaco (NH₃) es una molécula formada por un átomo de nitrógeno y tres átomos de hidrógeno. El nitrógeno tiene cinco electrones de valencia y forma tres enlaces covalentes simples, uno con cada hidrógeno.",
      pregunta: "¿Cuántos pares de electrones libres tiene el nitrógeno en el NH₃ y qué forma tiene la molécula?",
      opciones: ["Dos pares libres y forma lineal.", "Cero pares libres y forma tetraédrica.", "Un par libre y forma de pirámide trigonal.", "Un par libre y forma lineal."],
      correcta: 2,
      explicacion: "El nitrógeno aporta 5 electrones de valencia: 3 se usan para formar un enlace simple con cada hidrógeno y los 2 restantes forman un par libre. Por eso hay 1 par libre. Los tres enlaces y el par libre se distribuyen alrededor del nitrógeno, y la repulsión del par libre empuja los hidrógenos hacia abajo, dando una forma de pirámide trigonal (no lineal). La forma tetraédrica corresponde al metano, que no tiene pares libres, y no puede haber dos pares libres porque solo quedarían 4 electrones para tres enlaces."
    },
    {
      tema: "enlaces",
      habilidad: "Solubilidad y polaridad",
      dificultad: "Medio",
      texto: "En el laboratorio se desea disolver cristales de yodo (I₂) para preparar una disolución. Se dispone de agua (disolvente polar) y de tetracloruro de carbono, CCl₄ (disolvente apolar). El yodo es una molécula apolar.",
      pregunta: "¿En cuál disolvente se disuelve mejor el yodo y por qué?",
      opciones: ["En el agua, porque el agua disuelve por igual a todas las sustancias polares y apolares.", "En el tetracloruro de carbono, porque las moléculas apolares de yodo se atraen mejor con un disolvente apolar (semejante disuelve a semejante).", "En el agua, porque el yodo forma puentes de hidrógeno muy fuertes con las moléculas de agua.", "En el tetracloruro de carbono, porque ocurre una reacción química que transforma el yodo en iones."],
      correcta: 1,
      explicacion: "Las sustancias apolares se disuelven mejor en disolventes apolares, porque las fuerzas de dispersión entre moléculas semejantes favorecen la mezcla. El I₂ es apolar y el CCl₄ también, así que el yodo se disuelve bien en él; el agua es polar y sus moléculas se atraen entre sí con más fuerza que con el yodo apolar, por lo que el I₂ es muy poco soluble en agua. El yodo no forma puentes de hidrógeno con el agua y su disolución en CCl₄ es un proceso físico, no una reacción que lo convierta en iones."
    },
    {
      tema: "enlaces",
      habilidad: "Sólidos covalentes",
      dificultad: "Difícil",
      texto: "El diamante y el grafito están formados solo por átomos de carbono. En el diamante, cada carbono se une a cuatro vecinos mediante enlaces covalentes en una red tridimensional; en el grafito, los átomos forman láminas de anillos unidos por enlaces covalentes, y las láminas se mantienen juntas por fuerzas débiles.",
      pregunta: "¿Cuál explicación justifica que el diamante sea extremadamente duro y que el grafito se deshaga con facilidad al escribir?",
      opciones: ["En el diamante hay que romper una red covalente tridimensional muy fuerte para deformarlo; en el grafito las láminas solo se separan rompiendo fuerzas débiles entre ellas.", "El diamante tiene enlaces iónicos muy fuertes, mientras que el grafito tiene enlaces metálicos que lo hacen blando.", "Los átomos de carbono del grafito tienen menor masa que los del diamante, por eso se separan con facilidad.", "El grafito es un gas a temperatura ambiente y por eso deja marca en el papel."],
      correcta: 0,
      explicacion: "En el diamante, todos los enlaces covalentes C–C forman una red tridimensional continua; para rayar, deformar o fundir el diamante habría que romper muchos enlaces covalentes fuertes, por eso es tan duro. En el grafito, dentro de cada lámina también hay enlaces covalentes fuertes, pero entre láminas solo hay fuerzas débiles: al escribir, las láminas se deslizan y se separan con facilidad. Ambos son formas del mismo elemento, así que sus átomos tienen la misma masa; el grafito es un sólido, no un gas, y el diamante no tiene enlaces iónicos."
    },
    {
      tema: "enlaces",
      habilidad: "Ionización en agua",
      dificultad: "Difícil",
      texto: "El cloruro de hidrógeno puro (HCl) es un gas covalente polar a temperatura ambiente. Si se enfría y licúa sin agua, no conduce la electricidad; en cambio, cuando se disuelve en agua, la disolución conduce la corriente.",
      pregunta: "¿Por qué el HCl puro no conduce electricidad y su disolución acuosa sí?",
      opciones: ["El HCl líquido puro tiene iones H⁺ y Cl⁻ que no se mueven porque están congelados, y al disolverse se descongelan.", "El agua aporta electrones libres que transportan la corriente, y por eso conduce aunque el HCl no se separe.", "En el HCl puro las moléculas son neutras y no hay iones libres; al disolverse en agua, las moléculas se ionizan en H⁺ y Cl⁻, que pueden moverse y transportar carga.", "El HCl se transforma en un metal al disolverse, y los metales son los únicos que conducen electricidad."],
      correcta: 2,
      explicacion: "Para conducir electricidad debe haber partículas cargadas que puedan moverse. El HCl puro está formado por moléculas neutras, sin iones libres, así que no conduce electricidad. Al disolverse en agua, un disolvente polar que estabiliza los iones, el HCl se ioniza y produce H⁺ (en realidad H₃O⁺) y Cl⁻, que quedan libres para moverse y transportar la carga. El agua no aporta electrones libres (eso ocurre en los metales), no hay congelamiento ni formación de un metal, y el HCl sigue siendo un compuesto molecular disuelto."
    },
    {
      tema: "reacciones",
      habilidad: "Tipos de reacción",
      dificultad: "Fácil",
      texto: "Al calentar una mezcla de limaduras de hierro y polvo de azufre en un tubo de ensayo, se forma una sustancia negra y quebradiza, el sulfuro de hierro (FeS), según la ecuación: Fe + S → FeS.",
      pregunta: "¿Qué tipo de reacción se representa?",
      opciones: ["Descomposición, porque una sustancia se divide en dos elementos.", "Doble desplazamiento, porque dos compuestos intercambian sus componentes.", "Combustión incompleta, porque el azufre se quema y produce dióxido de carbono.", "Síntesis o combinación, porque dos elementos se unen para formar un solo compuesto."],
      correcta: 3,
      explicacion: "En la ecuación Fe + S → FeS dos reactivos (dos elementos) se combinan para formar un único producto, por lo que es una reacción de síntesis o combinación. No es una descomposición, que sería la reacción inversa (FeS → Fe + S); tampoco es doble desplazamiento, porque este requiere dos compuestos que intercambian partes, ni combustión, porque no hay oxígeno ni se forma dióxido de carbono."
    },
    {
      tema: "reacciones",
      habilidad: "pH",
      dificultad: "Fácil",
      texto: "Un estudiante mide la concentración de iones hidrógeno de una disolución acuosa y obtiene [H⁺] = 1,0 × 10⁻³ mol/L a 25 °C. Recuerda que pH = −log[H⁺].",
      pregunta: "¿Cuál es el pH de la disolución y su carácter ácido o básico?",
      opciones: ["pH = 3 y la disolución es ácida.", "pH = 3 y la disolución es básica.", "pH = 11 y la disolución es básica.", "pH = −3 y la disolución es ácida."],
      correcta: 0,
      explicacion: "Al aplicar la definición: pH = −log(1,0 × 10⁻³) = 3. A 25 °C, una disolución con pH menor que 7 es ácida, igual a 7 es neutra y mayor que 7 es básica; por eso pH 3 corresponde a una disolución ácida. El valor 11 sería el pOH o el pH de una base con [OH⁻] = 10⁻³ mol/L, y −3 resulta de un error de signo al calcular el logaritmo."
    },
    {
      tema: "reacciones",
      habilidad: "Balanceo de ecuaciones",
      dificultad: "Medio",
      texto: "La ecuación que representa la formación de óxido de hierro(III) a partir de hierro y oxígeno es: Fe + O2 → Fe2O3. Aún no está balanceada.",
      pregunta: "¿Cuáles son los coeficientes que la balancean correctamente, en el orden Fe, O2, Fe2O3?",
      opciones: ["1, 1 y 1", "2, 3 y 1", "4, 3 y 2", "3, 2 y 3"],
      correcta: 2,
      explicacion: "La ecuación balanceada es 4 Fe + 3 O2 → 2 Fe2O3. Se busca el mínimo común múltiplo de oxígenos: el O2 aporta 2 átomos por molécula y el Fe2O3 contiene 3, así que 3 O2 aportan 6 átomos de oxígeno y 2 Fe2O3 contienen 6 átomos de oxígeno. Esos 2 Fe2O3 requieren 4 átomos de hierro, por lo que se necesitan 4 Fe. Comprobación: Fe 4 = 4 y O 6 = 6. Con 1, 1 y 1 o con 2, 3 y 1 no se conserva la cantidad de oxígeno, y 3, 2 y 3 tampoco conserva ningún elemento."
    },
    {
      tema: "reacciones",
      habilidad: "Estequiometría",
      dificultad: "Medio",
      texto: "El aluminio reacciona con ácido clorhídrico para producir cloruro de aluminio e hidrógeno gaseoso, según la ecuación balanceada: 2 Al + 6 HCl → 2 AlCl3 + 3 H2. Se hacen reaccionar 5,4 g de aluminio con exceso de ácido. Masas molares: Al = 27 g/mol; H2 = 2 g/mol.",
      pregunta: "¿Qué masa de hidrógeno se produce?",
      opciones: ["0,3 g", "0,6 g", "1,2 g", "16,2 g"],
      correcta: 1,
      explicacion: "Primero se convierten los gramos de aluminio a moles: 5,4 g ÷ 27 g/mol = 0,2 mol de Al. La ecuación indica que 2 mol de Al producen 3 mol de H2, es decir, la relación es 3/2 = 1,5 mol de H2 por cada mol de Al: 0,2 mol × 1,5 = 0,3 mol de H2. Como la masa molar del H2 es 2 g/mol, la masa es 0,3 mol × 2 g/mol = 0,6 g. La opción 0,3 g confunde los moles con los gramos; 1,2 g duplica el resultado, y 16,2 g multiplica directamente 5,4 g por 3 sin usar las masas molares."
    },
    {
      tema: "reacciones",
      habilidad: "Neutralización",
      dificultad: "Medio",
      texto: "En una valoración, un estudiante agrega gota a gota una disolución de hidróxido de sodio (NaOH) 0,10 mol/L a 20 mL de ácido clorhídrico (HCl) 0,20 mol/L hasta que la mezcla se neutraliza por completo. La reacción es: HCl + NaOH → NaCl + H2O.",
      pregunta: "¿Qué volumen de NaOH se necesitó?",
      opciones: ["10 mL", "20 mL", "80 mL", "40 mL"],
      correcta: 3,
      explicacion: "Los moles de HCl son: 0,20 mol/L × 0,020 L = 0,004 mol. La ecuación muestra que 1 mol de HCl reacciona con 1 mol de NaOH, así que se necesitan 0,004 mol de NaOH. Como la disolución de NaOH tiene concentración 0,10 mol/L, el volumen es 0,004 mol ÷ 0,10 mol/L = 0,040 L = 40 mL. Otra forma de verlo: el NaOH está a la mitad de concentración que el HCl, por lo que necesita el doble de volumen (20 mL × 2 = 40 mL). Las opciones 10 mL y 20 mL no igualan los moles de reactivos, y 80 mL añadiría el doble de NaOH necesario."
    },
    {
      tema: "reacciones",
      habilidad: "Reactivo limitante",
      dificultad: "Difícil",
      texto: "En el proceso Haber-Bosch se produce amoníaco según la ecuación balanceada: N2 + 3 H2 → 2 NH3. En un recipiente se mezclan 28 g de nitrógeno (N2) con 3 g de hidrógeno (H2). Masas molares: N2 = 28 g/mol; H2 = 2 g/mol; NH3 = 17 g/mol.",
      pregunta: "Si la reacción se aprovecha al máximo, ¿qué sustancia se agota primero y cuántos gramos de NH3 llegan a formarse?",
      opciones: ["Se agota primero el H2 y se forman 17 g de NH3.", "Se agota primero el N2 y se forman 34 g de NH3.", "Se agota primero el H2 y se forman 34 g de NH3.", "Se agota primero el N2 y se forman 17 g de NH3."],
      correcta: 0,
      explicacion: "Se pasan las masas a moles: 28 g de N2 ÷ 28 g/mol = 1 mol de N2, y 3 g de H2 ÷ 2 g/mol = 1,5 mol de H2. La ecuación pide 3 mol de H2 por cada mol de N2; para consumir todo el N2 harían falta 3 mol de H2 (6 g), pero solo hay 1,5 mol, así que el H2 es el reactivo limitante y el N2 queda en exceso. A partir de 1,5 mol de H2 se obtiene 1,5 mol × (2 mol NH3 ÷ 3 mol H2) = 1,0 mol de NH3, que equivale a 1,0 mol × 17 g/mol = 17 g. Las opciones que dan 34 g suponen consumir todo el N2, lo cual es imposible con solo 3 g de H2."
    },
    {
      tema: "reacciones",
      habilidad: "Escala de pH",
      dificultad: "Difícil",
      texto: "A 25 °C, dos disoluciones acuosas tienen pH 2 y pH 5, respectivamente. El pH se define como pH = −log[H⁺].",
      pregunta: "¿Cuántas veces es mayor la concentración de iones H⁺ en la disolución de pH 2 que en la de pH 5?",
      opciones: ["3 veces", "30 veces", "1000 veces", "100 veces"],
      correcta: 2,
      explicacion: "De la definición de pH se obtiene [H⁺] = 10^(−pH). Para pH 2: [H⁺] = 1,0 × 10⁻² mol/L; para pH 5: [H⁺] = 1,0 × 10⁻⁵ mol/L. La razón es (1,0 × 10⁻²) ÷ (1,0 × 10⁻⁵) = 10³ = 1000. Cada unidad de pH representa un factor de 10 en la concentración de H⁺, así que una diferencia de 3 unidades (5 − 2 = 3) corresponde a 10³ = 1000 veces. La opción 3 veces confunde la diferencia de pH con el factor de concentración; 30 y 100 no corresponden a una diferencia de tres unidades en escala logarítmica."
    }
  ],

  "colombia/saber11/ciencia-tecnologia-sociedad": [
    {
      tema: "cts",
      habilidad: "Uso comprensivo del conocimiento científico · Transgénicos",
      dificultad: "Fácil",
      texto: "Un grupo de agricultores siembra maíz modificado genéticamente para que produzca una proteína que mata a una plaga de insectos. Una norma exige dejar una franja de maíz no modificado alrededor del cultivo. En la franja sobreviven insectos sensibles a la proteína, que se cruzan con los pocos insectos resistentes que aparecen en el cultivo modificado.",
      pregunta: "¿Cuál es el propósito principal de dejar la franja de maíz no modificado?",
      opciones: ["Reducir la aparición de plagas resistentes, porque los insectos sensibles que sobreviven allí se cruzan con los resistentes.", "Aumentar la cantidad de proteína insecticida que produce el maíz modificado.", "Evitar que el polen del maíz modificado llegue a los cultivos vecinos.", "Servir de abono para que el maíz modificado crezca más rápido."],
      correcta: 0,
      explicacion: "La franja de maíz no modificado actúa como refugio de insectos sensibles. Cuando estos se cruzan con los pocos insectos resistentes que sobreviven en el cultivo modificado, la descendencia pierde o diluye la resistencia, y esta tarda más en extenderse por toda la plaga. La franja no aumenta la proteína del maíz, no impide el transporte de polen y no funciona como abono."
    },
    {
      tema: "cts",
      habilidad: "Indagación · Análisis de datos",
      dificultad: "Medio",
      texto: "Para planear una campaña ambiental, el gobierno escolar pesó durante una semana los residuos que se producen en el descanso. La tabla muestra los resultados y el manejo recomendado para cada tipo de residuo.",
      tabla: {
        encabezados: ["Tipo de residuo", "Cantidad (kg)", "Manejo recomendado"],
        filas: [
          ["Restos de fruta y comida", "18", "Compostaje"],
          ["Papel y cartón limpios", "12", "Reciclaje"],
          ["Botellas plásticas", "6", "Reciclaje"],
          ["Servilletas usadas y mezclas", "14", "Relleno sanitario"],
          ["Total", "50", "—"]
        ]
      },
      pregunta: "Si se aprovechan todos los residuos que se pueden reciclar o compostar, ¿cuántos kilogramos por semana dejarían de enviarse al relleno sanitario?",
      opciones: ["14 kg", "30 kg", "36 kg", "50 kg"],
      correcta: 2,
      explicacion: "Los residuos que se pueden aprovechar son los restos de fruta y comida (18 kg, compostaje) y el papel, el cartón y las botellas plásticas (12 kg + 6 kg = 18 kg, reciclaje). En total: 18 + 12 + 6 = 36 kg por semana. Los 14 kg de servilletas usadas y mezclas no se pueden aprovechar con esos manejos y seguirían yendo al relleno sanitario. La opción 30 kg no corresponde a la suma de los residuos aprovechables y 50 kg es el total de residuos producidos."
    },
    {
      tema: "cts",
      habilidad: "Explicación de fenómenos · Deforestación",
      dificultad: "Medio",
      texto: "En una cuenca, una comunidad taló un bosque ubicado en la orilla de un río para ampliar la ganadería. Un año después, el río llevaba menos agua en la época seca y, en la época de lluvias, las crecientes arrastraban más suelo hacia la parte baja.",
      pregunta: "¿Cuál es la mejor explicación de lo que ocurrió en la cuenca?",
      opciones: ["La ganadería hizo que el agua del río se evaporara más rápido y por eso el nivel bajó en la época seca.", "Al quitar los árboles, el suelo perdió raíces que lo sostenían y el bosque dejó de retener agua; así, llegó más sedimento al río en las lluvias y quedó menos agua almacenada para la época seca.", "Antes de la tala, los árboles absorbían todo el suelo de la orilla y por eso el río no arrastraba sedimentos.", "La tala cambió el nacimiento del río, que ahora brota en la parte baja de la cuenca."],
      correcta: 1,
      explicacion: "Las raíces de los árboles sujetan el suelo y el bosque ayuda a infiltrar y retener agua. Al talarlo, la lluvia golpea directamente el suelo, se pierde la capacidad de retener agua y las crecientes arrastran más sedimentos. Por eso el río lleva más sedimento en las lluvias y menos agua almacenada en la época seca. El texto no habla de evaporación causada por la ganadería ni de un cambio en el nacimiento del río."
    },
    {
      tema: "cts",
      habilidad: "Uso comprensivo del conocimiento científico · Efecto invernadero",
      dificultad: "Medio",
      texto: "Una alcaldía contrató un estudio para conocer las principales fuentes de gases de efecto invernadero del municipio. La gráfica muestra las emisiones anuales estimadas de cuatro actividades, medidas en toneladas de dióxido de carbono equivalente (t CO₂ eq).",
      visual: {
        tipo: "barras",
        titulo: "Emisiones anuales de gases de efecto invernadero por actividad",
        descripcion: "Gráfica de barras con las emisiones anuales de cuatro actividades: Transporte 6000, Ganadería 2800, Residuos 1200 y Deforestación 1500 toneladas de dióxido de carbono equivalente.",
        ejeX: "Actividad",
        ejeY: "Toneladas de CO₂ eq. al año",
        categorias: ["Transporte", "Ganadería", "Residuos", "Deforestación"],
        series: [
          {
            nombre: "Emisiones",
            valores: [6000, 2800, 1200, 1500]
          }
        ],
        yMax: 6000,
        yPaso: 1000,
        mostrarValores: true
      },
      pregunta: "Según la gráfica, ¿cuál de estas conclusiones está mejor respaldada por los datos?",
      opciones: ["La ganadería emite más gases de efecto invernadero que el transporte.", "Los residuos son la actividad que más gases de efecto invernadero emite.", "La deforestación emite menos gases que los residuos.", "El transporte es la actividad que más emite y su cantidad supera a la de las otras tres actividades juntas."],
      correcta: 3,
      explicacion: "La barra del transporte llega a 6000 t CO₂ eq, la más alta de la gráfica. Las otras tres actividades suman 2800 + 1200 + 1500 = 5500 t CO₂ eq, una cantidad menor que 6000. Por eso la conclusión correcta es que el transporte es la mayor fuente y supera a las otras tres juntas. La ganadería emite menos que el transporte, los residuos son la actividad que menos emite y la deforestación (1500 t) emite más que los residuos (1200 t)."
    },
    {
      tema: "cts",
      habilidad: "Indagación · Diseño experimental",
      dificultad: "Medio",
      texto: "Dos grupos de estudiantes hicieron compost con restos de frutas y verduras. El grupo 1 lo dejó al sol y lo revolvió cada dos días; el grupo 2 lo dejó a la sombra y no lo revolvió. A las cuatro semanas, el grupo 1 obtuvo compuesto más rápido y concluyó que «revolver el compost acelera su descomposición».",
      pregunta: "¿Qué limitación tiene la conclusión del grupo 1?",
      opciones: ["No se puede saber si la diferencia se debió a revolver el compost o a la exposición al sol, porque se cambiaron dos condiciones al mismo tiempo.", "El compost no se puede elaborar con restos de frutas y verduras.", "Cuatro semanas es demasiado poco tiempo para observar cualquier cambio en el compost.", "Los resultados no sirven porque no se pesó el compost el primer día."],
      correcta: 0,
      explicacion: "Para atribuir una diferencia a una sola causa, los dos grupos deben ser iguales en todo menos en esa causa. Aquí el grupo 1 estuvo al sol y se revolvió, mientras que el grupo 2 estuvo a la sombra y no se revolvió. Como se cambiaron dos condiciones a la vez, no se sabe cuál de las dos produjo el resultado. La conclusión sería más sólida si ambos grupos estuvieran en el mismo lugar y solo se diferenciaran en si se revolvían o no."
    },
    {
      tema: "cts",
      habilidad: "Explicación de fenómenos · Tratamiento de basuras",
      dificultad: "Fácil",
      texto: "En un relleno sanitario, la basura se entierra en capas sobre un recubrimiento de arcilla. Al descomponerse sin oxígeno, los residuos producen un gas llamado metano. El esquema muestra cómo se captura ese gas y se lleva a una planta para generar electricidad.",
      visual: {
        tipo: "figura",
        titulo: "Esquema de un relleno sanitario con captura de gas",
        descripcion: "Esquema en corte de un relleno sanitario: los residuos enterrados descansan sobre una capa de arcilla impermeable y bajo el suelo; una tubería captura el gas metano que producen los residuos y lo conduce a una planta de generación eléctrica.",
        ancho: 340,
        alto: 230,
        elementos: [
          {
            tipo: "rectangulo",
            x: 15,
            y: 150,
            ancho: 310,
            alto: 45,
            relleno: "#e7d8b5",
            borde: "#a1885b"
          },
          {
            tipo: "rectangulo",
            x: 15,
            y: 185,
            ancho: 310,
            alto: 12,
            relleno: "#cbd5e1",
            borde: "#64748b"
          },
          {
            tipo: "poligono",
            puntos: [[45, 185], [170, 92], [295, 185]],
            relleno: "#8a6f4d",
            borde: "#5b4630"
          },
          {
            tipo: "linea",
            x1: 170,
            y1: 100,
            x2: 170,
            y2: 48,
            borde: "#b91c1c",
            anchoBorde: 4
          },
          {
            tipo: "linea",
            x1: 170,
            y1: 48,
            x2: 252,
            y2: 48,
            borde: "#b91c1c",
            anchoBorde: 4
          },
          {
            tipo: "rectangulo",
            x: 252,
            y: 25,
            ancho: 76,
            alto: 46,
            relleno: "#fef3c7",
            borde: "#b45309",
            radio: 4
          },
          {
            tipo: "texto",
            x: 30,
            y: 178,
            texto: "Suelo",
            ancla: "start",
            tamano: 11,
            color: "#57431f"
          },
          {
            tipo: "texto",
            x: 170,
            y: 214,
            texto: "Arcilla impermeable",
            tamano: 11,
            color: "#334155"
          },
          {
            tipo: "texto",
            x: 170,
            y: 155,
            texto: "Residuos enterrados",
            tamano: 12,
            color: "#ffffff"
          },
          {
            tipo: "texto",
            x: 172,
            y: 34,
            texto: "Gas capturado (metano)",
            tamano: 11,
            color: "#7f1d1d"
          },
          {
            tipo: "texto",
            x: 290,
            y: 45,
            texto: "Planta",
            tamano: 12,
            color: "#78350f"
          },
          {
            tipo: "texto",
            x: 290,
            y: 60,
            texto: "eléctrica",
            tamano: 12,
            color: "#78350f"
          }
        ]
      },
      pregunta: "Según el esquema, ¿cuál es el beneficio ambiental principal de capturar y quemar el metano para generar electricidad en lugar de dejarlo escapar a la atmósfera?",
      opciones: ["Evita por completo que se sigan produciendo residuos en la ciudad.", "Hace que la basura enterrada desaparezca más rápido.", "Aprovecha un gas que contribuye al efecto invernadero, reduce las emisiones que llegan a la atmósfera y obtiene electricidad.", "Elimina la necesidad de colocar una capa de arcilla debajo de los residuos."],
      correcta: 2,
      explicacion: "El metano es un gas que contribuye al efecto invernadero. Al capturarlo y quemarlo en una planta eléctrica, se evita que escape a la atmósfera y se aprovecha su energía para generar electricidad. Sin embargo, el relleno sigue recibiendo residuos, la basura no desaparece más rápido y la arcilla sigue siendo necesaria para evitar que los líquidos contaminen el suelo."
    },
    {
      tema: "cts",
      habilidad: "Explicación de fenómenos · Explotación de recursos",
      dificultad: "Medio",
      texto: "En una vereda se extrae arena del río para la construcción. La actividad da empleo a varias familias y abarata el material para las obras del pueblo; sin embargo, los vecinos notaron que las orillas se están erosionando y que el agua se enturbia más después de las lluvias.",
      pregunta: "¿Qué afirmación describe mejor la situación de la vereda?",
      opciones: ["La extracción de arena solo tiene efectos negativos, porque erosiona las orillas del río.", "La extracción de arena trae beneficios económicos a la comunidad y, al mismo tiempo, efectos ambientales negativos sobre el río.", "La extracción de arena no afecta el río, porque la arena se vuelve a formar en pocos días.", "Los beneficios económicos hacen que la erosión de las orillas desaparezca."],
      correcta: 1,
      explicacion: "El texto presenta dos aspectos de la misma actividad: por un lado, da empleo y abarata el material de construcción; por otro, erosiona las orillas y enturbia el agua. La respuesta correcta reconoce ambos. Decir que solo tiene efectos negativos ignora los beneficios, y afirmar que no afecta el río o que la erosión desaparece contradice lo que observaron los vecinos."
    },
    {
      tema: "cts",
      habilidad: "Uso comprensivo del conocimiento científico · Eficiencia energética",
      dificultad: "Fácil",
      texto: "En una tienda se comparan dos bombillos que producen la misma cantidad de luz: uno incandescente de 60 W y uno LED de 9 W. El LED cuesta más al comprarlo, pero dura diez veces más y consume menos electricidad para iluminar igual.",
      pregunta: "¿Cuál conclusión es más coherente con la información?",
      opciones: ["El bombillo incandescente es mejor a largo plazo porque cuesta menos al comprarlo.", "El bombillo LED no consume electricidad cuando está encendido.", "Los dos bombillos consumen la misma electricidad porque producen la misma luz.", "El bombillo LED reduce el consumo de electricidad y, aunque cuesta más al inicio, puede resultar más económico a largo plazo."],
      correcta: 3,
      explicacion: "El bombillo LED usa 9 W para dar la misma luz que el incandescente de 60 W, así que consume menos electricidad. Aunque su precio inicial es mayor, dura diez veces más y gasta menos energía, por lo que a largo plazo puede compensar el costo. No se afirma que no consuma electricidad; de hecho, usa 9 W, y dos bombillos que dan la misma luz no tienen por qué consumir lo mismo."
    },
    {
      tema: "cts",
      habilidad: "Indagación · Análisis de datos",
      dificultad: "Difícil",
      texto: "Un equipo de investigadores midió cada año el área de bosque de una vereda entre 2015 y 2019. La gráfica muestra los resultados en hectáreas.",
      visual: {
        tipo: "lineas",
        titulo: "Área de bosque en una vereda (2015-2019)",
        descripcion: "Gráfica de líneas que muestra el área de bosque en hectáreas: 520 en 2015, 500 en 2016, 470 en 2017, 430 en 2018 y 400 en 2019.",
        ejeX: "Año",
        ejeY: "Bosque (hectáreas)",
        categorias: ["2015", "2016", "2017", "2018", "2019"],
        series: [
          {
            nombre: "Bosque",
            valores: [520, 500, 470, 430, 400]
          }
        ],
        yMax: 600,
        yPaso: 100
      },
      pregunta: "Entre 2015 y 2019, ¿cuál fue la pérdida promedio de bosque por año?",
      opciones: ["24 hectáreas por año", "40 hectáreas por año", "30 hectáreas por año", "120 hectáreas por año"],
      correcta: 2,
      explicacion: "El bosque pasó de 520 hectáreas en 2015 a 400 hectáreas en 2019, así que la pérdida total fue 520 − 400 = 120 hectáreas. Entre 2015 y 2019 transcurrieron 4 años (2015 a 2016, 2016 a 2017, 2017 a 2018 y 2018 a 2019). La pérdida promedio anual es 120 ÷ 4 = 30 hectáreas por año. Dividir 120 entre 5 daría 24, pero son 4 intervalos; 40 es la mayor caída en un solo año (de 2017 a 2018) y 120 es la pérdida total, sin dividir."
    },
    {
      tema: "cts",
      habilidad: "Indagación · Evaluación de argumentos",
      dificultad: "Difícil",
      texto: "Un concejal propone prohibir las bolsas plásticas en el municipio y argumenta: «En una encuesta hecha solo en dos barrios cercanos al mercado central, el 80 % de las personas dijo que usa bolsas reutilizables cuando va al mercado. Por eso, prohibir las bolsas plásticas reducirá de inmediato la contaminación del río». Además, se sabe que buena parte de las bolsas que llegan al río viene de municipios vecinos.",
      pregunta: "¿Cuál es la principal debilidad del argumento del concejal?",
      opciones: ["Da por hecho que la encuesta representa a todo el municipio y que las bolsas del río provienen solo de allí, sin evidencia suficiente.", "Las encuestas nunca sirven para tomar decisiones sobre el ambiente.", "Prohibir las bolsas plásticas no tiene ninguna relación con la contaminación de los ríos.", "El 80 % es un porcentaje demasiado bajo para justificar una prohibición."],
      correcta: 0,
      explicacion: "La encuesta se hizo solo en dos barrios cercanos al mercado, así que no representa necesariamente a todo el municipio. Además, si buena parte de las bolsas del río viene de municipios vecinos, prohibirlas solo en este municipio difícilmente reducirá de inmediato toda la contaminación del río. La conclusión es más fuerte de lo que permiten los datos. Las otras opciones exageran: las encuestas sí pueden aportar si se hacen con una muestra adecuada, la prohibición sí puede ayudar en algo y el 80 % no es un porcentaje bajo."
    },
    {
      tema: "cts",
      habilidad: "Análisis de implicaciones · Salud pública",
      dificultad: "Fácil",
      texto: "En un pueblo hay un brote de sarampión. La mayoría de los niños está vacunada, pero un niño con una enfermedad que debilita sus defensas no puede recibir la vacuna. El médico explica que vacunar a los demás niños también ayuda a proteger a este niño.",
      pregunta: "¿Por qué vacunar a los demás niños ayuda a proteger al niño que no puede vacunarse?",
      opciones: ["Porque las vacunas curan el sarampión en cuanto el niño enfermo presenta los primeros síntomas.", "Porque el niño no vacunado desarrolla sus propias defensas al ver a otros niños vacunados.", "Porque si suficientes personas son inmunes, el virus circula menos y es menos probable que llegue al niño que no puede vacunarse.", "Porque los niños vacunados eliminan el virus del cuerpo de las personas enfermas."],
      correcta: 2,
      explicacion: "Cuando una proporción alta de la población está inmunizada, el virus tiene menos oportunidades de pasar de una persona a otra; eso reduce su circulación y protege indirectamente a quienes no pueden vacunarse, como el niño con defensas bajas. Las vacunas no curan una enfermedad ya instalada, no inmunizan a distancia ni hacen que los vacunados eliminen el virus de otras personas."
    },
    {
      tema: "cts",
      habilidad: "Evaluación de beneficios y limitaciones · Energía solar",
      dificultad: "Fácil",
      texto: "Una escuela rural instaló paneles solares para tener electricidad durante el día. Los paneles convierten la luz del sol en electricidad sin quemar combustible, pero de noche no generan energía y, cuando hay varios días nublados, producen menos.",
      pregunta: "¿Cuál afirmación resume mejor las ventajas y limitaciones de los paneles solares en la escuela?",
      opciones: ["Generan electricidad de noche y con lluvia, pero contaminan mucho durante su uso.", "Producen electricidad sin quemar combustible, aunque su producción depende de la cantidad de luz solar disponible.", "No necesitan mantenimiento ni tienen ningún costo después de instalados.", "Solo funcionan en ciudades grandes, porque en el campo no llega suficiente luz solar."],
      correcta: 1,
      explicacion: "Los paneles solares generan electricidad a partir de la luz del sol sin quemar combustibles, así que no emiten gases de combustión mientras funcionan. Su limitación principal es la intermitencia: no producen de noche y rinden menos con poca luz. No generan energía en la oscuridad, no son gratuitos de mantener y la luz solar no depende de que sea ciudad."
    },
    {
      tema: "cts",
      habilidad: "Uso del conocimiento científico · Tratamiento del agua",
      dificultad: "Fácil",
      texto: "En una planta de potabilización se agrega una cantidad controlada de cloro al agua que se distribuirá por la red del municipio.",
      pregunta: "¿Para qué se agrega el cloro en este proceso?",
      opciones: ["Para darle un sabor más fuerte al agua potable.", "Para aumentar la cantidad de minerales que necesita el cuerpo.", "Para que el agua se vuelva más pesada y corra con más presión por las tuberías.", "Para eliminar o reducir microorganismos que pueden causar enfermedades."],
      correcta: 3,
      explicacion: "El cloro es un desinfectante: en dosis controladas elimina o reduce bacterias, virus y otros microorganismos causantes de enfermedades, y deja una pequeña concentración que protege el agua durante el recorrido por las tuberías. No se usa para dar sabor, aportar minerales ni aumentar la presión del agua."
    },
    {
      tema: "cts",
      habilidad: "Alfabetización científica · Fuentes de información",
      dificultad: "Fácil",
      texto: "Por una cadena de mensajes de WhatsApp, un estudiante recibe un texto que asegura que tomar agua con limón durante una semana elimina el cáncer y le pide reenviarlo a diez personas. El mensaje no cita estudios ni quién lo respalda.",
      pregunta: "¿Qué debería hacer el estudiante antes de creer o compartir el mensaje?",
      opciones: ["Buscar si la afirmación aparece en fuentes confiables, como organismos de salud o publicaciones científicas, y comprobar si hay pruebas que la apoyen.", "Reenviarlo solo a sus familiares, porque ellos no van a hacerle daño a nadie.", "Aceptarlo, porque si muchas personas lo comparten es porque debe ser verdad.", "Creerlo si el mensaje incluye una fotografía llamativa del limón y una frase emotiva."],
      correcta: 0,
      explicacion: "Una afirmación de salud debe evaluarse por la calidad de la evidencia y la confiabilidad de la fuente que la respalda, no por su popularidad ni por su presentación. Reenviar mensajes sin verificar también ayuda a difundir información falsa. Ni la cadena de mensajes, ni el número de compartidos, ni una foto emotiva son pruebas de que el tratamiento funcione."
    },
    {
      tema: "cts",
      habilidad: "Biotecnología · Aplicaciones en salud",
      dificultad: "Fácil",
      texto: "Desde hace décadas, la insulina para tratar la diabetes se produce con bacterias modificadas genéticamente: los científicos les introducen el gen humano que contiene las instrucciones para fabricar insulina, y las bacterias la producen en tanques de cultivo.",
      pregunta: "¿Cuál es el principal beneficio de obtener insulina de bacterias modificadas en lugar de extraerla de páncreas de animales?",
      opciones: ["Las bacterias producen insulina humana sin necesidad de controlar las condiciones del cultivo.", "La insulina de bacterias se puede tomar como cualquier alimento sin ningún cuidado.", "Se obtiene una insulina igual a la humana en mayor cantidad y sin depender de animales.", "Las bacterias modificadas pueden curar la diabetes y evitar que el paciente necesite insulina."],
      correcta: 2,
      explicacion: "Al introducir el gen humano en bacterias se logra que fabriquen insulina con la misma secuencia que la humana, en grandes cantidades mediante cultivos controlados, sin depender de páncreas de animales y con menos problemas de rechazo o alergias. Las bacterias no curan la diabetes, la insulina sigue necesitando administrarse de forma adecuada (normalmente inyectada) y su producción exige condiciones de cultivo rigorosas."
    },
    {
      tema: "cts",
      habilidad: "Explicación de fenómenos · Contaminación del agua",
      dificultad: "Fácil",
      texto: "En un lago cercano a cultivos, los agricultores usaron fertilizantes en exceso. Semanas después, el agua se volvió verde por una gran cantidad de algas; al morir estas, su descomposición consumió oxígeno y muchos peces aparecieron muertos.",
      pregunta: "¿Cuál es la causa más probable de lo ocurrido en el lago?",
      opciones: ["Los peces murieron porque las algas se alimentaron directamente de ellos.", "El exceso de nutrientes de los fertilizantes favoreció el crecimiento de algas y su descomposición redujo el oxígeno del agua.", "Las algas produjeron veneno para los peces porque el agua estaba demasiado fría.", "Los fertilizantes enfriaron el agua del lago y los peces no pudieron respirar."],
      correcta: 1,
      explicacion: "Es un caso de eutrofización: los fertilizantes aportan nitrógeno y fósforo, nutrientes que hacen crecer algas en exceso. Cuando las algas mueren, las bacterias que las descomponen consumen el oxígeno disuelto, y el bajo nivel de oxígeno causa la muerte de los peces. Las algas no se alimentan de peces ni se menciona un enfriamiento o un veneno producido por ellas."
    },
    {
      tema: "cts",
      habilidad: "Riesgos ambientales · Manejo de residuos",
      dificultad: "Fácil",
      texto: "En una casa se juntaron varias pilas y baterías usadas. Una vecina propone tirarlas con la basura común, pero el hijo propone llevarlas a un punto de recolección especial.",
      pregunta: "¿Qué razón justifica llevar las pilas usadas a un punto de recolección especial?",
      opciones: ["Las pilas usadas pueden recargarse y volver a usarse aunque estén agotadas.", "Las pilas usadas son radiactivas y deben enterrarse lejos de cualquier población.", "Las pilas contienen materiales que sirven como abono para las plantas.", "Las pilas contienen metales y sustancias peligrosas que pueden contaminar el suelo y el agua si se disponen con la basura común."],
      correcta: 3,
      explicacion: "Las pilas y baterías contienen metales pesados y otras sustancias que, al romperse o filtrarse en un relleno sanitario o a cielo abierto, pueden contaminar el suelo, las aguas subterráneas y los ecosistemas. Por eso se llevan a puntos de recolección donde se manejan de forma especializada. No se vuelven a cargar si son de un solo uso, no son radiactivas por ser pilas comunes y sus componentes no sirven como abono."
    },
    {
      tema: "cts",
      habilidad: "Alfabetización digital · Inteligencia artificial",
      dificultad: "Fácil",
      texto: "Un estudiante le pidió a un asistente de inteligencia artificial que le recomendara libros sobre la contaminación de los océanos. El asistente respondió con un título y un autor, pero el estudiante buscó en el catálogo de la biblioteca y en internet y no encontró ningún libro con esos datos. El asistente había inventado la referencia.",
      pregunta: "¿Qué conclusión es más adecuada a partir de esta situación?",
      opciones: ["Los asistentes de inteligencia artificial pueden producir información falsa con apariencia de verdad, así que sus respuestas deben verificarse.", "El asistente funciona bien solo si se le hacen preguntas muy cortas, porque las preguntas largas lo confunden.", "Si el asistente da un título y un autor, es porque el libro existe aunque la biblioteca no lo tenga.", "La inteligencia artificial nunca sirve para estudiar, porque todo lo que responde es falso."],
      correcta: 0,
      explicacion: "Los asistentes de IA generativa predicen texto probable y pueden inventar datos, citas o referencias que suenan reales pero no existen. Por eso conviene contrastar la información con fuentes confiables o catálogos. El problema no depende de la longitud de la pregunta; no se puede asumir que un libro existe solo porque la IA lo nombre, y tampoco es cierto que la IA nunca sirva para estudiar."
    },
    {
      tema: "cts",
      habilidad: "Evaluación de alternativas · Movilidad sostenible",
      dificultad: "Fácil",
      texto: "Un trabajador vive a tres kilómetros de su oficina. Todos los días se desplaza solo en automóvil, que consume gasolina y suele llevar solo a una persona. Le proponen usar una bicicleta para ese trayecto.",
      pregunta: "¿Cuál es el principal beneficio ambiental de cambiar el automóvil por la bicicleta en esos trayectos cortos?",
      opciones: ["La bicicleta elimina por completo la contaminación generada por la fabricación de automóviles.", "Se reducen el consumo de combustibles fósiles y las emisiones contaminantes asociadas a esos viajes.", "La bicicleta produce oxígeno mientras se pedalea y purifica el aire de toda la ciudad.", "El trabajador deja de necesitar cualquier tipo de transporte en días de lluvia."],
      correcta: 1,
      explicacion: "Cada viaje en bicicleta reemplaza un viaje en automóvil que quemaría gasolina, de modo que disminuyen el consumo de combustible y las emisiones contaminantes y de gases de efecto invernadero asociadas. La bicicleta no purifica el aire ni produce oxígeno de forma apreciable y no elimina la contaminación de fabricar autos; además, en días de lluvia puede necesitar otra alternativa."
    },
    {
      tema: "cts",
      habilidad: "Uso del conocimiento científico · Recursos pesqueros",
      dificultad: "Fácil",
      texto: "En una zona de pesca se estableció que solo se pueden capturar peces por encima de cierta talla. Los pescadores deben devolver al agua los peces más pequeños que queden en sus redes.",
      pregunta: "¿Cuál es el propósito principal de esta norma?",
      opciones: ["Aumentar el tamaño de las redes para capturar más peces en cada viaje.", "Evitar que los peces grandes se reproduzcan para que la pesca sea más selectiva.", "Permitir que los peces pequeños crezcan y se reproduzcan antes de ser capturados, para mantener la población.", "Separar las especies de peces que viven en agua dulce de las que viven en agua salada."],
      correcta: 2,
      explicacion: "Devolver los peces que aún no han alcanzado la talla mínima permite que crezcan y lleguen a reproducirse al menos una vez, lo que ayuda a mantener la población y la pesca a largo plazo. La norma no busca aumentar la captura, ni impedir la reproducción de los peces grandes, ni separar especies por tipo de agua."
    },
    {
      tema: "cts",
      habilidad: "Diseño de estudios · Evaluación de afirmaciones",
      dificultad: "Medio",
      texto: "Una empresa prueba un suplemento para mejorar la memoria en 12 voluntarios. Durante un mes todos toman el suplemento y presentan una prueba de memoria al inicio y al final; como todos mejoraron, la empresa concluye que el suplemento mejora la memoria.",
      pregunta: "¿Cuál es la principal limitación de esa conclusión?",
      opciones: ["No hubo un grupo de comparación que no tomara el suplemento y la muestra es pequeña, así que la mejora pudo deberse a otros factores, como practicar la prueba o la expectativa.", "Las pruebas de memoria nunca miden realmente la memoria de una persona.", "Un mes es demasiado tiempo para estudiar cualquier efecto en el cerebro.", "Los voluntarios debían haber pagado el suplemento para que el estudio fuera válido."],
      correcta: 0,
      explicacion: "Para atribuir una mejora al suplemento hace falta comparar con un grupo control que reciba un placebo u otra condición, idealmente sin que los participantes sepan cuál reciben. Además, con 12 personas los resultados son poco estables. La mejoría puede explicarse porque repetir una prueba ya entrena, o por el efecto de esperar que el producto funcione. Las otras opciones no son limitaciones reales: las pruebas de memoria sí pueden medir desempeño, un mes no es un tiempo excesivo y el pago de los voluntarios no determina la validez."
    },
    {
      tema: "cts",
      habilidad: "Interpretación de riesgo · Alfabetización estadística",
      dificultad: "Medio",
      texto: "Una noticia dice: «Consumir un alimento X aumenta un 50 % el riesgo de sufrir cierta enfermedad». El estudio en que se basa encontró que, entre quienes consumen X, la enfermedad aparece en 3 de cada 1000 personas al año, mientras que entre quienes no lo consumen aparece en 2 de cada 1000.",
      pregunta: "¿Cuál es la interpretación más adecuada de los datos?",
      opciones: ["El riesgo de enfermar por consumir X es muy alto, porque un 50 % es un porcentaje enorme.", "El estudio demuestra que X causa la enfermedad en la mitad de quienes lo consumen.", "El riesgo aumenta de forma real pero pequeña en términos absolutos: pasa de 2 a 3 casos por cada 1000 personas al año.", "Como el aumento es solo de un caso por cada 1000, el estudio no muestra ninguna diferencia entre los grupos."],
      correcta: 2,
      explicacion: "El aumento relativo es del 50 % porque (3 − 2) ÷ 2 = 0,5, pero el aumento absoluto es de 1 caso por cada 1000 personas al año. El riesgo sigue siendo bajo (3 por 1000). Decir que el riesgo es «muy alto» exagera, y hablar de la «mitad de quienes lo consumen» confunde el aumento relativo del riesgo con la probabilidad de enfermar. Sí existe una diferencia entre los grupos, aunque sea pequeña, y un solo estudio observacional tampoco probaría por sí solo causalidad."
    },
    {
      tema: "cts",
      habilidad: "Evaluación de sistemas tecnológicos · Energía eólica",
      dificultad: "Medio",
      texto: "Un pueblo instala aerogeneradores para obtener electricidad. En los días de viento fuerte producen más energía de la que se consume en ese momento, pero en las noches sin viento la producción es casi nula. La red eléctrica necesita recibir energía de forma estable para no fallar.",
      pregunta: "¿Qué medida es más coherente con el funcionamiento de la energía eólica descrita?",
      opciones: ["Reducir el número de aerogeneradores para que el viento sople con más fuerza y no falte electricidad.", "Conectar los aerogeneradores directamente a las casas sin ningún sistema de respaldo, porque la energía siempre se genera.", "Prohibir el consumo de electricidad durante las noches sin viento para adaptar la demanda a la producción.", "Complementar el parque eólico con otras fuentes o con almacenamiento de energía para cubrir los momentos sin viento."],
      correcta: 3,
      explicacion: "La energía eólica depende del viento, así que es variable. Para mantener el suministro estable se combina con otras fuentes (como hidroeléctrica, solar o gas de respaldo) y, cada vez más, con sistemas de almacenamiento. No se puede hacer que el viento sople más reduciendo aerogeneradores ni conectar sin respaldo; prohibir el consumo de noche sería inviable para las necesidades básicas y la industria."
    },
    {
      tema: "cts",
      habilidad: "Análisis de ciclo de vida · Transporte eléctrico",
      dificultad: "Medio",
      texto: "Dos ciudades comparan las emisiones de dióxido de carbono de sus autos eléctricos. En la ciudad A casi toda la electricidad se produce quemando carbón; en la ciudad B la mayor parte proviene de centrales hidroeléctricas. Los autos son del mismo modelo y recorren distancias parecidas.",
      pregunta: "¿Por qué las emisiones atribuibles a estos autos eléctricos pueden ser muy diferentes entre las dos ciudades?",
      opciones: ["Porque los autos eléctricos de la ciudad B son más rápidos y por eso contaminan menos.", "Porque las emisiones dependen en buena parte de cómo se genera la electricidad que usan para cargarse.", "Porque la electricidad de la ciudad B no contamina en ninguna etapa de su producción.", "Porque los autos eléctricos solo emiten dióxido de carbono cuando circulan por calles con tráfico."],
      correcta: 1,
      explicacion: "Aunque un auto eléctrico no quema combustible al moverse, la electricidad que consume se generó en algún lugar. Si esa electricidad viene de carbón, el auto tiene emisiones indirectas altas; si viene de hidroeléctrica, son mucho menores, aunque no nulas. La velocidad o el tráfico no determinan esas emisiones de la forma planteada, y ninguna fuente de electricidad tiene impacto cero si se considera todo su ciclo de vida."
    },
    {
      tema: "cts",
      habilidad: "Evaluación ética · Edición genética",
      dificultad: "Medio",
      texto: "Un equipo científico edita el ADN de embriones humanos para introducir una variación que reduce el riesgo de una enfermedad hereditaria grave. Como los embriones se desarrollarían hasta nacer, la variación pasaría a sus futuros descendientes. Antes de continuar, un comité de ética pide revisar los riesgos y las implicaciones sociales del procedimiento.",
      pregunta: "¿Cuál es el principal motivo de preocupación ética en este caso?",
      opciones: ["Las enfermedades hereditarias no tienen relación con el ADN y, por tanto, editarlo es inútil.", "La edición de ADN solo puede hacerse en plantas y bacterias, nunca en células humanas.", "Los cambios se transmitirían a las generaciones futuras sin que ellas puedan decidir y antes de conocer bien los riesgos de alterar el genoma.", "Los embriones editados perderían toda su carga genética y no podrían desarrollarse."],
      correcta: 2,
      explicacion: "Cuando se edita el ADN de un embrión, las modificaciones pueden quedar en la línea germinal y heredarse, de modo que afectan a personas que aún no existen y que no pueden dar su consentimiento. Además, los efectos no deseados de editar el genoma (por ejemplo, cambios fuera del sitio buscado) son difíciles de prever. El ADN sí influye en enfermedades hereditarias, la edición en células humanas ya se usa con fines terapéuticos en algunos casos y los embriones no pierden su carga genética por una edición puntual."
    },
    {
      tema: "cts",
      habilidad: "Evaluación de riesgos · Privacidad digital",
      dificultad: "Medio",
      texto: "Una aplicación gratuita para contar pasos pide permiso para acceder a los contactos, al micrófono, a la ubicación precisa y a las fotos. Según sus desarrolladores, esos permisos son necesarios para «mejorar la experiencia». La función principal de la app es solo registrar cuántos pasos da el usuario.",
      pregunta: "¿Cuál es el riesgo más relevante de aceptar todos esos permisos?",
      opciones: ["La aplicación dejará de contar los pasos porque usará la memoria en otras tareas.", "El celular se descargará más rápido solo por tener los permisos activados.", "Los contactos y las fotos se borrarán automáticamente cuando la app se actualice.", "La app puede recopilar datos personales que no necesita para su función, y esos datos podrían usarse o compartirse de formas que el usuario no espera."],
      correcta: 3,
      explicacion: "El principio de minimización de datos indica que una aplicación debe pedir solo la información necesaria para su función. Un podómetro no necesita contactos, micrófono ni fotos; si se conceden esos permisos, la aplicación podría acceder a información sensible o compartirla con terceros. Los permisos no hacen que la app deje de funcionar por memoria, no aceleran la descarga de batería por sí solos ni borran los archivos del usuario."
    },
    {
      tema: "cts",
      habilidad: "Ciencia ciudadana · Validez de datos",
      dificultad: "Medio",
      texto: "Miles de aficionados registran en una aplicación las aves que observan en parques y zonas urbanas. Con esos datos, un grupo de investigación quiere estimar qué especies son más comunes en todo el país y cómo cambian sus poblaciones.",
      pregunta: "¿Cuál es la principal precaución que deben tener los investigadores al usar estos registros?",
      opciones: ["Los datos provienen de personas que observan sobre todo donde viven y en lugares accesibles, así que deben corregir por ese sesgo y combinarlos con muestreos sistemáticos.", "Deben descartar todos los registros porque los aficionados no son científicos profesionales.", "Deben suponer que cada registro representa el número total de aves que hay en el país.", "Deben quedarse solo con las especies más llamativas, porque son las que la gente fotografía con más frecuencia."],
      correcta: 0,
      explicacion: "La ciencia ciudadana aporta muchísimas observaciones valiosas, pero quienes participan suelen muestrear más en ciudades, parques y sitios de fácil acceso, y se fijan más en aves grandes o coloridas. Eso genera sesgos de muestreo que pueden distorsionar las estimaciones si no se corrige por esfuerzo y ubicación o si no se complementa con muestreos diseñados. Descartar todos los datos desperdicia información útil; cada registro es una observación, no un censo total; y quedarse con las aves llamativas aumentaría el sesgo."
    },
    {
      tema: "cts",
      habilidad: "Evaluación de tecnologías · Agricultura",
      dificultad: "Medio",
      texto: "Una empresa propone cultivar lechugas en estanterías verticales dentro de un edificio, con luces LED, sin suelo y recirculando el agua con nutrientes. El sistema usa mucha menos tierra y menos agua que un cultivo tradicional, pero necesita electricidad de forma constante para las luces, la ventilación y las bombas.",
      pregunta: "¿Cuál es la evaluación más completa de esta propuesta?",
      opciones: ["Es mejor en todos los aspectos que la agricultura tradicional, porque no necesita electricidad ni recursos.", "Ahorra tierra y agua, pero su conveniencia ambiental depende de cómo se obtenga la electricidad que consume y de los costos de instalación y operación.", "Es inútil porque las plantas no pueden crecer sin suelo.", "Solo puede aplicarse a plantas que no necesiten luz, porque las luces LED dañan las hojas."],
      correcta: 1,
      explicacion: "La agricultura vertical puede reducir el uso de suelo y el consumo de agua gracias a la recirculación, y acercar alimentos a las ciudades, pero requiere energía constante para iluminación, climatización y bombeo. Si esa electricidad viene de fuentes fósiles, la huella de carbono puede ser alta, y los costos iniciales son elevados. Las plantas pueden crecer sin suelo con soluciones nutritivas (hidroponía), y las luces LED se usan precisamente para proporcionar la luz que necesitan."
    },
    {
      tema: "cts",
      habilidad: "Toma de decisiones · Transporte de carga",
      dificultad: "Medio",
      texto: "Para transportar carga entre dos ciudades separadas por 400 km, se comparan el tren y el camión. Por tonelada transportada, el tren gasta menos energía que el camión, pero solo llega a estaciones de tren; el camión puede llevar la carga hasta la puerta de cada bodega. Además, la línea de tren ya existe y su uso está por debajo de su capacidad.",
      pregunta: "¿Cuál es la decisión logística más razonable?",
      opciones: ["Usar solo camiones, porque el tren no puede llegar a ninguna bodega y por eso no sirve para el trayecto largo.", "Usar solo tren, porque el camión no tiene ninguna ventaja en ningún tramo.", "Construir una línea de tren hasta cada bodega, aunque multiplique los costos y el espacio ocupado.", "Usar el tren para el tramo largo entre ciudades y camiones para el reparto desde la estación hasta las bodegas."],
      correcta: 3,
      explicacion: "Cada modo tiene ventajas: el tren es más eficiente en energía para recorridos largos y grandes volúmenes, mientras que el camión ofrece flexibilidad para llegar a destinos sin vía férrea. Combinarlos en transporte intermodal permite aprovechar la línea existente y reducir emisiones y costos. Usar solo camiones desaprovecha el tren; usar solo tren ignora la necesidad del reparto final; y llevar vías férreas a cada bodega sería costoso e innecesario."
    },
    {
      tema: "cts",
      habilidad: "Uso racional de medicamentos · Salud",
      dificultad: "Medio",
      texto: "Una persona con gripe, causada por un virus, acude al médico y le pide antibióticos. El médico se los niega, pero la persona consigue antibióticos por su cuenta, los toma dos días, se siente mejor y suspende el tratamiento.",
      pregunta: "¿Por qué esta conducta es un problema de salud pública?",
      opciones: ["Los antibióticos no combaten los virus de la gripe y su uso innecesario o incompleto favorece la aparición de bacterias resistentes.", "Porque los antibióticos son sustancias que solo funcionan en animales y no en seres humanos.", "Porque tomar antibióticos durante dos días siempre provoca una enfermedad más grave de inmediato.", "Porque suspender un tratamiento después de sentirse mejor es siempre la forma correcta de tomarlo."],
      correcta: 0,
      explicacion: "La gripe es causada por virus, y los antibióticos actúan contra bacterias, no contra virus. Usarlos cuando no se necesitan y suspenderlos antes de tiempo elimina solo a las bacterias más sensibles y deja vivas a las más resistentes, que pueden multiplicarse y transmitirse a otras personas. La resistencia a los antibióticos es un problema de salud pública. Los antibióticos sí actúan en humanos, no causan siempre un daño inmediato y abandonar antes de tiempo un tratamiento indicado favorece recaídas y resistencia."
    },
    {
      tema: "cts",
      habilidad: "Evaluación de pruebas médicas · Salud",
      dificultad: "Medio",
      texto: "Una prueba de imagen muy sensible detecta en una persona un pequeño cambio en un órgano. Ese tipo de cambio, en la mayoría de los casos, nunca crece ni causa síntomas. La persona se asusta, se somete a más exámenes y recibe un tratamiento con efectos secundarios, aunque su vida no corría peligro.",
      pregunta: "¿Qué problema de salud pública ilustra este caso?",
      opciones: ["Que las pruebas médicas nunca deben usarse, porque siempre hacen más daño que bien.", "Que los cambios pequeños en los órganos siempre se convierten en cáncer agresivo.", "El sobrediagnóstico: detectar lesiones que no habrían causado síntomas puede llevar a tratamientos innecesarios con riesgos y costos.", "Que los pacientes no deberían recibir información sobre sus exámenes para evitar que se preocupen."],
      correcta: 2,
      explicacion: "El sobrediagnóstico ocurre cuando una prueba detecta una condición que nunca habría progresado ni afectado la vida de la persona. El problema no está en detectar enfermedades, sino en tratar hallazgos que no causarían daño, exponiendo al paciente a efectos secundarios, ansiedad y gastos. Las pruebas médicas son útiles cuando se usan con criterio; no todo hallazgo pequeño progresa, y ocultar información al paciente vulnera su autonomía y no corrige el problema."
    },
    {
      tema: "cts",
      habilidad: "Explicación de fenómenos · Salud ambiental",
      dificultad: "Medio",
      texto: "En varias cocinas de una zona rural se cocina con leña en fogones abiertos y sin chimenea, en espacios poco ventilados. Las personas de la casa presentan con frecuencia tos, infecciones respiratorias y conjuntivitis, especialmente niños y mujeres que pasan más tiempo allí.",
      pregunta: "¿Cuál medida reduciría más directamente el problema?",
      opciones: ["Cocinar más rápido para que el humo salga en menos tiempo.", "Mejorar la ventilación y usar un fogón o estufa eficiente con chimenea que saque el humo del interior.", "Tapar las ventanas para que el humo no entre a las habitaciones.", "Cambiar la leña húmeda por leña seca, aunque el humo siga circulando por toda la cocina sin mejorar la salida del humo."],
      correcta: 1,
      explicacion: "El humo de la leña contiene partículas finas y gases irritantes que dañan las vías respiratorias y los ojos. La medida más efectiva es reducir la exposición: mejorar la ventilación y usar estufas eficientes con chimenea que expulsen el humo fuera de la casa. Cocinar más rápido no elimina el humo; tapiar las ventanas lo concentra más; y aunque la leña seca humea menos, sin evacuar el humo del interior la exposición sigue siendo alta."
    },
    {
      tema: "cts",
      habilidad: "Alfabetización científica · Materiales",
      dificultad: "Medio",
      texto: "Una tienda vende bolsas etiquetadas como «biodegradables». En la letra pequeña se indica que se degradan en condiciones industriales de temperatura y humedad controladas. Un cliente piensa que puede arrojarlas en cualquier bosque o playa y que desaparecerán en pocos días.",
      pregunta: "¿Cuál es la conclusión más adecuada sobre esa afirmación del cliente?",
      opciones: ["La etiqueta no garantiza que la bolsa se degrade rápido en ambientes naturales; para reducir residuos conviene reutilizarla y disponerla en el sistema adecuado.", "Tiene razón, porque todo material biodegradable se descompone rápidamente en cualquier lugar.", "Las bolsas biodegradables son peores que las plásticas comunes, así que no vale la pena usar ninguna bolsa.", "Si la bolsa se degrada en una planta industrial, entonces también se degrada igual en el mar."],
      correcta: 0,
      explicacion: "«Biodegradable» indica que el material puede ser descompuesto por microorganismos, pero la velocidad depende de las condiciones: temperatura, humedad, oxígeno y presencia de esos microorganismos. Muchos plásticos biodegradables necesitan condiciones de compostaje industrial que no se dan en un bosque o en el mar, donde pueden tardar mucho. La etiqueta no autoriza a arrojarlas en la naturaleza; reducirlas y reutilizarlas sigue siendo lo más seguro, y no es cierto que sean igual de dañinas que cualquier plástico común ni que se degraden igual en todos los ambientes."
    },
    {
      tema: "cts",
      habilidad: "Evaluación de sistemas de IA · Sesgo",
      dificultad: "Medio",
      texto: "Un sistema de reconocimiento facial entrenado con miles de fotos de personas de piel clara se prueba en una empresa con empleados de distintos tonos de piel. El sistema acierta en la mayoría de las personas de piel clara, pero se equivoca mucho más con las de piel oscura.",
      pregunta: "¿Cuál es la explicación más probable del problema y la mejor medida para corregirlo?",
      opciones: ["Las personas de piel oscura tienen rasgos faciales demasiado irregulares para cualquier sistema; no se puede hacer nada.", "El sistema falla porque las cámaras siempre capturan peor a las personas de piel oscura, así que el algoritmo no tiene responsabilidad.", "El sistema es preciso porque acierta en la mayoría de las personas de piel clara; los errores con otros grupos son casos aislados.", "Los datos de entrenamiento no representan a todos los grupos; se debe entrenar con un conjunto más diverso y evaluar el desempeño por separado en cada grupo."],
      correcta: 3,
      explicacion: "Un algoritmo aprende de los datos con los que se entrena. Si casi todas las fotos son de personas de piel clara, el sistema se ajusta a esos rasgos y rinde peor con grupos poco representados. La solución no es culpar a las personas ni ignorar los errores: hay que recolectar datos diversos y representativos, evaluar la precisión en cada grupo (tono de piel, edad, género) y corregir el sesgo. Que acierte en la mayoría solo no significa que sea justo o confiable para toda la población."
    },
    {
      tema: "cts",
      habilidad: "Seguridad digital · Comunicaciones",
      dificultad: "Medio",
      texto: "Un usuario recibe un correo que parece venir de su banco. Le dice que su cuenta será bloqueada en 24 horas y le pide hacer clic en un enlace, ingresar su contraseña y confirmar un código que llega a su celular. El remitente usa una dirección parecida a la del banco, pero no igual.",
      pregunta: "¿Cuál es la acción más segura?",
      opciones: ["Hacer clic en el enlace y escribir la contraseña, porque el correo asusta con bloquear la cuenta.", "No usar el enlace ni compartir el código; comunicarse con el banco por un canal oficial y verificar la información.", "Responder al correo pidiendo más detalles para confirmar que es verdadero.", "Compartir el código recibido solo con la persona que firma el correo, porque parece un empleado del banco."],
      correcta: 1,
      explicacion: "El correo tiene señales típicas de phishing: urgencia y amenaza de bloqueo, enlace para ingresar datos, un remitente parecido pero no oficial y solicitud de un código de verificación. Lo seguro es no hacer clic ni entregar contraseñas o códigos, y contactar al banco por su aplicación, su página oficial o el número impreso en la tarjeta. Responder o compartir el código con el remitente puede dar información al atacante, y escribir la contraseña en el enlace puede entregarla directamente."
    },
    {
      tema: "cts",
      habilidad: "Explicación de fenómenos · Contaminación por mercurio",
      dificultad: "Medio",
      texto: "En una zona de minería artesanal de oro se usa mercurio para separar el metal. Años después, aparecen niveles altos de mercurio en peces de un río situado a cientos de kilómetros aguas abajo, y algunas familias que consumen mucho pescado presentan problemas neurológicos.",
      pregunta: "¿Qué explica mejor que el mercurio llegue hasta las personas que viven lejos de la minería?",
      opciones: ["El mercurio se convierte en agua y viaja disuelto sin que ningún ser vivo lo absorba.", "Los peces fabrican mercurio a partir de otros metales que hay en el río.", "El mercurio llega al río, los microorganismos lo transforman en una forma orgánica que se acumula en los peces y se concentra a lo largo de la cadena alimentaria.", "El mercurio solo afecta a quienes manipulan directamente el metal en la mina, porque no puede transportarse por el agua."],
      correcta: 2,
      explicacion: "El mercurio usado en la minería puede llegar a los ríos y sedimentos, donde ciertos microorganismos lo transforman en metilmercurio, una forma orgánica muy tóxica. El metilmercurio se acumula en los tejidos de los organismos acuáticos y se concentra en cada nivel de la cadena alimentaria (biomagnificación), de modo que los peces grandes y las personas que los consumen pueden recibir dosis altas aunque vivan lejos de la mina. No lo fabrican los peces ni desaparece al disolverse, y sí puede transportarse por el agua y los ecosistemas."
    },
    {
      tema: "cts",
      habilidad: "Análisis de consecuencias · Biodiversidad",
      dificultad: "Medio",
      texto: "En una región se reemplazaron muchos bosques y praderas con flores por grandes extensiones de un solo cultivo y se aplicaron insecticidas de forma intensiva. Al cabo de unos años, los agricultores notaron que había muy pocas abejas y otros insectos polinizadores, y que algunos cultivos producían menos frutos.",
      pregunta: "¿Cuál es la relación más probable entre estos cambios?",
      opciones: ["La pérdida de hábitat con flores y el uso de insecticidas redujeron a los polinizadores, y menos polinizadores pueden disminuir la producción de frutos.", "Los cultivos producen menos frutos porque las abejas se alimentan de ellos y les quitan nutrientes.", "Los insecticidas aumentaron las abejas, pero los frutos no alcanzaron a formarse por falta de lluvia.", "Los monocultivos atraen más diversidad de polinizadores que los bosques y praderas con flores."],
      correcta: 0,
      explicacion: "Muchos cultivos necesitan polinizadores para formar frutos y semillas. Al eliminar bosques y praderas con flores, los polinizadores pierden alimento y sitios donde vivir; los insecticidas, además, pueden matarlos directamente. Por eso bajan sus poblaciones y puede reducirse la producción de frutos. Las abejas polinizan en lugar de quitar nutrientes a los frutos, los insecticidas no aumentan a las abejas y los monocultivos sin flores suelen ofrecer menos recursos que un bosque o una pradera diversa."
    },
    {
      tema: "cts",
      habilidad: "Evaluación de beneficios y riesgos · Energía nuclear",
      dificultad: "Medio",
      texto: "Un país debate si construir una central nuclear para generar electricidad. Durante su operación, la central no quema combustibles fósiles y por eso casi no emite dióxido de carbono, pero produce residuos radiactivos que deben aislarse durante miles de años y requiere altos estándares de seguridad para evitar accidentes.",
      pregunta: "¿Cuál afirmación evalúa mejor esta tecnología?",
      opciones: ["Es completamente limpia y sin riesgos, porque no emite dióxido de carbono en su operación.", "Es inaceptable en cualquier caso, porque produce residuos, así que no tiene ninguna ventaja.", "Sus residuos desaparecen en pocos años, por lo que no requieren ningún manejo especial.", "Tiene la ventaja de emitir poco dióxido de carbono en operación, pero implica riesgos de accidentes y el desafío de gestionar residuos radiactivos de larga duración."],
      correcta: 3,
      explicacion: "La energía nuclear no quema combustibles fósiles, así que durante su operación emite muy poco dióxido de carbono, pero no es «completamente limpia»: genera residuos radiactivos que permanecen peligrosos durante muchísimo tiempo y exige instalaciones y procedimientos de seguridad muy estrictos. Tampoco es razonable decir que no tiene ninguna ventaja, porque sí ayuda a generar electricidad con bajas emisiones. Los residuos no desaparecen en pocos años."
    },
    {
      tema: "cts",
      habilidad: "Prevención en salud · Contaminación acústica",
      dificultad: "Medio",
      texto: "Un adolescente escucha música con audífonos a un volumen muy alto durante varias horas al día. Después de unos meses nota que le cuesta entender conversaciones cuando hay ruido de fondo y que a veces escucha un zumbido. El médico le explica que las células encargadas de detectar el sonido en el oído interno pueden dañarse de forma irreversible.",
      pregunta: "¿Cuál es la recomendación más adecuada?",
      opciones: ["Subir todavía más el volumen para acostumbrar al oído a los sonidos fuertes.", "Esperar a que aparezca sordera total para entonces dejar de usar audífonos.", "Bajar el volumen y limitar el tiempo de escucha, y usar protección auditiva en lugares muy ruidosos.", "Limpiar el oído con objetos punzantes para recuperar las células dañadas."],
      correcta: 2,
      explicacion: "La exposición prolongada a sonidos intensos daña las células ciliadas del oído interno, que en los mamíferos no se regeneran; por eso el daño suele ser permanente. La mejor medida es preventiva: reducir el volumen y la duración de la exposición y protegerse en ambientes ruidosos. Subir el volumen empeora el daño, esperar a perder audición es peligroso, y las células dañadas no se recuperan limpiando el oído ni con objetos punzantes, que además pueden lesionarlo."
    },
    {
      tema: "cts",
      habilidad: "Evaluación de afirmaciones · Alfabetización científica",
      dificultad: "Medio",
      texto: "Un anuncio vende un producto «detox» que, según dice, «elimina todas las toxinas acumuladas del cuerpo en tres días». No presenta estudios en personas, solo testimonios de clientes que afirman sentirse más ligeros. Además, el producto contiene un laxante y cuesta el triple que una alimentación equilibrada.",
      pregunta: "¿Cuál es la evaluación más crítica del anuncio?",
      opciones: ["Es confiable porque incluye testimonios de personas que ya lo probaron y sintieron mejoría.", "La afirmación no está respaldada por evidencia sólida; el cuerpo ya elimina desechos mediante el hígado, los riñones y otros órganos, y los testimonios o el efecto laxante no prueban que elimine «toxinas».", "Es verdadero porque todo lo que se vende en una farmacia o tienda tiene aprobación científica automática.", "El precio alto es la prueba de que el producto tiene más calidad y funciona mejor."],
      correcta: 1,
      explicacion: "Las afirmaciones de salud deben apoyarse en estudios controlados, no en testimonios ni en el precio. El organismo ya cuenta con sistemas para procesar y eliminar desechos (hígado, riñones, intestino, pulmones), y no hay una «acumulación de toxinas» que un producto elimine en tres días. Que contenga un laxante explica una pérdida de líquidos y la sensación de ligereza, no una limpieza de toxinas. Ni los testimonios ni la venta en una tienda ni el precio demuestran eficacia."
    },
    {
      tema: "cts",
      habilidad: "Validez causal · Estudios observacionales",
      dificultad: "Difícil",
      texto: "Un estudio observacional siguió durante cinco años a miles de personas y encontró que quienes desayunan todos los días tienen, en promedio, menos sobrepeso que quienes no desayunan. A partir de este resultado, una revista concluyó: «Desayunar todos los días adelgaza». Sin embargo, en el mismo estudio se registró que quienes desayunaban también tendían a hacer más actividad física y a tener dietas más equilibradas.",
      pregunta: "¿Por qué la conclusión de la revista no es válida?",
      opciones: ["Porque el estudio era observacional, no un experimento controlado, y la actividad física y la dieta podrían explicar la asociación; asociación no implica causalidad.", "Porque en un estudio observacional nunca se pueden recoger datos de más de mil personas.", "Porque cinco años es muy poco para observar cambios en el peso de cualquier persona.", "Porque si el desayuno adelgazara, todas las personas que desayunan tendrían exactamente el mismo peso."],
      correcta: 0,
      explicacion: "En un estudio observacional los investigadores no asignan quién desayuna y quién no: solo observan. Por eso, otras características asociadas al desayuno (más actividad física, dieta más equilibrada u otros hábitos) pueden ser las verdaderas responsables de la diferencia de peso; son variables de confusión. Para sostener que desayunar adelgaza haría falta un experimento controlado o, al menos, ajustar por esas variables y seguir investigando. El tamaño de la muestra y la duración no son el problema principal, y la variabilidad normal del peso no invalida la conclusión por sí sola."
    },
    {
      tema: "cts",
      habilidad: "Evaluación integral de proyectos · Energía",
      dificultad: "Difícil",
      texto: "Un gobierno propone construir una gran represa hidroeléctrica. El proyecto generaría electricidad con bajas emisiones de dióxido de carbono, regularía algunas crecidas y crearía empleos. Sin embargo, inundaría una extensa área de bosque, desplazaría a varias comunidades y, al inundarse la vegetación, esta se descompondría produciendo metano en el embalse.",
      pregunta: "¿Cuál es la evaluación más completa del proyecto?",
      opciones: ["Debe aprobarse sin discusión porque la hidroelectricidad es una energía renovable y, por definición, no tiene impactos ambientales ni sociales.", "Debe rechazarse sin discusión porque inunda bosque, sin considerar que otras fuentes de energía también tienen impactos sociales y ecológicos.", "Debe evaluarse comparando beneficios y costos ambientales y sociales con alternativas, y decidir con participación de las comunidades afectadas y medidas de mitigación.", "Debe aprobarse solo si se talan todos los árboles del embalse para vender la madera, porque así se elimina todo impacto del proyecto."],
      correcta: 2,
      explicacion: "No existe una fuente de energía sin impactos. La represa puede aportar electricidad baja en carbono y regular crecidas, pero también inundar bosque, desplazar comunidades y emitir metano por la descomposición de la materia orgánica sumergida. Una evaluación rigurosa requiere comparar beneficios y costos con otras alternativas, estimar esos impactos y consultar a las comunidades afectadas. Aprobar o rechazar de forma automática ignora evidencia; talar el bosque reduce parte del metano, pero no elimina el desplazamiento, la pérdida de ecosistema ni otros impactos."
    },
    {
      tema: "cts",
      habilidad: "Validez de datos · Ciencia ciudadana",
      dificultad: "Difícil",
      texto: "Un grupo de vecinos compró sensores de bajo costo para medir partículas contaminantes del aire y los instaló en balcones, algunos junto a avenidas con mucho tráfico y otros dentro de patios interiores. Los sensores mostraron diferencias entre puntos y picos en horas de la mañana. Al comparar unos pocos con la estación oficial de la ciudad, se vio que algunos sensores sobreestimaban o subestimaban la concentración. Los vecinos quieren denunciar que una zona supera el límite permitido.",
      pregunta: "¿Cuál es la mejor forma de usar estos datos para la denuncia?",
      opciones: ["Presentar los valores de cualquier sensor como si fueran mediciones oficiales exactas, porque todos son de la misma marca.", "Usar los datos para identificar patrones y zonas sospechosas, pero calibrar los sensores y confirmar los picos con equipos de referencia antes de afirmar que se supera el límite.", "Descartar los sensores porque no son oficiales, aunque sirvan para detectar tendencias y motivar mediciones más rigurosas.", "Promediar todos los sensores sin importar su ubicación ni su calibración, porque así se elimina cualquier error."],
      correcta: 1,
      explicacion: "Los sensores de bajo costo pueden ser muy útiles para mapear variaciones y detectar picos o zonas con posible contaminación, pero su precisión y calibración son menores que las de equipos de referencia, y la ubicación influye en lo que miden (no es lo mismo un balcón junto a una avenida que un patio interior). Para afirmar legalmente que se supera un límite hay que corregir las lecturas y confirmar con estaciones o equipos de referencia. Ni todos los sensores son exactos por ser de la misma marca, ni hay que descartarlos del todo, ni un promedio oculta los errores y las diferencias de ubicación."
    },
    {
      tema: "cts",
      habilidad: "Evaluación de evidencia · Conflicto de interés",
      dificultad: "Difícil",
      texto: "Una empresa de bebidas azucaradas financia un estudio con 200 participantes que concluye que no hay relación entre el consumo de sus productos y las caries. Otro estudio, realizado por un instituto de salud sin financiación de la industria, con 5000 participantes y revisado por otros expertos, encuentra una relación clara entre el consumo frecuente de bebidas azucaradas y las caries.",
      pregunta: "¿Qué análisis de la evidencia es más razonable?",
      opciones: ["El estudio de la empresa es más confiable porque fue hecho con bebidas reales y no con datos generales.", "Los dos estudios tienen exactamente el mismo peso, sin importar quién los financió, el tamaño de la muestra ni la revisión.", "El estudio independiente debe tener menos peso porque sus resultados contradicen los intereses de una empresa importante.", "El estudio independiente, más grande y revisado, pesa más; el posible conflicto de interés de la empresa no invalida automáticamente su estudio, pero exige examinar con cuidado su diseño y conclusiones."],
      correcta: 3,
      explicacion: "La calidad de un estudio depende de su diseño, tamaño, rigor metodológico y revisión por pares, no del titular. Un estudio con 5000 participantes, revisado por expertos y sin conflicto de interés ofrece evidencia más sólida que uno pequeño financiado por una empresa interesada en el resultado. Esto no significa que todo estudio financiado por la industria sea falso, pero sí que debe leerse con especial atención a sus métodos y conclusiones. No hay razón para igualar el peso de ambos ni para dar más valor al financiado solo porque usa «bebidas reales»."
    },
    {
      tema: "cts",
      habilidad: "Análisis sistémico · Tecnología y ambiente",
      dificultad: "Difícil",
      texto: "Un gobierno quiere reducir el consumo de combustible de los automóviles y entrega incentivos para que las personas compren autos más eficientes. Un ingeniero advierte: «Si cada kilómetro cuesta menos, es posible que la gente maneje más distancia y compre más autos; entonces el ahorro total de combustible puede ser menor de lo esperado». Para que el plan funcione de verdad, propone combinarlo con otras medidas.",
      pregunta: "¿Qué combinación sería más coherente con la advertencia del ingeniero?",
      opciones: ["Incentivar autos eficientes junto con transporte público, ciclovías y medidas que desincentiven los viajes innecesarios en auto particular.", "Incentivar solo la compra de autos eficientes y no hacer nada más, porque la tecnología por sí sola siempre resuelve el problema.", "Dar incentivos para autos eficientes y al mismo tiempo bajar el precio de la gasolina para que la gente viaje más.", "Prohibir toda investigación sobre motores eficientes, porque mejorar la tecnología siempre aumenta la contaminación."],
      correcta: 0,
      explicacion: "El ingeniero describe un efecto rebote: si el uso del auto se vuelve más barato por kilómetro, algunas personas pueden aumentar la distancia recorrida o el número de vehículos, y reducir el ahorro total. Por eso la eficiencia tecnológica debe acompañarse de medidas sobre la demanda: transporte público atractivo, ciclovías seguras y desincentivos al uso innecesario del auto particular. Confiar solo en la tecnología o abaratar la gasolina agravaría el rebote, y prohibir la investigación en eficiencia sería contraproducente."
    },
    {
      tema: "cts",
      habilidad: "Evaluación ética · Datos genéticos",
      dificultad: "Difícil",
      texto: "Una empresa ofrece un test genético recreativo muy económico: analiza muestras de saliva y promete revelar el origen familiar y riesgos de salud. Para obtener el precio bajo, el usuario debe aceptar que la empresa almacene su muestra y su información genética y que pueda compartirlas con «socios de investigación». La información genética es única de cada persona y puede revelar datos sobre sus familiares.",
      pregunta: "¿Cuál es la precaución más importante antes de aceptar?",
      opciones: ["Enviar la muestra de un familiar sin avisarle, porque el precio es muy bajo y el resultado es interesante.", "Aceptar sin leer los términos, porque los datos genéticos no pueden identificar a ninguna persona.", "Conservar la muestra en casa y aun así esperar que la empresa no use los datos compartidos.", "Leer y comprender quién usará los datos, para qué y con quién se compartirán, y valorar que los datos genéticos son sensibles, pueden afectar a familiares y son difíciles de cambiar si se filtran."],
      correcta: 3,
      explicacion: "La información genética es personal e identificable, puede revelar información de salud y de los familiares biológicos, y no se puede «cambiar» como una contraseña si se filtra. Por eso, antes de aceptar, importa entender el consentimiento: almacenamiento, usos, socios, duración y posibilidad de retirar la muestra o los datos. Enviar la muestra de otro sin permiso vulnera su autonomía; los datos genéticos sí permiten identificar a personas; y conservar la saliva no impide que la empresa use la información una vez enviada."
    },
    {
      tema: "cts",
      habilidad: "Razonamiento probabilístico · Pruebas diagnósticas",
      dificultad: "Difícil",
      texto: "Se propone usar una prueba para detectar una enfermedad poco frecuente, que afecta a 1 de cada 1000 personas. La prueba detecta correctamente al 99 % de las personas enfermas y da un resultado positivo falso al 5 % de las personas sanas. Se aplica la prueba a toda una población y una persona recibe un resultado positivo, sin tener otros síntomas ni factores de riesgo.",
      pregunta: "Aproximadamente, ¿qué probabilidad hay de que esa persona tenga realmente la enfermedad?",
      opciones: ["Cerca del 99 %, porque la prueba detecta al 99 % de los enfermos.", "Cerca del 50 %, porque hay igual número de resultados correctos e incorrectos.", "Cerca del 2 %, porque en 1000 personas habría 1 enfermo detectado y unos 50 sanos con falso positivo.", "Cerca del 95 %, porque la prueba solo falla en el 5 % de los casos."],
      correcta: 2,
      explicacion: "Supongamos 1000 personas: 1 está enferma y la prueba la detecta (99 % de sensibilidad), así que hay aproximadamente 1 positivo verdadero. De las 999 personas sanas, el 5 % da positivo falso: unas 50 personas. En total hay unos 51 positivos, de los cuales solo 1 tiene la enfermedad: 1 ÷ 51 ≈ 0,02, es decir, cerca del 2 %. En poblaciones con baja prevalencia, la mayoría de los positivos son falsos positivos aunque la prueba sea bastante buena. El 99 % es la sensibilidad (probabilidad de positivo si está enfermo), no la probabilidad de estar enfermo si el resultado es positivo; el 95 % es la especificidad, que se refiere a los sanos."
    },
    {
      tema: "cts",
      habilidad: "Ciencia, tecnología y sociedad · Acceso a medicamentos",
      dificultad: "Difícil",
      texto: "Un medicamento eficaz contra una enfermedad grave fue desarrollado con financiación pública y luego patentado por una empresa que fijó un precio muy alto. Muchos pacientes de países de bajos ingresos no pueden pagarlo. Varios gobiernos discuten otorgar licencias obligatorias para que otras empresas lo fabriquen pagando una compensación al titular de la patente.",
      pregunta: "¿Cuál análisis expresa mejor la tensión que se presenta?",
      opciones: ["Las patentes buscan incentivar la innovación y recuperar la inversión, pero el acceso a medicamentos esenciales también es un interés público; las licencias obligatorias buscan un equilibrio entre ambos.", "Las patentes solo benefician a los pacientes y nunca generan conflictos con el acceso a la salud.", "Las licencias obligatorias equivalen a robar la invención, porque el conocimiento científico no tiene ninguna dimensión pública.", "Como el medicamento se desarrolló con fondos públicos, las empresas no deberían tener ningún papel en su producción ni en su distribución."],
      correcta: 0,
      explicacion: "La propiedad intelectual busca incentivar la inversión en investigación y desarrollo, pero cuando se trata de medicamentos esenciales choca con el derecho a la salud. Las licencias obligatorias son un mecanismo legal, reconocido en acuerdos internacionales, que permite fabricar el producto pagando una compensación al titular de la patente, para hacerlo más accesible en situaciones justificadas. Negar que exista conflicto, llamar «robo» a una figura legal o excluir por completo a la industria de la producción son posturas extremas que ignoran la complejidad del problema."
    },
    {
      tema: "cts",
      habilidad: "Análisis de relaciones · Salud y biodiversidad",
      dificultad: "Difícil",
      texto: "En una región se fragmentaron extensamente los bosques para abrir carreteras, cultivar y criar ganado. Al mismo tiempo, aumentó la caza y el comercio de animales silvestres, y hubo más contactos entre personas, animales domésticos y fauna silvestre. Un equipo de epidemiólogos advierte que esto eleva el riesgo de aparición de nuevas enfermedades infecciosas en humanos.",
      pregunta: "¿Cuál es la mejor explicación de esa advertencia?",
      opciones: ["Los virus solo aparecen en laboratorios, así que la destrucción de bosques no tiene relación con las enfermedades infecciosas.", "Al alterar los ecosistemas y acercar la fauna silvestre a las personas y al ganado, aumentan las oportunidades de que los microorganismos pasen de un hospedero a otro y se propaguen.", "La fragmentación del bosque elimina automáticamente todos los microorganismos que viven en la fauna silvestre.", "Las enfermedades infecciosas solo se transmiten entre humanos y no existen patógenos que circulen en otros animales."],
      correcta: 1,
      explicacion: "Muchas enfermedades infecciosas emergentes son zoonóticas, es decir, se originan en animales y pueden pasar a las personas. La deforestación, la apertura de carreteras, la ganadería y el comercio de fauna cambian el hábitat y aumentan el contacto entre personas, animales domésticos y animales silvestres, lo que facilita el salto de patógenos entre hospederos y su propagación. No hace falta imaginar laboratorios ni afirmar que todo microorganismo desaparece; de hecho, la mayoría de los virus y otros patógenos no se originan en laboratorios y sí existen patógenos que circulan en animales."
    },
    {
      tema: "cts",
      habilidad: "Evaluación ética · Experimentación con animales",
      dificultad: "Difícil",
      texto: "Un laboratorio prueba un nuevo cosmético en conejos para evaluar si irrita la piel. Un grupo de científicos propone reemplazar parte de esas pruebas por modelos de piel humana reconstituida en el laboratorio. El modelo no permite evaluar todos los efectos que ocurrirían en un organismo completo, pero reproduce mejor la piel humana y evita el sufrimiento de animales en esos ensayos.",
      pregunta: "¿Cuál es la evaluación más adecuada de la propuesta?",
      opciones: ["Es inútil porque un modelo de laboratorio nunca puede aportar información sobre la piel humana.", "Debe reemplazar todas las pruebas en animales para cualquier sustancia, porque un modelo de piel basta para estudiar todos los efectos de un producto.", "Es peor que las pruebas en conejos, porque la piel del conejo reproduce mejor las reacciones de la piel humana que un modelo de laboratorio.", "Es una alternativa valiosa que puede reducir el sufrimiento animal y ser más relevante para la piel humana, pero debe validarse y combinarse con otros estudios según el principio de las 3R."],
      correcta: 3,
      explicacion: "Los modelos de piel humana reconstituida pueden ser más representativos de la respuesta humana que la piel de un conejo y evitar dolor innecesario en animales. Sin embargo, un modelo in vitro no reproduce todo el organismo (absorción, metabolismo, efectos sistémicos), así que no sustituye cualquier estudio. El principio de las 3R (reemplazar, reducir y refinar) propone usar métodos alternativos cuando sea posible, reducir el número de animales y mejorar su bienestar cuando aún sean necesarios. Las otras opciones niegan el valor del modelo, exageran su alcance o confunden la relevancia de los modelos con la similitud superficial."
    }
  ],

  "colombia/saber11/ingles": [
    {
      tema: "vocabulario",
      habilidad: "Vocabulary in context",
      dificultad: "Fácil",
      pregunta: "Choose the word that best completes the sentence: «My sister is a very ______ person: she always shares her food with others.»",
      opciones: ["selfish", "generous", "lazy", "shy"],
      correcta: 1,
      explicacion: "La pista es «she always shares her food with others» (siempre comparte su comida con los demás). La palabra que describe a alguien que comparte es generous (generosa). Selfish significa egoísta, lazy significa perezoso o perezosa, y shy significa tímido o tímida."
    },
    {
      tema: "vocabulario",
      habilidad: "Word categories",
      dificultad: "Fácil",
      pregunta: "Which word does NOT belong to the same category as the others?",
      opciones: ["apple", "orange", "grape", "carrot"],
      correcta: 3,
      explicacion: "Apple (manzana), orange (naranja) y grape (uva) son frutas. Carrot (zanahoria) es una verdura, así que es la palabra que no pertenece al mismo grupo."
    },
    {
      tema: "gramatica",
      habilidad: "Present simple",
      dificultad: "Fácil",
      pregunta: "Choose the correct option: «Every morning, Laura ______ to school by bus.»",
      opciones: ["go", "going", "goes", "gone"],
      correcta: 2,
      explicacion: "La oración habla de una rutina («Every morning») y el sujeto es Laura, tercera persona del singular (she). En presente simple, los verbos en tercera persona singular agregan -s o -es: go se convierte en goes. Go se usa con I, you, we y they; going necesita un auxiliar como is; gone es el participio pasado."
    },
    {
      tema: "gramatica",
      habilidad: "Past simple questions",
      dificultad: "Medio",
      pregunta: "Read the answer: «They visited their grandparents last weekend.» Which question is correct for this answer?",
      opciones: ["Who did they visit last weekend?", "Who visited they last weekend?", "Where did they visited their grandparents?", "What did they visit their grandparents?"],
      correcta: 0,
      explicacion: "La respuesta dice a quién visitaron: their grandparents. Para preguntar por una persona que es el objeto de la visita se usa Who + did + sujeto + verbo en forma base: Who did they visit...? Las demás tienen errores: en la segunda el orden es incorrecto; en la tercera se usa visited después de did y Where no corresponde a la respuesta; en la cuarta What no tiene sentido con la respuesta dada."
    },
    {
      tema: "lectura",
      habilidad: "Reading comprehension",
      dificultad: "Medio",
      texto: "Tom usually walks to work because his office is only ten minutes from his house. However, it has been raining heavily all week, so this morning he decided to take the bus. He arrived on time, but he hopes the weather improves soon so he can walk again.",
      pregunta: "Why did Tom take the bus this morning?",
      opciones: ["His office is far from his house.", "It was raining heavily.", "He woke up late.", "He wanted to arrive early."],
      correcta: 1,
      explicacion: "El texto dice que ha estado lloviendo mucho toda la semana y que, por eso, esta mañana Tom decidió tomar el bus («it has been raining heavily all week, so this morning he decided to take the bus»). No es porque la oficina quede lejos: el texto dice que está a diez minutos. Que se despertó tarde o que quería llegar temprano no aparece en el texto."
    },

    {
      tema: "lectura",
      habilidad: "Notice · Purpose",
      dificultad: "Fácil",
      texto: "Read this notice and answer the question.",
      visual: {
        tipo: "infografia",
        estilo: "aviso",
        titulo: "NOTICE",
        descripcion: "Aviso en inglés titulado «NOTICE»: «Water service interruption. Tuesday, 8:00 a.m. to 2:00 p.m. Our building will not have water while workers repair the main pipe. Please keep some water for basic needs such as drinking and cooking. Building administration.»",
        subtitulo: "Water service interruption",
        bloques: [
          {
            dato: "Tuesday",
            titulo: "8:00 a.m. – 2:00 p.m.",
            texto: "Our building will not have water while workers repair the main pipe."
          },
          {
            titulo: "Please save water",
            texto: "Keep some water for basic needs such as drinking and cooking."
          }
        ],
        nota: "Building administration"
      },
      pregunta: "What is the main purpose of this notice?",
      opciones: ["To explain how to repair a water pipe at home.", "To inform residents about a water service interruption on Tuesday.", "To invite people to a competition about saving water.", "To advertise a new water company in the building."],
      correcta: 1,
      explicacion: "El aviso informa que el edificio no tendrá agua el martes de 8:00 a. m. a 2:00 p. m. porque unos trabajadores repararán la tubería principal, y pide guardar agua para necesidades básicas como beber y cocinar. Por eso su propósito principal es informar a los residentes sobre la interrupción del servicio. No explica cómo reparar tuberías en casa, no invita a una competencia ni promociona una empresa de agua."
    },

    {
      tema: "lectura",
      habilidad: "Conversation · Best response",
      dificultad: "Medio",
      texto: "Read the text messages and choose the best reply for Sofía.",
      visual: {
        tipo: "infografia",
        estilo: "mensaje",
        titulo: "Text messages",
        descripcion: "Conversación en inglés por mensajes de texto. Sofía escribe: «Daniel, can you help me with my English homework tonight?». Daniel responde: «Sorry, I can't. I have basketball practice until eight. How about tomorrow afternoon?». La nota indica: «Choose Sofía's best reply.».",
        subtitulo: "Monday, 4:05 p.m.",
        bloques: [
          {
            titulo: "Sofía",
            texto: "Daniel, can you help me with my English homework tonight?"
          },
          {
            titulo: "Daniel",
            texto: "Sorry, I can't. I have basketball practice until eight. How about tomorrow afternoon?"
          }
        ],
        nota: "Choose Sofía's best reply."
      },
      pregunta: "Which message is the best reply for Sofía?",
      opciones: ["Sure! Tomorrow afternoon is fine. Thanks!", "You're welcome. I have basketball practice too.", "Sorry, I can't. I have basketball practice until eight.", "No problem. I don't like English homework."],
      correcta: 0,
      explicacion: "Sofía pide ayuda con su tarea de inglés para esta noche. Daniel no puede porque tiene entrenamiento de baloncesto hasta las ocho y propone estudiar mañana por la tarde («How about tomorrow afternoon?»). La respuesta más adecuada es aceptar esa propuesta: «Sure! Tomorrow afternoon is fine. Thanks!». «You're welcome» se usa para responder a un agradecimiento, no para aceptar una propuesta; la tercera repite la disculpa de Daniel y no responde a la propuesta; y la última no tiene relación con la conversación."
    },

    {
      tema: "lectura",
      habilidad: "Schedule · Literal reading",
      dificultad: "Fácil",
      texto: "Read the school clubs schedule and answer the question.",
      tabla: {
        encabezados: ["Club", "Day and time", "Place"],
        filas: [
          ["Photography", "Monday, 3:15 – 4:15 p.m.", "Room 105"],
          ["Chess", "Wednesday, 3:15 – 4:15 p.m.", "Library"],
          ["Robotics", "Thursday, 3:15 – 4:45 p.m.", "Science lab"],
          ["Music", "Friday, 2:30 – 3:30 p.m.", "Room 210"]
        ]
      },
      pregunta: "Ana wants to join a club that meets in the library. Which club can she join, and when does it meet?",
      opciones: ["Photography, on Monday from 3:15 to 4:15 p.m.", "Robotics, on Thursday from 3:15 to 4:45 p.m.", "Chess, on Wednesday from 3:15 to 4:15 p.m.", "Music, on Friday from 2:30 to 3:30 p.m."],
      correcta: 2,
      explicacion: "Según la tabla, el club Chess se reúne en la biblioteca (Library) los miércoles (Wednesday) de 3:15 a 4:15 p. m. Photography se reúne en el salón 105, Robotics en el laboratorio de ciencias y Music en el salón 210, así que ninguno de esos clubs cumple la condición de reunirse en la biblioteca."
    },

    {
      tema: "lectura",
      habilidad: "Poster · Main purpose",
      dificultad: "Medio",
      texto: "Read the poster and answer the question.",
      visual: {
        tipo: "infografia",
        estilo: "afiche",
        titulo: "Green Club: Clean-up Day",
        descripcion: "Afiche en inglés del Green Club titulado «Clean-up Day», con el lema «Let's take care of our neighborhood!». Invita a participar el sábado 16 de mayo de 9:00 a. m. a 12:00 p. m. (mediodía); el punto de encuentro es la entrada del parque, donde se recogerán plástico y papel. Pide llevar guantes y una bolsa reutilizable, usar ropa y zapatos cómodos y llevar gorra. Después habrá refrigerios gratis, música y juegos para los voluntarios a las 12:00 p. m. Organiza el Green Club del Colegio San Rafael y pide inscribirse con el director de curso.",
        subtitulo: "Let's take care of our neighborhood!",
        bloques: [
          {
            dato: "Saturday, May 16",
            titulo: "9:00 a.m. – 12:00 p.m.",
            texto: "Meet at the park entrance. We will collect plastic and paper."
          },
          {
            dato: "Bring",
            titulo: "Gloves and a reusable bag",
            texto: "Wear comfortable clothes and shoes, and bring a hat."
          },
          {
            dato: "After",
            titulo: "Free snacks for volunteers",
            texto: "Music and games at 12:00 p.m."
          }
        ],
        nota: "Organized by the Green Club of Colegio San Rafael. Sign up with your homeroom teacher."
      },
      pregunta: "What is the main purpose of this poster?",
      opciones: ["To sell gloves and bags for a school event.", "To announce that the neighborhood park will close on Saturday.", "To explain how to recycle plastic and paper at home.", "To invite students to help clean up the neighborhood park."],
      correcta: 3,
      explicacion: "El afiche del Green Club invita a participar en el Clean-up Day el sábado 16 de mayo, con encuentro en la entrada del parque para recoger plástico y papel. Por eso su propósito principal es invitar a los estudiantes a ayudar a limpiar el parque del barrio. No vende guantes ni bolsas, no anuncia que el parque cerrará y no explica cómo reciclar en casa."
    },

    {
      tema: "gramatica",
      habilidad: "Past continuous in context",
      dificultad: "Medio",
      texto: "Last Saturday, my family and I visited my grandmother in the countryside. My father drove us there in his car because the bus was full. When we arrived, my grandmother ______ lunch. After lunch, we walked around her garden and took many photos. We went home at 6:00 p.m.",
      pregunta: "Which option correctly completes the text?",
      opciones: ["was cooking", "cooks", "is cooking", "has cooked"],
      correcta: 0,
      explicacion: "El texto cuenta una historia en pasado («Last Saturday», «visited», «drove», «arrived»). La acción de preparar el almuerzo estaba en curso cuando la familia llegó, así que se usa el pasado continuo: «When we arrived, my grandmother was cooking lunch». «Cooks» es presente simple; «is cooking» es presente continuo; y «has cooked» es presente perfecto, que no corresponde a una narración de un hecho terminado en el pasado."
    },
    {
      tema: "vocabulario",
      habilidad: "Vocabulario en contexto (adjetivos de personalidad)",
      dificultad: "Fácil",
      pregunta: "Choose the word that best completes the sentence: «Julia is a very ______ person. She always tells the truth, even when it is difficult.»",
      opciones: ["dishonest", "honest", "forgetful", "impatient"],
      correcta: 1,
      explicacion: "La oración dice que Julia siempre dice la verdad («always tells the truth»), incluso cuando es difícil; la palabra que describe a alguien que dice la verdad es honest (honesta). Dishonest significa deshonesta y contradice la pista; forgetful significa olvidadiza e impatient significa impaciente, rasgos que no tienen relación con decir la verdad."
    },
    {
      tema: "vocabulario",
      habilidad: "Vocabulario en contexto (lugares y productos)",
      dificultad: "Fácil",
      pregunta: "Choose the word that best completes the sentence: «You can buy fresh bread, cakes and cookies at the ______ on the corner.»",
      opciones: ["bookstore", "drugstore", "bakery", "post office"],
      correcta: 2,
      explicacion: "El pan fresco, los pasteles y las galletas se compran en una bakery (panadería). Bookstore es librería, drugstore es farmacia y post office es oficina de correos; en ninguno de esos lugares se venden esos productos."
    },
    {
      tema: "vocabulario",
      habilidad: "Vocabulario en contexto (antónimos)",
      dificultad: "Fácil",
      pregunta: "Choose the word that is the OPPOSITE of «early» in the sentence: «I usually get up early on weekdays.»",
      opciones: ["late", "soon", "fast", "slow"],
      correcta: 0,
      explicacion: "Early significa temprano, y su antónimo es late (tarde): «I usually get up late on weekdays» expresa la idea contraria. Soon significa pronto (dentro de poco tiempo), fast significa rápido y slow significa lento; ninguno se opone a levantarse temprano."
    },
    {
      tema: "vocabulario",
      habilidad: "Vocabulario en contexto (clima)",
      dificultad: "Fácil",
      pregunta: "Choose the word that best completes the sentence: «Take your umbrella with you. It is very ______ today, and you could get wet.»",
      opciones: ["sunny", "windy", "cloudy", "rainy"],
      correcta: 3,
      explicacion: "Las pistas son el paraguas y el riesgo de mojarse («you could get wet»), así que el clima es rainy (lluvioso). Sunny significa soleado, windy ventoso y cloudy nublado; aunque en un día ventoso o nublado hay que abrigarse, ninguno de esos días obliga a llevar paraguas para no mojarse."
    },
    {
      tema: "vocabulario",
      habilidad: "Vocabulario en contexto (phrasal verbs)",
      dificultad: "Medio",
      pregunta: "Choose the word or phrase that best completes the sentence: «Please ______ the lights when you leave the room to save electricity.»",
      opciones: ["turn on", "turn off", "look for", "put on"],
      correcta: 1,
      explicacion: "Para ahorrar electricidad al salir de una habitación hay que apagar la luz, es decir, turn off. Turn on significa encender (lo contrario); look for significa buscar; put on significa ponerse ropa o encender un aparato, pero no se usa con «the lights» para expresar apagarlas."
    },
    {
      tema: "vocabulario",
      habilidad: "Vocabulario en contexto (collocations)",
      dificultad: "Medio",
      pregunta: "Choose the verb that best completes the sentence: «Daniel promised to help his sister, and he always ______ his promises.»",
      opciones: ["keeps", "does", "takes", "makes"],
      correcta: 0,
      explicacion: "En inglés la combinación correcta es keep a promise (cumplir una promesa), por eso la forma es «he always keeps his promises». Do y take no forman esa expresión, y make a promise significa hacer una promesa, no cumplirla."
    },
    {
      tema: "vocabulario",
      habilidad: "Vocabulario en contexto (palabras confundibles)",
      dificultad: "Medio",
      pregunta: "Choose the word that best completes the sentence: «Can I ______ your calculator? I forgot mine at home.»",
      opciones: ["lend", "rent", "borrow", "owe"],
      correcta: 2,
      explicacion: "Quien pide el objeto para usarlo y devolverlo después dice borrow (pedir prestado): «Can I borrow your calculator?». Lend significa prestar (darlo a otra persona), así que la oración tendría que ser «Can you lend me your calculator?». Rent significa alquilar y owe significa deber dinero; ninguno describe pedir una calculadora prestada."
    },
    {
      tema: "vocabulario",
      habilidad: "Vocabulario en contexto (adjetivos)",
      dificultad: "Medio",
      pregunta: "Choose the word that best completes the sentence: «The bus was very ______ this morning; there were no free seats.»",
      opciones: ["empty", "quiet", "crowded", "cheap"],
      correcta: 2,
      explicacion: "La pista «there were no free seats» (no había asientos libres) indica que el bus estaba lleno de gente, es decir, crowded. Empty significa vacío (lo contrario), quiet significa silencioso y cheap significa barato; ninguno explica la falta de asientos disponibles."
    },
    {
      tema: "vocabulario",
      habilidad: "Vocabulario en contexto (expresiones con preposición)",
      dificultad: "Medio",
      pregunta: "Choose the word that best completes the sentence: «Sara is very ______ of animals: she has three dogs, two cats and a parrot.»",
      opciones: ["tired", "proud", "full", "fond"],
      correcta: 3,
      explicacion: "La expresión be fond of significa ser aficionado a algo o quererlo mucho; tener tres perros, dos gatos y un loro confirma que Sara es muy amante de los animales. Be tired of significa estar cansada de, be proud of significa estar orgullosa de algo que se ha logrado y be full of significa estar lleno de; ninguna de estas expresiones indica cariño por los animales."
    },
    {
      tema: "vocabulario",
      habilidad: "Vocabulario en contexto (adjetivos en -ing y -ed)",
      dificultad: "Medio",
      pregunta: "Choose the word that best completes the sentence: «Nobody understood the instructions; in fact, they were completely ______.»",
      opciones: ["confused", "confusing", "comfortable", "careful"],
      correcta: 1,
      explicacion: "El sujeto «they» se refiere a las instrucciones, que son las que causan la confusión; para describir lo que causa esa sensación se usa el adjetivo en -ing: confusing (confusas). Confused describe a una persona que se siente confundida; comfortable significa cómodo y careful significa cuidadoso, sentidos que no encajan con «nobody understood»."
    },
    {
      tema: "vocabulario",
      habilidad: "Vocabulario en contexto (sustantivos)",
      dificultad: "Medio",
      pregunta: "Choose the word that best completes the sentence: «Read the ______ carefully before you take the medicine.»",
      opciones: ["recipe", "advertisement", "instructions", "dictionary"],
      correcta: 2,
      explicacion: "Lo que se lee antes de tomar un medicamento son las instrucciones (instructions), que indican cómo y cuánto tomar. Recipe es una receta de cocina, advertisement es un anuncio publicitario y dictionary es un diccionario; ninguno da indicaciones sobre cómo tomar un medicamento."
    },
    {
      tema: "vocabulario",
      habilidad: "Vocabulario en contexto (verbos)",
      dificultad: "Difícil",
      pregunta: "Choose the word that best completes the sentence: «The town council decided to ______ the old library because repairing it would cost too much.»",
      opciones: ["decorate", "demolish", "donate", "discover"],
      correcta: 1,
      explicacion: "Si reparar la biblioteca vieja costaría demasiado, la decisión lógica del concejo es derribarla, es decir, demolish (demoler). Decorate significa decorar, donate significa donar y discover significa descubrir; ninguna de esas acciones responde a la razón económica introducida por «because repairing it would cost too much»."
    },
    {
      tema: "vocabulario",
      habilidad: "Vocabulario en contexto (adjetivos de carácter)",
      dificultad: "Difícil",
      pregunta: "Choose the word that best completes the sentence: «Unlike their mother, who is very talkative, the twins are quite ______ and rarely speak in public.»",
      opciones: ["outgoing", "cheerful", "reserved", "generous"],
      correcta: 2,
      explicacion: "El contraste con «very talkative» (muy habladora) y la pista «rarely speak in public» (rara vez hablan en público) indican que los gemelos son poco comunicativos, es decir, reserved (reservados). Outgoing significa extrovertido, que es lo contrario; cheerful significa alegre y generous significa generoso, rasgos que no se oponen a ser hablador."
    },
    {
      tema: "vocabulario",
      habilidad: "Vocabulario en contexto (adjetivos)",
      dificultad: "Difícil",
      pregunta: "Choose the word that best completes the sentence: «The scientist's discovery was so ______ that it changed the way doctors treat the disease.»",
      opciones: ["ordinary", "harmful", "temporary", "significant"],
      correcta: 3,
      explicacion: "La pista «it changed the way doctors treat the disease» (cambió la forma en que los médicos tratan la enfermedad) indica que el descubrimiento fue importante, es decir, significant (significativo). Ordinary significa común u ordinario, harmful significa dañino y temporary significa temporal; ninguno de estos sentidos justifica un cambio tan grande en el tratamiento."
    },
    {
      tema: "gramatica",
      habilidad: "Presente continuo",
      dificultad: "Fácil",
      pregunta: "Choose the correct option: «Look! The children ______ in the garden right now.»",
      opciones: ["play", "plays", "are playing", "played"],
      correcta: 2,
      explicacion: "«Look!» y «right now» indican una acción que está ocurriendo en este momento, por lo que se usa el presente continuo: are playing. Play es presente simple con I/you/we/they; plays es presente simple con he/she/it; played es pasado simple y no corresponde a una acción actual."
    },
    {
      tema: "gramatica",
      habilidad: "There is / There are",
      dificultad: "Fácil",
      pregunta: "Choose the correct option: «There ______ many students waiting outside the classroom.»",
      opciones: ["is", "are", "was", "be"],
      correcta: 1,
      explicacion: "El sustantivo que sigue es «many students», en plural, y la oración está en presente; por eso se usa There are. There is se usa con sustantivos singulares o incontables; was es pasado singular y no concuerda con el plural; be es la forma base y necesita otro verbo o auxiliar."
    },
    {
      tema: "gramatica",
      habilidad: "Comparativos",
      dificultad: "Fácil",
      pregunta: "Choose the correct option: «This backpack is ______ than the one I bought last year.»",
      opciones: ["cheap", "cheapest", "more cheap", "cheaper"],
      correcta: 3,
      explicacion: "La palabra «than» indica una comparación entre dos mochilas. Los adjetivos cortos como cheap forman el comparativo agregando -er: cheaper. Cheap es la forma base, cheapest es el superlativo (el más barato) y more cheap es incorrecto porque los adjetivos de una sílaba no llevan «more»."
    },
    {
      tema: "gramatica",
      habilidad: "Palabras interrogativas",
      dificultad: "Fácil",
      pregunta: "Choose the correct option: «______ do you usually go to school? — By bus.»",
      opciones: ["How", "What", "Where", "When"],
      correcta: 0,
      explicacion: "La respuesta «By bus» indica el medio o la manera de ir al colegio, así que la pregunta correcta es con How (¿Cómo?). What pregunta qué, Where pregunta dónde y When pregunta cuándo; ninguna de ellas se responde con «By bus»."
    },
    {
      tema: "gramatica",
      habilidad: "Pasado simple (verbos irregulares)",
      dificultad: "Medio",
      pregunta: "Choose the correct option: «Yesterday, Marta ______ a beautiful dress for the party.»",
      opciones: ["buy", "buys", "boughted", "bought"],
      correcta: 3,
      explicacion: "«Yesterday» indica pasado simple. El verbo buy es irregular y su pasado es bought, no «boughted» ni «buyed». Buy es presente para I/you/we/they, buys es presente para he/she/it y boughted no existe en inglés."
    },
    {
      tema: "gramatica",
      habilidad: "Presente perfecto con just",
      dificultad: "Medio",
      pregunta: "Choose the correct option: «The bus ______ just left; you will have to wait for the next one.»",
      opciones: ["have", "did", "has", "is"],
      correcta: 2,
      explicacion: "El presente perfecto se forma con have/has + participio pasado, y «just» (acabar de) es una expresión típica de este tiempo. Con el sujeto «The bus» (he/she/it) se usa has: has just left. Have se usa con I/you/we/they; did acompaña al verbo en forma base (did leave), no a un participio como left; is no forma el presente perfecto."
    },
    {
      tema: "gramatica",
      habilidad: "Futuro con be going to",
      dificultad: "Medio",
      pregunta: "Choose the correct option: «Look at those dark clouds! It ______ rain.»",
      opciones: ["is going to", "goes to", "is going", "will to"],
      correcta: 0,
      explicacion: "La evidencia presente («those dark clouds») permite predecir lo que va a pasar, y para predicciones basadas en evidencia se usa be going to + verbo: is going to rain. Goes to no expresa futuro; is going está incompleto porque falta «to» antes de rain; will to es incorrecto porque «will» va seguido directamente del verbo en forma base."
    },
    {
      tema: "gramatica",
      habilidad: "Primer condicional",
      dificultad: "Medio",
      pregunta: "Choose the correct option: «If you ______ early, you will find good seats at the concert.»",
      opciones: ["arrives", "will arrive", "arrived", "arrive"],
      correcta: 3,
      explicacion: "Es un condicional real (primer condicional): en la cláusula con if se usa el presente simple y en la otra parte will + verbo. Con el sujeto you, el presente simple es arrive, sin -s. Arrives solo se usa con he/she/it; will arrive no se usa después de if en el primer condicional; arrived es pasado y no corresponde a una situación real posible."
    },
    {
      tema: "gramatica",
      habilidad: "Pronombres relativos",
      dificultad: "Medio",
      pregunta: "Choose the correct option: «This is the teacher ______ helped me prepare for the exam.»",
      opciones: ["which", "whose", "who", "where"],
      correcta: 2,
      explicacion: "El antecedente es «the teacher», una persona, y el pronombre cumple la función de sujeto del verbo helped; para personas se usa who. Which se usa para cosas, whose indica posesión (cuyo) y where indica lugar; ninguno sustituye a una persona como sujeto."
    },
    {
      tema: "gramatica",
      habilidad: "Preposiciones de tiempo",
      dificultad: "Medio",
      pregunta: "Choose the correct option: «My birthday is ______ August 12th.»",
      opciones: ["in", "at", "on", "by"],
      correcta: 2,
      explicacion: "Con fechas concretas que incluyen día y mes se usa la preposición on: on August 12th. In se usa con meses, años y estaciones (in August), at con horas (at 8:00) y by indica «para antes de» una fecha límite, no la fecha del cumpleaños."
    },
    {
      tema: "gramatica",
      habilidad: "Voz pasiva en pasado",
      dificultad: "Medio",
      pregunta: "Choose the correct option: «The new hospital ______ by the mayor last Monday.»",
      opciones: ["was opened", "opened", "is opened", "opens"],
      correcta: 0,
      explicacion: "El hospital no realiza la acción, sino que la recibe (fue inaugurado por el alcalde), y «last Monday» indica pasado. La voz pasiva en pasado se forma con was/were + participio: was opened. Opened es activo y necesitaría que el hospital fuera quien abre; is opened y opens están en presente y no concuerdan con «last Monday»."
    },
    {
      tema: "gramatica",
      habilidad: "Pasado continuo y pasado simple",
      dificultad: "Difícil",
      pregunta: "Choose the correct option: «While I ______ my homework, my brother was playing video games.»",
      opciones: ["did", "was doing", "am doing", "have done"],
      correcta: 1,
      explicacion: "«While» introduce una acción que estaba en curso en el pasado, al mismo tiempo que otra acción también en curso («was playing»). Por eso se usa el pasado continuo: was doing. Did es pasado simple y presentaría la tarea como un hecho puntual terminado; am doing es presente continuo y have done es presente perfecto, tiempos que no concuerdan con el pasado de la otra cláusula."
    },
    {
      tema: "gramatica",
      habilidad: "Estilo indirecto (reported speech)",
      dificultad: "Difícil",
      pregunta: "Choose the correct option: «Laura told me that she ______ tired and wanted to go home.»",
      opciones: ["is", "was", "were", "will be"],
      correcta: 1,
      explicacion: "En el estilo indirecto, cuando el verbo principal está en pasado (told), el presente del mensaje original («I am tired») retrocede al pasado: was. Is y will be conservan el presente y no concuerdan con told; were solo se usa con you, we o they, no con she."
    },
    {
      tema: "gramatica",
      habilidad: "Tercer condicional",
      dificultad: "Difícil",
      pregunta: "Choose the correct option: «If you had studied harder, you ______ the test.»",
      opciones: ["would pass", "will pass", "passed", "would have passed"],
      correcta: 3,
      explicacion: "El tercer condicional habla de una situación pasada que no ocurrió y de su consecuencia hipotética: if + had + participio, y would have + participio. Por eso la forma correcta es would have passed. Would pass corresponde al segundo condicional (situación hipotética presente), will pass al primer condicional y passed es pasado simple, que no completa la estructura condicional."
    },
    {
      tema: "lectura",
      habilidad: "Aviso escolar · Propósito",
      dificultad: "Fácil",
      texto: "SCHOOL SCIENCE FAIR\nThe annual Science Fair will take place on Friday, October 23, in the school gym. Visitors should enter through the main door near the cafeteria. Students can present their projects individually or in pairs. All projects must be registered with the science teacher by Monday, October 19. The fair starts at 9:00 a.m., and parents are welcome to visit from 2:00 p.m. to 4:00 p.m.",
      pregunta: "What is the notice mainly about?",
      opciones: ["The date and activities of the school Science Fair", "The steps to build a science project at home", "A meeting between parents and the science teacher", "A ticket sale for an event in the school gym"],
      correcta: 0,
      explicacion: "El aviso informa sobre la feria de ciencias anual: cuándo y dónde es (viernes 23 de octubre, en el gimnasio), cómo pueden participar los estudiantes (individualmente o en parejas), hasta cuándo inscribir los proyectos (lunes 19 de octubre) y cuándo pueden visitarla los padres. Por eso trata principalmente de la fecha y las actividades de la feria. No explica cómo construir un proyecto en casa, no convoca a una reunión con el profesor de ciencias y no anuncia venta de boletas."
    },
    {
      tema: "lectura",
      habilidad: "Correo informal · Detalle",
      dificultad: "Fácil",
      texto: "Hi Carlos,\nI'm having a small birthday picnic this Saturday at 1:00 p.m. in the city park. We will eat around 2:00 p.m., and we will play games after that. Could you bring a board game? I'll bring the food and drinks. If it rains, we will meet at my house instead. Please call me before Friday to confirm.\nSee you soon,\nLucía",
      pregunta: "What does Lucía ask Carlos to bring?",
      opciones: ["Food and drinks", "A board game", "A birthday cake", "Some chairs"],
      correcta: 1,
      explicacion: "Lucía le pregunta a Carlos «Could you bring a board game?» (¿podrías traer un juego de mesa?). La comida y las bebidas las lleva Lucía («I'll bring the food and drinks»), y ni el pastel de cumpleaños ni las sillas se mencionan en el mensaje."
    },
    {
      tema: "lectura",
      habilidad: "Historia breve · Inferencia",
      dificultad: "Medio",
      texto: "Miguel had been practicing for the school race for two months. Every afternoon, he ran five laps around the neighborhood park, even on days when he felt tired. On the day of the race, he was in second place until the last hundred meters. Then he remembered all those afternoons and started to run faster. He crossed the finish line first, only two seconds ahead of his friend Daniel. After the race, both boys laughed and hugged each other.",
      pregunta: "What does the story show about Miguel?",
      opciones: ["He achieved his goal because he trained hard every day.", "He won the race easily without any effort.", "He stopped practicing because he often felt tired.", "He finished the race behind his friend Daniel."],
      correcta: 0,
      explicacion: "Miguel practicó dos meses, corrió cinco vueltas cada tarde aunque estuviera cansado y, en la carrera, recordó esos entrenamientos y aceleró hasta cruzar primero la meta. El texto muestra que alcanzó su meta gracias a su esfuerzo constante. Las otras opciones se contradicen con el texto: no ganó sin esfuerzo, no dejó de practicar (corría incluso cuando se sentía cansado) y no quedó detrás de Daniel, sino dos segundos delante de él."
    },
    {
      tema: "lectura",
      habilidad: "Anuncio comunitario · Inferencia",
      dificultad: "Medio",
      texto: "Hello, students!\nDo you want to do something useful this summer? The community center is starting a small garden in the empty lot next to the library. Volunteers will plant tomatoes, lettuce and herbs, and they will take care of the garden two mornings a week. You do not need any experience: a local farmer will teach you everything you need to know. The first meeting is on Saturday, June 6, at 9:00 a.m. at the community center. Bring comfortable clothes, a hat and a bottle of water. If you want to join, send an email to garden@centrosocial.org before June 3.",
      pregunta: "What can a student without gardening experience do?",
      opciones: ["Wait until next summer to join the project.", "Visit the garden only to take photos.", "Pay for a gardening course at the library.", "Join the project, because a farmer will teach the necessary skills."],
      correcta: 3,
      explicacion: "El anuncio dice claramente: «You do not need any experience: a local farmer will teach you everything you need to know» (no necesitas experiencia: un agricultor local te enseñará todo lo que necesitas saber). Por eso un estudiante sin experiencia puede unirse y aprender allí. No se pide esperar al próximo verano ni pagar un curso, y los voluntarios no solo toman fotos: plantan y cuidan el jardín."
    },
    {
      tema: "lectura",
      habilidad: "Artículo · Idea principal",
      dificultad: "Medio",
      texto: "Scientists say that many teenagers do not get enough sleep. According to recent studies, students between 14 and 17 years old need about eight to ten hours of sleep every night, but most of them sleep only six or seven. One reason is that they use their phones late at night. The light from the screen makes the brain think it is still daytime. Another reason is that school starts very early. Experts recommend putting the phone away an hour before bed and going to sleep at the same time every day. They also say that sleeping well improves memory and concentration in class.",
      pregunta: "What is the main idea of the text?",
      opciones: ["Many teenagers do not sleep enough, and experts recommend habits to improve their rest.", "Teenagers should use their phones more at night to feel sleepy.", "Schools should start earlier so students can finish classes sooner.", "Scientists have discovered a new kind of sleep that improves memory."],
      correcta: 0,
      explicacion: "Todo el texto gira alrededor de un problema (muchos adolescentes duermen menos de lo que necesitan), sus causas (el celular en la noche y el inicio temprano del colegio) y las recomendaciones de los expertos (dejar el celular una hora antes de dormir y acostarse siempre a la misma hora). Las otras opciones no se sostienen: el texto recomienda usar menos el celular, no más; el inicio temprano del colegio se presenta como causa del problema, no como solución; y no se menciona ningún tipo nuevo de sueño."
    },
    {
      tema: "lectura",
      habilidad: "Blog de viaje · Vocabulario en contexto",
      dificultad: "Medio",
      texto: "Last month, my family and I visited a small town in the mountains. The roads were narrow and winding, so the trip took longer than we expected. However, the view was amazing: green hills, a river and a church built more than four hundred years ago. The people were very welcoming, and the food was delicious. We stayed in a small hotel run by an elderly couple. On the last day, it started to rain heavily, so we had to postpone our walk to the waterfall. We hope to return next year.",
      pregunta: "In the text, what does the word «postpone» mean?",
      opciones: ["Cancel something forever", "Move something to a later time", "Prepare something quickly", "Forget something important"],
      correcta: 1,
      explicacion: "El texto dice que empezó a llover muy fuerte el último día, «so we had to postpone our walk to the waterfall» (así que tuvimos que aplazar la caminata a la cascada). Postpone significa dejar algo para más tarde, no cancelarlo definitivamente; además, la familia espera volver el próximo año, lo que confirma que el paseo no se canceló para siempre. No significa preparar rápido ni olvidar."
    },
    {
      tema: "lectura",
      habilidad: "Aviso de biblioteca · Propósito",
      dificultad: "Medio",
      texto: "LIBRARY REMINDER\nAll books borrowed from the school library must be returned by Friday, November 28. If you need more time, you can renew a book online once. Students with overdue books will not be allowed to borrow new ones until they return them. Reference books and magazines cannot be taken home. Remember that the library closes at 4:00 p.m. on Fridays.",
      pregunta: "Why did the library write this reminder?",
      opciones: ["To announce the opening of a new school library", "To list the students who have overdue books", "To invite students to buy books and magazines", "To explain the rules and deadlines for borrowing books"],
      correcta: 3,
      explicacion: "El recordatorio explica las normas y fechas de la biblioteca: la fecha límite para devolver los libros (viernes 28 de noviembre), cómo renovarlos, qué pasa si están atrasados, que los libros de referencia y las revistas no se pueden llevar a casa y a qué hora cierra. Por eso su propósito es explicar las reglas y los plazos del préstamo. No anuncia una biblioteca nueva, no incluye una lista de estudiantes y no invita a comprar libros."
    },
    {
      tema: "lectura",
      habilidad: "Correo de solicitud · Detalle",
      dificultad: "Medio",
      texto: "Dear Ms. Ramírez,\nThank you for your email. I would like to apply for the position of student assistant in the school office. I am a tenth-grade student, and I can work from 12:00 p.m. to 1:00 p.m. every day. I am good with computers and I speak English and Spanish. Last year, I helped my mother with the paperwork in her small business, so I have some experience with office tasks. I have my own transportation and I guarantee I will always arrive on time. I would be happy to talk to you in person at any time this week.\nSincerely,\nAndrés Gómez",
      pregunta: "Why does Andrés mention his mother's business?",
      opciones: ["To show that he has some experience with office tasks", "To explain why he cannot work every day", "To ask for a higher salary in the school office", "To recommend his mother for the position"],
      correcta: 0,
      explicacion: "Andrés cuenta que el año pasado ayudó a su madre con el papeleo de su pequeño negocio y lo conecta explícitamente con la idea que quiere demostrar: «so I have some experience with office tasks» (así que tengo algo de experiencia en tareas de oficina). No lo menciona para justificar inasistencias (dice que puede trabajar todos los días de 12:00 a 1:00), ni para pedir más salario, ni para recomendar a su madre para el cargo."
    },
    {
      tema: "lectura",
      habilidad: "Historia breve · Inferencia",
      dificultad: "Difícil",
      texto: "When Elena moved to a new city to study at the university, she was excited but also nervous. She did not know anyone, and her first week of classes was confusing. She often ate lunch alone in the cafeteria and wrote long messages to her friends from high school. One afternoon, a classmate named Paula asked her to join a study group. Elena hesitated for a moment, but then she accepted. The group met twice a week, and Elena soon discovered that explaining difficult topics to others helped her understand them better. By the end of the semester, her grades had improved, and Paula had become one of her closest friends. Elena realized that stepping out of her comfort zone had been the best decision of the year.",
      pregunta: "What can be inferred from the end of the story?",
      opciones: ["Elena did not need her old friends anymore.", "Elena's grades did not change after she joined the group.", "Elena's decision to join the study group brought positive results.", "Paula invited Elena because Elena was the best student in the class."],
      correcta: 2,
      explicacion: "Al final del texto, después de unirse al grupo, «her grades had improved, and Paula had become one of her closest friends»; además, Elena concluye que salir de su zona de confort fue la mejor decisión del año. De ahí se infiere que aceptar la invitación le trajo resultados positivos en lo académico y en lo social. No se puede inferir que dejara de necesitar a sus antiguos amigos, que sus notas no cambiaron (sí mejoraron) ni que Paula la invitara por ser la mejor estudiante, pues eso no aparece en el texto."
    },
    {
      tema: "lectura",
      habilidad: "Artículo · Detalle",
      dificultad: "Difícil",
      texto: "Every year, millions of tons of plastic end up in the oceans. Much of this plastic breaks into tiny pieces called microplastics, which are almost impossible to see. Fish and other sea animals often mistake these pieces for food, and the plastic can enter the food chain. Some countries have banned single-use plastic bags and straws, but experts say this is not enough. They recommend reducing the production of plastic, designing products that can be reused, and improving recycling systems. However, they also point out that recycling alone will not solve the problem, because only a small percentage of plastic is actually recycled. For the experts, the most effective solution is to use much less plastic in the first place.",
      pregunta: "According to the text, why is recycling not enough to solve the plastic problem?",
      opciones: ["Because only a small percentage of plastic is really recycled.", "Because recycling is more expensive than producing new plastic.", "Because microplastics cannot enter the food chain.", "Because most countries have not banned plastic bags."],
      correcta: 0,
      explicacion: "El texto lo dice de forma explícita: «recycling alone will not solve the problem, because only a small percentage of plastic is actually recycled» (solo un pequeño porcentaje del plástico se recicla realmente). El costo del reciclaje no se menciona; decir que los microplásticos no pueden entrar en la cadena alimentaria contradice el texto, que afirma que sí pueden; y aunque algunos países han prohibido bolsas y pitillos, esa no es la razón que el texto da para explicar por qué el reciclaje es insuficiente."
    },
    {
      tema: "lectura",
      habilidad: "Texto de opinión · Propósito del autor",
      dificultad: "Difícil",
      texto: "Some people believe that high school students should spend their free time doing volunteer work. Others disagree. It is true that volunteering can teach students responsibility and help them understand the needs of their community. However, many students already have a heavy schedule of classes, homework and family duties. Forcing them to volunteer may turn a generous activity into just another obligation. In my opinion, schools should offer volunteer projects as an option, not as a requirement. Students who choose to participate will probably work with more enthusiasm and learn more from the experience. After all, true generosity comes from the desire to help, not from the need to complete a school task.",
      pregunta: "Which statement best summarizes the author's opinion?",
      opciones: ["Schools should organize more volunteer projects for teenagers.", "Volunteering is useless because students are too busy.", "Students must complete a school task to learn generosity.", "Volunteering should be offered as an option, not as a requirement."],
      correcta: 3,
      explicacion: "El autor reconoce que el voluntariado puede enseñar responsabilidad, pero sostiene que muchos estudiantes ya tienen una agenda pesada y que obligarlos puede convertirlo en una obligación más. Su tesis aparece explícita: «In my opinion, schools should offer volunteer projects as an option, not as a requirement», y la reafirma al final. Por eso la mejor síntesis es que el voluntariado debe ofrecerse como opción y no como requisito. No pide necesariamente más proyectos, sino que sean opcionales; no afirma que el voluntariado sea inútil, sino que obligarlo le quita valor; y precisamente rechaza que se convierta en una tarea escolar obligatoria."
    },
    {
      tema: "lectura",
      habilidad: "Artículo escolar · Vocabulario en contexto",
      dificultad: "Difícil",
      texto: "Last year, the students of a small school in the Andes decided to create a weather station on the roof. At first, the project seemed too ambitious. The students had no money for expensive equipment, so they built some of the instruments with recycled materials. They used plastic bottles to measure rain and an old thermometer to record temperature. Every morning, two students went up to the roof to write down the data. After several months, the school shared the information with a local university, and scientists were surprised by how accurate the records were. The project showed that curiosity and teamwork can be more valuable than expensive technology.",
      pregunta: "In the text, the word «ambitious» is closest in meaning to:",
      opciones: ["simple and inexpensive", "difficult and requiring a lot of effort", "boring and unnecessary", "dangerous and illegal"],
      correcta: 1,
      explicacion: "El texto dice que «the project seemed too ambitious» y enseguida explica que los estudiantes no tenían dinero para equipos costosos y que tuvieron que construir ellos mismos los instrumentos con materiales reciclados. Eso muestra que el proyecto era grande y difícil de realizar, es decir, «difícil y que exigía mucho esfuerzo». Simple and inexpensive sería lo contrario; boring and unnecessary y dangerous and illegal no tienen apoyo en el texto, pues el proyecto resultó valioso y fue elogiado por los científicos."
    }
  ],

  // ================= COLOMBIA · SABER 3° =================

  "colombia/saber3/lenguaje": [
    {
      tema: "semantico",
      habilidad: "Inferencia",
      dificultad: "Fácil",
      texto: "Una zorra vio unas uvas maduras colgando de una parra. Saltó una y otra vez, pero no logró alcanzarlas. Cansada, se alejó diciendo: «Esas uvas están verdes». Un pájaro que la escuchaba pensó: «Seguro que tiene hambre y no quiere aceptarlo».",
      pregunta: "Según el texto, ¿por qué la zorra dice que las uvas están verdes?",
      opciones: [
        "Porque las uvas todavía no están maduras.",
        "Porque ya había comido muchas uvas.",
        "Porque el pájaro le dijo que estaban verdes.",
        "Porque no quiere reconocer que no pudo alcanzarlas."
      ],
      correcta: 3,
      explicacion: "El texto dice que las uvas estaban maduras y que la zorra no logró alcanzarlas. El pájaro sospecha que tiene hambre y no quiere aceptarlo; por eso dice que están verdes, como excusa. Las demás opciones no aparecen en el texto: nadie le dijo que estaban verdes y no comió ninguna uva."
    },
    {
      tema: "semantico",
      habilidad: "Vocabulario en contexto",
      dificultad: "Medio",
      texto: "El viejo faro se alzaba testarudo sobre la roca, desafiando las olas más grandes del invierno.",
      pregunta: "¿Qué significa la palabra «testarudo» en el texto?",
      opciones: [
        "Brillante y limpio.",
        "Muy alto y delgado.",
        "Que se mantiene firme y no se rinde con facilidad.",
        "Que está abandonado y en ruinas."
      ],
      correcta: 2,
      explicacion: "El texto presenta al faro como alguien que «desafía las olas más grandes del invierno». Allí «testarudo» se usa como una imagen: significa que se mantiene firme y no cede. No se refiere a su brillo, a su altura ni a que esté abandonado."
    },
    {
      tema: "sintactico",
      habilidad: "Concordancia",
      dificultad: "Fácil",
      pregunta: "¿Cuál oración está escrita correctamente?",
      opciones: [
        "Los niños del pueblo jugaban felices en la plaza.",
        "Los niños del pueblo jugaba felices en la plaza.",
        "Los niños del pueblo jugaban feliz en la plaza.",
        "Los niños del pueblo jugaba feliz en la plaza."
      ],
      correcta: 0,
      explicacion: "El sujeto es «Los niños», que está en plural. Por eso el verbo debe ir en plural («jugaban») y el adjetivo también debe ir en plural («felices»). Las otras oraciones mezclan el singular y el plural."
    },
    {
      tema: "sintactico",
      habilidad: "Conectores",
      dificultad: "Medio",
      pregunta: "Completa la oración: «Ayer llovió todo el día; ______, la excursión se canceló».",
      opciones: ["además", "por eso", "sin embargo", "aunque"],
      correcta: 1,
      explicacion: "La lluvia es la causa de que se cancelara la excursión: hay una relación de causa y efecto. El conector que expresa consecuencia es «por eso». «Además» suma información; «sin embargo» y «aunque» expresan oposición o contraste."
    },
    {
      tema: "pragmatico",
      habilidad: "Propósito del texto",
      dificultad: "Fácil",
      texto: "AVISO\nEstudiantes de tercero: mañana no traigan los cuadernos. Solo necesitan el libro de cuentos y los colores.\nLa profesora.",
      pregunta: "¿Para qué sirve este texto?",
      opciones: [
        "Para contar un cuento escrito por la profesora.",
        "Para informar qué deben traer los estudiantes mañana.",
        "Para pedir a los estudiantes que no vayan a clases.",
        "Para enseñar a usar los colores."
      ],
      correcta: 1,
      explicacion: "El texto es un aviso de la profesora. Su propósito es decirles a los estudiantes qué materiales deben llevar mañana. No cuenta un cuento, no cancela las clases y no enseña a usar los colores."
    }
  ],

  "colombia/saber3/matematicas": [
    {
      tema: "numerico",
      habilidad: "Operaciones básicas",
      dificultad: "Fácil",
      pregunta: "Ana tenía 48 stickers y regaló 19 a su hermano. Después compró 7 más. ¿Cuántos stickers tiene ahora?",
      opciones: ["36", "29", "41", "74"],
      correcta: 0,
      explicacion: "Primero se resta lo que regaló: 48 − 19 = 29. Después se suma lo que compró: 29 + 7 = 36 stickers. La opción 29 es la cantidad antes de comprar y 74 resulta de sumar en lugar de restar lo que regaló."
    },
    {
      tema: "numerico",
      habilidad: "Multiplicación",
      dificultad: "Medio",
      pregunta: "En una granja hay 6 corrales y en cada corral hay 4 vacas. Si cada vaca produce 3 litros de leche al día, ¿cuántos litros produce la granja en un día?",
      opciones: ["13 litros", "24 litros", "72 litros", "96 litros"],
      correcta: 2,
      explicacion: "El número de vacas es 6 × 4 = 24. Como cada vaca produce 3 litros al día, la granja produce 24 × 3 = 72 litros. La opción 24 litros es solo el número de vacas y 96 litros resultaría de multiplicar 24 × 4."
    },
    {
      tema: "geometrico",
      habilidad: "Perímetro",
      dificultad: "Fácil",
      pregunta: "Un rectángulo mide 8 cm de largo y 5 cm de ancho. ¿Cuál es su perímetro?",
      opciones: ["13 cm", "26 cm", "40 cm", "80 cm"],
      correcta: 1,
      explicacion: "El perímetro es la suma de todos los lados: 8 + 5 + 8 + 5 = 26 cm. También se calcula como 2 × (8 + 5) = 26. La opción 40 cm corresponde al área (8 × 5 = 40 cm²), no al perímetro."
    },
    {
      tema: "geometrico",
      habilidad: "Cuerpos geométricos",
      dificultad: "Medio",
      pregunta: "Una caja tiene forma de cubo y cada arista mide 3 cm. ¿Cuánto mide la suma de todas sus aristas?",
      opciones: ["12 cm", "18 cm", "27 cm", "36 cm"],
      correcta: 3,
      explicacion: "Un cubo tiene 12 aristas. Si cada una mide 3 cm, la suma es 12 × 3 = 36 cm. La opción 27 cm corresponde al volumen (3 × 3 × 3) y 18 cm resulta de multiplicar 6 caras por 3 cm, que no es la suma de las aristas."
    },
    {
      tema: "aleatorio",
      habilidad: "Probabilidad sencilla",
      dificultad: "Fácil",
      pregunta: "En una bolsa hay 5 canicas rojas, 3 azules y 2 verdes. Si se saca una canica sin mirar, ¿cuál es la probabilidad de que sea azul?",
      opciones: ["3/10", "3/7", "1/3", "2/10"],
      correcta: 0,
      explicacion: "En total hay 5 + 3 + 2 = 10 canicas. Las que nos interesan son las 3 azules. La probabilidad es casos favorables entre casos posibles: 3/10. La opción 3/7 dividiría solo entre las canicas que no son verdes, y 1/3 no corresponde a ninguna cuenta del problema."
    }
  ],

  // ================= COLOMBIA · SABER 5° =================

  "colombia/saber5/lenguaje": [
    {
      tema: "semantico",
      habilidad: "Inferencia",
      dificultad: "Fácil",
      texto: "Cuando Mateo llegó a casa, colgó la chaqueta chorreando y dejó el paraguas abierto junto a la puerta. Sin decir nada, preparó dos tazas de chocolate caliente y miró por la ventana, donde las calles brillaban mojadas.",
      pregunta: "¿Qué se puede concluir del texto?",
      opciones: [
        "Está lloviendo cuando Mateo llega a casa.",
        "Mateo se perdió en la ciudad.",
        "Mateo no tiene paraguas.",
        "Mateo espera a alguien para salir a pasear."
      ],
      correcta: 0,
      explicacion: "La chaqueta chorreando, el paraguas abierto, las calles mojadas y el chocolate caliente son pistas de que está lloviendo. No se puede concluir que Mateo se perdió ni que no tiene paraguas (de hecho, trae uno). Que espere a alguien para salir a pasear no se dice y además contradice la lluvia."
    },
    {
      tema: "semantico",
      habilidad: "Idea principal",
      dificultad: "Medio",
      texto: "Las abejas hacen mucho más que miel. Mientras vuelan de flor en flor, transportan polen y ayudan a que muchas plantas se reproduzcan. Gracias a ese trabajo, tenemos frutas, verduras y semillas. Por eso, cuando desaparecen las abejas, la comida escasea.",
      pregunta: "¿Cuál es la idea principal del texto?",
      opciones: [
        "La miel es el alimento favorito de las abejas.",
        "Las abejas viven en colmenas muy grandes.",
        "Las flores solo crecen en primavera.",
        "Las abejas son importantes para la reproducción de las plantas y para nuestra alimentación."
      ],
      correcta: 3,
      explicacion: "El texto dedica casi todas sus oraciones a explicar cómo las abejas ayudan a que las plantas se reproduzcan y cómo eso nos da alimentos. La miel solo se menciona al principio, y las colmenas y la primavera no aparecen en el texto."
    },
    {
      tema: "sintactico",
      habilidad: "Uso de mayúsculas",
      dificultad: "Fácil",
      pregunta: "¿Cuál oración usa correctamente las mayúsculas?",
      opciones: [
        "El lunes fuimos con la profesora marta al museo nacional.",
        "El lunes fuimos con la profesora Marta al Museo Nacional.",
        "El Lunes fuimos con la profesora Marta al museo Nacional.",
        "el lunes fuimos con la profesora Marta al Museo Nacional."
      ],
      correcta: 1,
      explicacion: "En español se escriben con mayúscula los nombres propios («Marta», «Museo Nacional») y la primera letra de la oración. Los días de la semana van con minúscula («lunes»), y «profesora» es un sustantivo común, así que también va con minúscula. La última opción no empieza con mayúscula."
    },
    {
      tema: "sintactico",
      habilidad: "Conectores",
      dificultad: "Medio",
      pregunta: "Completa la oración: «Quería ir al parque; ______, empezó a llover y tuve que quedarme en casa».",
      opciones: ["además", "sin embargo", "por eso", "entonces"],
      correcta: 1,
      explicacion: "La primera parte dice que quería ir al parque y la segunda cuenta algo que lo impidió. Hay un contraste, una oposición, y el conector que lo marca es «sin embargo». «Además» suma ideas, y «por eso» y «entonces» señalan consecuencia, que no es la relación entre las dos partes."
    },
    {
      tema: "pragmatico",
      habilidad: "Propósito del texto",
      dificultad: "Medio",
      texto: "CAMPAÑA ESCOLAR «UNA GOTA CUENTA»\nCierra la llave mientras te cepillas los dientes. Si ves una fuga en el baño, avisa al coordinador. Cada litro que ahorramos ayuda a que el agua llegue a más hogares.",
      pregunta: "¿Cuál es el propósito principal de este texto?",
      opciones: [
        "Vender llaves de agua para el colegio.",
        "Explicar cómo se potabiliza el agua.",
        "Convencer a la comunidad escolar de ahorrar agua.",
        "Contar la historia de una gota de agua."
      ],
      correcta: 2,
      explicacion: "El texto da consejos («cierra la llave», «avisa al coordinador») y explica por qué conviene seguirlos («cada litro que ahorramos ayuda...»). Es una campaña para convencer a la comunidad escolar de ahorrar agua. No vende llaves ni explica el tratamiento del agua ni narra un cuento."
    }
  ],

  "colombia/saber5/matematicas": [
    {
      tema: "numerico",
      habilidad: "Fracciones",
      dificultad: "Fácil",
      pregunta: "En una clase de 32 estudiantes, 3/8 practican fútbol. ¿Cuántos estudiantes practican fútbol?",
      opciones: ["3 estudiantes", "8 estudiantes", "12 estudiantes", "20 estudiantes"],
      correcta: 2,
      explicacion: "Para hallar 3/8 de 32, primero se divide 32 entre 8: 32 ÷ 8 = 4. Cada octava parte tiene 4 estudiantes. Después se multiplica por 3: 3 × 4 = 12 estudiantes. La opción 20 es lo que falta para completar 32, no quienes practican fútbol."
    },
    {
      tema: "numerico",
      habilidad: "Decimales",
      dificultad: "Medio",
      pregunta: "Una botella tiene 2,5 litros de jugo. Si se sirve en vasos de 0,25 litros, ¿cuántos vasos se llenan?",
      opciones: ["5 vasos", "8 vasos", "10 vasos", "25 vasos"],
      correcta: 2,
      explicacion: "Hay que repartir 2,5 litros entre 0,25 litros por vaso: 2,5 ÷ 0,25 = 10. Se puede comprobar pensando que 0,25 litros es un cuarto de litro: en cada litro caben 4 vasos y en 2,5 litros caben 4 × 2,5 = 10 vasos."
    },
    {
      tema: "geometrico",
      habilidad: "Área del triángulo",
      dificultad: "Fácil",
      pregunta: "Un triángulo tiene 12 cm de base y 8 cm de altura. ¿Cuál es su área?",
      opciones: ["20 cm²", "104 cm²", "96 cm²", "48 cm²"],
      correcta: 3,
      explicacion: "El área de un triángulo es base por altura dividida entre 2: (12 × 8) ÷ 2 = 96 ÷ 2 = 48 cm². La opción 96 cm² olvida dividir entre 2, y 20 cm² resulta de sumar la base y la altura."
    },
    {
      tema: "geometrico",
      habilidad: "Plano cartesiano",
      dificultad: "Medio",
      pregunta: "En una cuadrícula, un punto está en (3, 2). Si se traslada 4 unidades a la derecha y 3 unidades hacia arriba, ¿en qué coordenada queda?",
      opciones: ["(7, 5)", "(7, 2)", "(1, 5)", "(6, 6)"],
      correcta: 0,
      explicacion: "Moverse a la derecha aumenta la primera coordenada (la x): 3 + 4 = 7. Moverse hacia arriba aumenta la segunda coordenada (la y): 2 + 3 = 5. Por eso el punto queda en (7, 5). Las otras opciones cambian de más o de menos alguna coordenada."
    },
    {
      tema: "aleatorio",
      habilidad: "Promedio",
      dificultad: "Medio",
      pregunta: "Las notas de Laura en cinco exámenes fueron 4, 3, 5, 4 y 4. ¿Cuál es su promedio?",
      opciones: ["3,5", "4", "4,2", "5"],
      correcta: 1,
      explicacion: "El promedio se calcula sumando todas las notas y dividiendo entre la cantidad de exámenes: (4 + 3 + 5 + 4 + 4) ÷ 5 = 20 ÷ 5 = 4. La opción 4,2 saldría de dividir entre 4 en lugar de 5, y 5 es la nota más alta, no el promedio."
    }
  ],

  "colombia/saber5/ciencias-naturales": [
    {
      tema: "uso",
      habilidad: "Cadenas alimentarias",
      dificultad: "Fácil",
      pregunta: "En una cadena alimentaria: pasto → conejo → zorro. Si disminuyen los conejos, ¿qué ocurre primero?",
      opciones: [
        "Aumentarán los conejos.",
        "El pasto desaparecerá de inmediato.",
        "Los zorros comenzarán a comer pasto.",
        "Los zorros tendrán menos alimento."
      ],
      correcta: 3,
      explicacion: "El zorro se alimenta de conejos. Si hay menos conejos, el zorro consigue menos alimento. El pasto no desaparece de inmediato (de hecho, al haber menos conejos podría crecer más), los zorros no comen pasto y los conejos no aumentan si su población está disminuyendo."
    },
    {
      tema: "uso",
      habilidad: "Cambios físicos y químicos",
      dificultad: "Medio",
      pregunta: "¿Cuál de los siguientes cambios es un cambio químico?",
      opciones: [
        "Derretir un cubo de hielo.",
        "Doblar una hoja de papel.",
        "Quemar una hoja de papel.",
        "Disolver azúcar en agua."
      ],
      correcta: 2,
      explicacion: "En un cambio químico se forma una sustancia nueva. Al quemar el papel se producen ceniza y gases, que son sustancias distintas del papel. Derretir hielo, doblar papel y disolver azúcar son cambios físicos: la sustancia sigue siendo agua, papel o azúcar."
    },
    {
      tema: "explicacion",
      habilidad: "Fotosíntesis",
      dificultad: "Fácil",
      pregunta: "Las plantas producen su propio alimento. ¿Qué necesitan principalmente para hacerlo?",
      opciones: [
        "Agua, luz solar y dióxido de carbono.",
        "Solo tierra y oscuridad.",
        "Oxígeno y alimento que toman del suelo.",
        "Agua y luz, pero no dióxido de carbono."
      ],
      correcta: 0,
      explicacion: "En la fotosíntesis, las plantas usan agua, dióxido de carbono y luz solar para fabricar su alimento (glucosa) y liberan oxígeno. No necesitan oscuridad; al contrario, la luz es indispensable. Del suelo toman agua y minerales, no alimento ya preparado."
    },
    {
      tema: "explicacion",
      habilidad: "Movimientos de la Tierra",
      dificultad: "Medio",
      pregunta: "¿Por qué hay día y noche?",
      opciones: [
        "Porque el Sol gira alrededor de la Tierra cada 24 horas.",
        "Porque la Tierra gira sobre su propio eje y una parte queda iluminada por el Sol.",
        "Porque la Luna tapa al Sol todas las noches.",
        "Porque la Tierra se aleja del Sol cada noche."
      ],
      correcta: 1,
      explicacion: "La Tierra rota sobre su propio eje aproximadamente cada 24 horas. La mitad que mira hacia el Sol tiene día y la otra mitad tiene noche. El Sol no gira alrededor de la Tierra; la Luna solo tapa al Sol durante un eclipse, y la distancia al Sol no cambia entre el día y la noche."
    },
    {
      tema: "indagacion",
      habilidad: "Diseño de experimentos",
      dificultad: "Medio",
      pregunta: "Un estudiante quiere saber si la luz ayuda a que una planta crezca más rápido. Tiene dos plantas iguales, en la misma tierra y con la misma cantidad de agua. ¿Qué debe hacer para comparar?",
      opciones: [
        "Poner una al sol y otra en un lugar oscuro, y medir su crecimiento.",
        "Poner las dos al sol y medir solo una.",
        "Regar una mucho y la otra nada, y ponerlas al sol.",
        "Cambiarles la tierra a las dos cada día."
      ],
      correcta: 0,
      explicacion: "En un experimento justo solo debe cambiar la variable que se estudia (la luz) y mantener igual lo demás (tipo de planta, tierra, agua). Por eso se pone una planta al sol y otra en la oscuridad. Si se riega distinto o se cambia la tierra, no se sabría si la diferencia se debe a la luz o al riego."
    }
  ],

  "colombia/saber5/competencias-ciudadanas": [
    {
      tema: "convivencia",
      habilidad: "Resolución de conflictos",
      dificultad: "Fácil",
      pregunta: "Dos estudiantes discuten porque ambos quieren usar la única cancha de baloncesto. ¿Cuál es la mejor forma de resolver el conflicto?",
      opciones: [
        "Acordar turnos y pedir ayuda a un docente si no logran ponerse de acuerdo.",
        "Que el más fuerte se quede con la cancha.",
        "Decirle al otro que es un mal compañero.",
        "No volver a hablar entre ellos."
      ],
      correcta: 0,
      explicacion: "La mejor salida es dialogar para llegar a un acuerdo justo, como establecer turnos, y pedir ayuda a un adulto o docente si solos no logran resolverlo. Imponerse por la fuerza, insultar o dejar de hablarse agrava el conflicto en lugar de solucionarlo."
    },
    {
      tema: "convivencia",
      habilidad: "Cuidado de los espacios comunes",
      dificultad: "Medio",
      pregunta: "En el salón, un estudiante raya la pared con un marcador. ¿Qué acción demuestra cuidado de los espacios comunes?",
      opciones: [
        "Hacer lo mismo en las demás paredes.",
        "Callarse para que nadie se dé cuenta.",
        "Reconocer el daño, colaborar en limpiarlo y pedir disculpas.",
        "Echarle la culpa a un compañero."
      ],
      correcta: 2,
      explicacion: "Los espacios del colegio son de todos. Reconocer el daño, ayudar a repararlo y pedir disculpas es hacerse responsable y cuidar lo que es de la comunidad. Repetir el daño, ocultarlo o culpar a otro solo empeora el problema y afecta la convivencia."
    },
    {
      tema: "participacion",
      habilidad: "Gobierno escolar",
      dificultad: "Fácil",
      pregunta: "En la elección del personero estudiantil, ¿qué hace un buen ciudadano?",
      opciones: [
        "Vota por el primero que vea.",
        "Escucha las propuestas, compara y vota con responsabilidad.",
        "No participa porque no sirve de nada.",
        "Vota solo porque un amigo se lo pide."
      ],
      correcta: 1,
      explicacion: "Participar de forma responsable significa informarse: escuchar las propuestas de los candidatos, compararlas y elegir con criterio propio. Votar por costumbre o por presión de un amigo, o no participar, desperdicia la oportunidad de decidir sobre los asuntos que nos afectan a todos."
    },
    {
      tema: "participacion",
      habilidad: "Decisiones democráticas",
      dificultad: "Medio",
      pregunta: "En el consejo de curso se propone cambiar el horario del recreo para hacer un proyecto de lectura. ¿Qué es más democrático?",
      opciones: [
        "Que el profesor decida sin consultar.",
        "Que el estudiante que grita más fuerte imponga su idea.",
        "Que todos opinen, se escuchen los argumentos y se decida por mayoría respetando los acuerdos.",
        "Que no se pueda hablar del tema."
      ],
      correcta: 2,
      explicacion: "En una decisión democrática todas las personas pueden dar su opinión, los argumentos se escuchan con respeto y la decisión se toma por mayoría, sin imponerla por la fuerza ni impedir que otros hablen. Que decida uno solo o que gane quien más grita no es democrático."
    },
    {
      tema: "pluralidad",
      habilidad: "Respeto a la diferencia",
      dificultad: "Medio",
      pregunta: "Un estudiante nuevo habla con un acento distinto y algunos compañeros se burlan. ¿Qué debería hacer el grupo?",
      opciones: [
        "Seguir burlándose para que se adapte.",
        "Ignorarlo por completo.",
        "Rechazar sus ideas sin escucharlo.",
        "Tratarlo con respeto, incluirlo en las actividades y pedirle que enseñe palabras de su región."
      ],
      correcta: 3,
      explicacion: "La forma de hablar de cada persona es parte de su identidad y de su cultura. Burlarse de un acento es discriminación. Lo correcto es tratar al compañero con respeto, incluirlo en las actividades y valorar lo que su región y su manera de hablar aportan al grupo."
    }
  ],

  // ================= COLOMBIA · SABER 9° =================

  "colombia/saber9/lenguaje": [
    {
      tema: "semantico",
      habilidad: "Inferencia",
      dificultad: "Fácil",
      texto: "El anciano abrió la caja de madera con cuidado. Dentro había una colección de cartas amarillentas, atadas con una cinta azul. Las leyó en voz baja, una por una, y al terminar guardó la última en el bolsillo de su abrigo antes de salir.",
      pregunta: "¿Qué se puede inferir sobre las cartas?",
      opciones: [
        "Eran mensajes recientes que acababan de llegar.",
        "Eran cartas de cobro que debía pagar.",
        "Estaban escritas en un idioma que el anciano no entendía.",
        "Tenían mucho tiempo guardadas y eran valiosas para él."
      ],
      correcta: 3,
      explicacion: "Que estén amarillentas y atadas con una cinta indica que llevaban mucho tiempo guardadas. El cuidado con que las abre, que las lea en voz baja y que guarde la última en su bolsillo muestran que son importantes para él. No eran recientes, él las lee y nada sugiere que sean cobros."
    },
    {
      tema: "semantico",
      habilidad: "Lenguaje figurado",
      dificultad: "Medio",
      texto: "Dicen que la lectura es un viaje. Y no les falta razón: quien abre un libro puede cruzar desiertos, conversar con sabios de otros siglos o navegar frente a costas que nunca verá. Lo mejor es que no hace falta equipaje; solo un poco de tiempo y curiosidad.",
      pregunta: "¿Qué significa la expresión «no hace falta equipaje» en el texto?",
      opciones: [
        "Que para leer no se necesita maleta porque el viaje es imaginario.",
        "Que los libros ocupan mucho espacio.",
        "Que viajar de verdad es más costoso que leer.",
        "Que la lectura requiere preparación técnica."
      ],
      correcta: 0,
      explicacion: "El texto compara la lectura con un viaje: quien lee «cruza desiertos» y «navega» sin moverse de su sitio. Por eso «no hace falta equipaje» significa que no se necesita preparar maletas ni trasladarse físicamente. Solo se requieren tiempo y curiosidad."
    },
    {
      tema: "sintactico",
      habilidad: "Concordancia",
      dificultad: "Medio",
      pregunta: "¿Cuál oración tiene un error de concordancia?",
      opciones: [
        "Los estudiantes llegaron puntuales.",
        "Ella escribió una carta larga.",
        "El grupo de amigos organizaron una excursión.",
        "Nosotros terminamos el proyecto a tiempo."
      ],
      correcta: 2,
      explicacion: "En «El grupo de amigos organizaron una excursión», el sujeto es «El grupo», que está en singular. Por eso el verbo debe ser «organizó». El plural «amigos» forma parte de una frase que acompaña al sujeto y no lo convierte en plural. Las otras tres oraciones concuerdan correctamente."
    },
    {
      tema: "sintactico",
      habilidad: "Conectores",
      dificultad: "Fácil",
      pregunta: "Completa la oración: «______ el equipo perdió el primer partido, no se desanimó y entrenó más para el siguiente».",
      opciones: ["Por eso", "Aunque", "Además", "Entonces"],
      correcta: 1,
      explicacion: "La oración presenta un obstáculo (perder el primer partido) y una reacción que lo contradice (no desanimarse y entrenar más). El conector que introduce esa oposición o concesión es «Aunque». «Por eso» y «Entonces» indicarían consecuencia, y «Además» solo suma información."
    },
    {
      tema: "pragmatico",
      habilidad: "Propósito del texto",
      dificultad: "Medio",
      texto: "COMUNICADO\nApreciados acudientes: el próximo viernes 12 de junio se realizará la entrega de informes académicos en las aulas, de 2:00 a 5:00 p. m. Agradecemos su puntualidad.\nCoordinación Académica.",
      pregunta: "¿Cuál es el propósito de este comunicado?",
      opciones: [
        "Invitar a una celebración de fin de año.",
        "Informar sobre la entrega de informes y pedir puntualidad.",
        "Explicar cómo se evalúan los estudiantes.",
        "Solicitar donaciones para las aulas."
      ],
      correcta: 1,
      explicacion: "El comunicado informa cuándo, dónde y a qué hora se entregarán los informes académicos, y pide a los acudientes ser puntuales. No invita a una celebración, no explica el sistema de evaluación y no pide donaciones."
    }
  ],

  "colombia/saber9/matematicas": [
    {
      tema: "numerico",
      habilidad: "Porcentajes",
      dificultad: "Fácil",
      pregunta: "Un celular cuesta $900.000. Si tiene un descuento del 15 %, ¿cuánto se paga por él?",
      opciones: ["$135.000", "$750.000", "$885.000", "$765.000"],
      correcta: 3,
      explicacion: "El 15 % de $900.000 es 0,15 × 900.000 = $135.000. Ese es el descuento, así que se resta al precio: 900.000 − 135.000 = $765.000. Otra forma es pagar el 85 %: 900.000 × 0,85 = $765.000. La opción $135.000 es solo el descuento."
    },
    {
      tema: "numerico",
      habilidad: "Ecuaciones lineales",
      dificultad: "Medio",
      pregunta: "Si 5x − 8 = 3x + 6, ¿cuál es el valor de x?",
      opciones: ["1", "4", "7", "14"],
      correcta: 2,
      explicacion: "Se agrupan las x a un lado y los números al otro: 5x − 3x = 6 + 8, es decir, 2x = 14. Después se divide entre 2: x = 7. La opción 14 resulta de olvidar dividir entre 2, y 4 sale de restar mal los números (6 − 8 en vez de 6 + 8)."
    },
    {
      tema: "geometrico",
      habilidad: "Teorema de Pitágoras",
      dificultad: "Medio",
      pregunta: "Un triángulo rectángulo tiene catetos de 6 cm y 8 cm. ¿Cuánto mide la hipotenusa?",
      opciones: ["10 cm", "12 cm", "14 cm", "48 cm"],
      correcta: 0,
      explicacion: "El teorema de Pitágoras dice que la hipotenusa al cuadrado es la suma de los cuadrados de los catetos: 6² + 8² = 36 + 64 = 100. Entonces la hipotenusa es √100 = 10 cm. La opción 14 cm es la suma de los catetos, no la hipotenusa, y 48 cm es el área del triángulo."
    },
    {
      tema: "geometrico",
      habilidad: "Semejanza",
      dificultad: "Medio",
      pregunta: "Dos triángulos son semejantes. El primero tiene un lado de 4 cm y el lado correspondiente del segundo mide 10 cm. Si otro lado del primero mide 6 cm, ¿cuánto mide su correspondiente en el segundo?",
      opciones: ["9 cm", "12 cm", "15 cm", "24 cm"],
      correcta: 2,
      explicacion: "En triángulos semejantes los lados correspondientes son proporcionales. La razón entre los triángulos es 10 ÷ 4 = 2,5. Entonces el lado correspondiente mide 6 × 2,5 = 15 cm. Se puede comprobar con una regla de tres: 4/10 = 6/x, de donde x = 60 ÷ 4 = 15."
    },
    {
      tema: "aleatorio",
      habilidad: "Probabilidad",
      dificultad: "Medio",
      pregunta: "Al lanzar un dado común de seis caras, ¿cuál es la probabilidad de obtener un número mayor que 4?",
      opciones: ["1/6", "1/3", "1/2", "2/3"],
      correcta: 1,
      explicacion: "Los resultados posibles son 1, 2, 3, 4, 5 y 6 (seis en total). Los números mayores que 4 son 5 y 6, es decir, 2 casos favorables. La probabilidad es 2/6, que simplificada es 1/3. La opción 2/3 sería la probabilidad de sacar 4 o menos."
    }
  ],

  "colombia/saber9/ciencias-naturales": [
    {
      tema: "uso",
      habilidad: "Densidad",
      dificultad: "Fácil",
      pregunta: "Un objeto tiene una masa de 300 g y un volumen de 100 cm³. ¿Cuál es su densidad?",
      opciones: ["0,33 g/cm³", "30 g/cm³", "3 g/cm³", "300 g/cm³"],
      correcta: 2,
      explicacion: "La densidad se calcula dividiendo la masa entre el volumen: d = m ÷ V = 300 g ÷ 100 cm³ = 3 g/cm³. La opción 0,33 g/cm³ resultaría de dividir al revés (100 ÷ 300), y las otras dos no corresponden al cociente."
    },
    {
      tema: "uso",
      habilidad: "Estructura atómica",
      dificultad: "Medio",
      pregunta: "El número atómico de un átomo indica...",
      opciones: [
        "la cantidad de electrones libres que siempre tiene.",
        "la cantidad de neutrones en su núcleo.",
        "la masa total del átomo.",
        "la cantidad de protones en su núcleo."
      ],
      correcta: 3,
      explicacion: "El número atómico (Z) es la cantidad de protones del núcleo y es lo que identifica a cada elemento. En un átomo neutro coincide con el número de electrones, pero no indica los neutrones (eso es el número másico menos Z) ni la masa total."
    },
    {
      tema: "explicacion",
      habilidad: "Sistema circulatorio",
      dificultad: "Fácil",
      pregunta: "¿Cuál es la función principal de los glóbulos rojos?",
      opciones: [
        "Defender el organismo de infecciones.",
        "Transportar oxígeno desde los pulmones a las células.",
        "Producir insulina para regular el azúcar.",
        "Formar coágulos para detener las hemorragias."
      ],
      correcta: 1,
      explicacion: "Los glóbulos rojos contienen hemoglobina, una proteína que capta oxígeno en los pulmones y lo lleva a todo el cuerpo. Defendernos de infecciones es función de los glóbulos blancos, la insulina la produce el páncreas y los coágulos se forman gracias a las plaquetas."
    },
    {
      tema: "explicacion",
      habilidad: "Fuerza y movimiento",
      dificultad: "Medio",
      pregunta: "Un ciclista viaja a velocidad constante en una carretera recta. ¿Qué se puede afirmar sobre la fuerza neta que actúa sobre él y su bicicleta?",
      opciones: [
        "Es cero, porque no hay cambio en la velocidad ni en la dirección.",
        "Es cada vez mayor, porque se está moviendo.",
        "Es hacia atrás, porque siempre existe rozamiento.",
        "Es cero solo cuando está quieto."
      ],
      correcta: 0,
      explicacion: "Según la primera ley de Newton, un cuerpo mantiene su velocidad constante si la fuerza neta sobre él es cero. Eso no significa que no haya fuerzas: el empuje al pedalear se equilibra con el rozamiento y el aire. Por eso la fuerza neta es cero también cuando se mueve a velocidad constante."
    },
    {
      tema: "indagacion",
      habilidad: "Interpretación de datos",
      dificultad: "Medio",
      tabla: {
        encabezados: ["Temperatura (°C)", "Semillas germinadas (de 50)"],
        filas: [
          ["10", "8"],
          ["20", "42"],
          ["30", "35"],
          ["40", "5"]
        ]
      },
      pregunta: "Un estudiante sembró 50 semillas a distintas temperaturas y contó cuántas germinaron. ¿Qué conclusión apoya mejor la tabla?",
      opciones: [
        "A mayor temperatura, siempre germinan más semillas.",
        "La temperatura más favorable para la germinación en este experimento estuvo cerca de los 20 °C.",
        "Las semillas no germinan a ninguna temperatura.",
        "A 40 °C germinaron casi todas las semillas."
      ],
      correcta: 1,
      explicacion: "La mayor cantidad de semillas germinadas (42 de 50) se dio a 20 °C. Al subir a 30 °C bajó a 35 y a 40 °C solo germinaron 5. Por eso la conclusión es que 20 °C fue la temperatura más favorable. La primera opción es falsa porque a 40 °C germinaron muy pocas."
    }
  ],

  "colombia/saber9/competencias-ciudadanas": [
    {
      tema: "convivencia",
      habilidad: "Convivencia digital",
      dificultad: "Medio",
      pregunta: "En un grupo de mensajes del curso, un estudiante publica una foto burlona de una compañera. ¿Qué acción es más adecuada?",
      opciones: [
        "Reenviar la foto para que todos se enteren.",
        "No compartirla, pedir que la borren y apoyar a la compañera, informando a un adulto si es necesario.",
        "Responder con burlas aún más fuertes.",
        "Salir del grupo y no decir nada."
      ],
      correcta: 1,
      explicacion: "Publicar fotos para burlarse es acoso escolar y vulnera la dignidad de la compañera. Lo correcto es no difundir la imagen, pedir que la borren, apoyar a la persona afectada y avisar a un adulto si la situación continúa. Reenviarla o responder con más burlas empeora el daño, y salir del grupo sin hacer nada deja sola a la compañera."
    },
    {
      tema: "convivencia",
      habilidad: "Justicia y derechos",
      dificultad: "Medio",
      pregunta: "Un tendero sospecha que un joven robó en su tienda y quiere castigarlo él mismo. ¿Por qué es incorrecto?",
      opciones: [
        "Porque la ley solo se aplica a los adultos.",
        "Porque el robo nunca es un delito.",
        "Porque los jóvenes no tienen derechos.",
        "Porque solo las autoridades competentes pueden investigar y sancionar; castigar por cuenta propia puede violar derechos."
      ],
      correcta: 3,
      explicacion: "En un Estado de derecho nadie puede tomar justicia por mano propia. Las autoridades competentes deben investigar y, si corresponde, sancionar, respetando el derecho a la defensa. El robo sí es un delito y todas las personas, también los jóvenes, tienen derechos."
    },
    {
      tema: "participacion",
      habilidad: "Participación ciudadana",
      dificultad: "Medio",
      pregunta: "¿Cuál de las siguientes situaciones es un ejemplo de participación democrática?",
      opciones: [
        "Un grupo de vecinos se reúne, discute un problema del barrio y lleva una propuesta al concejo.",
        "Una persona impone su opinión a gritos en una reunión.",
        "Un funcionario decide todo sin escuchar a nadie.",
        "Un grupo rompe los carteles de una campaña política."
      ],
      correcta: 0,
      explicacion: "Participar democráticamente significa organizarse, dialogar y presentar propuestas por los canales legítimos para incidir en las decisiones públicas. Imponer la opinión a gritos, decidir sin escuchar o destruir bienes de una campaña atenta contra la convivencia y los derechos de los demás."
    },
    {
      tema: "participacion",
      habilidad: "Ramas del poder público",
      dificultad: "Medio",
      pregunta: "¿Cuál es la función principal de la rama judicial en Colombia?",
      opciones: [
        "Hacer las leyes.",
        "Administrar los recursos públicos.",
        "Administrar justicia y resolver los conflictos según la ley.",
        "Elegir al presidente de la República."
      ],
      correcta: 2,
      explicacion: "La rama judicial administra justicia: son los jueces y tribunales quienes resuelven los conflictos y hacen cumplir la ley. Hacer las leyes corresponde al Congreso (rama legislativa), y administrar los recursos y gobernar, al Gobierno (rama ejecutiva)."
    },
    {
      tema: "pluralidad",
      habilidad: "Diversidad cultural",
      dificultad: "Medio",
      pregunta: "La Constitución de 1991 reconoce la diversidad étnica y cultural de la nación. ¿Qué situación respeta ese principio?",
      opciones: [
        "Prohibir que se hablen lenguas indígenas en la escuela.",
        "Obligar a todos a abandonar sus costumbres.",
        "Valorar las lenguas y tradiciones de los pueblos indígenas y afrocolombianos como parte de la riqueza del país.",
        "Tratar como inferiores a quienes vienen de otras regiones."
      ],
      correcta: 2,
      explicacion: "Colombia es un país pluricultural y multilingüe, y la Constitución protege esa diversidad. Valorar las lenguas y tradiciones de los pueblos indígenas y afrocolombianos respeta ese principio. Prohibir lenguas, obligar a abandonar costumbres o discriminar a personas de otras regiones lo contradicen."
    }
  ],

  // ================= COLOMBIA · SABER TyT =================

  "colombia/sabertyt/razonamiento-cuantitativo": [
    {
      tema: "interpretacion",
      habilidad: "Porcentajes",
      dificultad: "Fácil",
      pregunta: "En una tienda se vendieron 240 camisetas en el semestre: 90 en el primer trimestre y 150 en el segundo. ¿Qué porcentaje del total se vendió en el segundo trimestre?",
      opciones: ["62,5 %", "60 %", "37,5 %", "65 %"],
      correcta: 0,
      explicacion: "El porcentaje se calcula dividiendo la parte entre el total y multiplicando por 100: (150 ÷ 240) × 100 = 0,625 × 100 = 62,5 %. El 37,5 % corresponde al primer trimestre (90 ÷ 240), es decir, lo que falta para completar el 100 %."
    },
    {
      tema: "interpretacion",
      habilidad: "Lectura de tablas",
      dificultad: "Medio",
      tabla: {
        encabezados: ["Mes", "Consumo de agua (m³)"],
        filas: [
          ["Enero", "18"],
          ["Febrero", "22"],
          ["Marzo", "20"],
          ["Abril", "15"]
        ]
      },
      pregunta: "¿En qué porcentaje disminuyó el consumo de agua de marzo a abril?",
      opciones: ["5 %", "20 %", "25 %", "33 %"],
      correcta: 2,
      explicacion: "El consumo bajó de 20 m³ a 15 m³, es decir, 5 m³. La disminución porcentual se calcula respecto al valor inicial (marzo): (5 ÷ 20) × 100 = 25 %. La opción 33 % correspondería a comparar los 5 m³ con el valor de abril (5 ÷ 15), que es el aumento de abril a marzo, no la disminución."
    },
    {
      tema: "formulacion",
      habilidad: "Ecuaciones lineales",
      dificultad: "Fácil",
      pregunta: "Un técnico cobra $45.000 por la visita más $25.000 por cada hora de trabajo. Si una reparación costó $120.000, ¿cuántas horas trabajó?",
      opciones: ["2 horas", "5 horas", "4 horas", "3 horas"],
      correcta: 3,
      explicacion: "El costo se modela como 45.000 + 25.000h = 120.000. Al restar la visita quedan 25.000h = 75.000, y al dividir entre 25.000 se obtiene h = 3 horas. Se puede comprobar: 45.000 + 3 × 25.000 = 120.000."
    },
    {
      tema: "formulacion",
      habilidad: "Perímetro",
      dificultad: "Medio",
      pregunta: "Se quiere cercar un terreno rectangular de 15 m de largo por 9 m de ancho con dos vueltas de alambre. ¿Cuántos metros de alambre se necesitan?",
      opciones: ["24 m", "48 m", "96 m", "135 m"],
      correcta: 2,
      explicacion: "Una vuelta de alambre debe recorrer todo el perímetro: 2 × (15 + 9) = 48 m. Como se dan dos vueltas, se necesitan 48 × 2 = 96 m. La opción 135 m corresponde al área del terreno (15 × 9 = 135 m²), que no sirve para calcular la cerca."
    },
    {
      tema: "argumentacion",
      habilidad: "Comparación de modelos",
      dificultad: "Medio",
      pregunta: "El Plan A de telefonía cobra $30.000 fijos al mes. El Plan B cobra $20.000 fijos más $500 por cada minuto de llamadas. ¿A partir de cuántos minutos de llamadas al mes resulta más económico el Plan A?",
      opciones: ["A partir de 20 minutos", "A partir de 21 minutos", "A partir de 40 minutos", "Nunca resulta más económico"],
      correcta: 1,
      explicacion: "El Plan A conviene cuando 30.000 < 20.000 + 500m. Restando 20.000 queda 10.000 < 500m, y dividiendo entre 500, 20 < m. Es decir, el Plan A es más barato cuando se habla más de 20 minutos. Justo a los 20 minutos ambos planes cuestan $30.000, así que con minutos enteros conviene a partir de 21."
    }
  ],

  "colombia/sabertyt/lectura-critica": [
    {
      tema: "comprension",
      habilidad: "Comprensión literal",
      dificultad: "Fácil",
      texto: "Dormir bien no es un lujo, sino una necesidad del cuerpo y de la mente. Durante el sueño, el cerebro ordena lo aprendido durante el día y el organismo repara tejidos. Sin embargo, muchas personas sacrifican horas de sueño para trabajar o mirar el celular, sin saber que al día siguiente rinden menos y cometen más errores.",
      pregunta: "Según el texto, ¿qué ocurre durante el sueño?",
      opciones: [
        "El cerebro ordena lo aprendido y el organismo repara tejidos.",
        "El cerebro se apaga por completo.",
        "Las personas rinden más al día siguiente aunque duerman poco.",
        "Se pierde toda la información aprendida durante el día."
      ],
      correcta: 0,
      explicacion: "El texto lo dice de forma explícita: durante el sueño, «el cerebro ordena lo aprendido durante el día y el organismo repara tejidos». No dice que el cerebro se apague; al contrario, trabaja. Y quienes sacrifican sueño rinden menos, no más."
    },
    {
      tema: "comprension",
      habilidad: "Significado de expresiones",
      dificultad: "Fácil",
      texto: "Dormir bien no es un lujo, sino una necesidad del cuerpo y de la mente. Durante el sueño, el cerebro ordena lo aprendido durante el día y el organismo repara tejidos. Sin embargo, muchas personas sacrifican horas de sueño para trabajar o mirar el celular, sin saber que al día siguiente rinden menos y cometen más errores.",
      pregunta: "¿Qué quiere decir el autor con la expresión «Dormir bien no es un lujo, sino una necesidad»?",
      opciones: [
        "Que dormir es un gasto innecesario.",
        "Que se puede reemplazar el sueño con trabajo.",
        "Que solo las personas ricas pueden dormir bien.",
        "Que el sueño no es un privilegio, sino algo indispensable para el cuerpo y la mente."
      ],
      correcta: 3,
      explicacion: "Un lujo es algo prescindible o reservado para pocos; una necesidad es algo indispensable. El autor usa el contraste para decir que dormir bien es imprescindible para el cuerpo y la mente, no un privilegio. Las demás opciones van en contra de esa idea."
    },
    {
      tema: "inferencia",
      habilidad: "Inferencia",
      dificultad: "Medio",
      texto: "En la tienda del barrio, los vecinos empezaron a dejar sus llaves en un tablero cuando iban a comprar. Al principio era solo una costumbre del dueño; con el tiempo, el tablero se llenó de llaves con nombres escritos en cinta adhesiva. Un día, una señora que vivía sola olvidó las suyas y el dueño se las guardó hasta la noche.",
      pregunta: "¿Qué se puede inferir sobre la costumbre del tablero de llaves?",
      opciones: [
        "El dueño de la tienda obligó a los vecinos a dejar sus llaves.",
        "Los vecinos dejaron de visitar la tienda por desconfianza.",
        "El tablero se convirtió en una ayuda práctica y de confianza para la comunidad.",
        "La señora perdió su casa porque olvidó las llaves."
      ],
      correcta: 2,
      explicacion: "El texto cuenta que lo que empezó como una costumbre del dueño terminó siendo un tablero lleno de llaves con nombre y que, cuando una vecina olvidó las suyas, el dueño se las guardó. De ahí se infiere que la práctica se volvió una ayuda práctica basada en la confianza. Nada indica obligación, pérdida de la casa ni desconfianza."
    },
    {
      tema: "inferencia",
      habilidad: "Idea central",
      dificultad: "Medio",
      texto: "Pocas veces recordamos el nombre de quien nos atendió en una tienda, pero casi siempre recordamos si nos trató bien. Un saludo amable, una explicación clara y una sonrisa pueden pesar más que el precio en la decisión de volver a un lugar.",
      pregunta: "¿Cuál es la idea central del texto?",
      opciones: [
        "Los nombres de los vendedores son difíciles de recordar.",
        "El buen trato al cliente influye mucho en que una persona regrese a un negocio.",
        "El precio es lo único que importa al comprar.",
        "Las tiendas deberían contratar más empleados."
      ],
      correcta: 1,
      explicacion: "El texto contrapone el nombre del vendedor (que se olvida) con el buen trato (que se recuerda) y concluye que un saludo amable puede pesar más que el precio al decidir volver. El detalle sobre los nombres es solo el punto de partida, y la opción del precio dice lo contrario de lo que se afirma."
    },
    {
      tema: "argumentos",
      habilidad: "Estrategia argumentativa",
      dificultad: "Medio",
      texto: "Algunos proponen ampliar el horario de las bibliotecas públicas hasta la medianoche para que los estudiantes tengan dónde estudiar. Sin embargo, abrir más horas exige contratar personal y pagar más servicios. Si no se cuenta con ese presupuesto, tal vez sea mejor invertir primero en mejorar las bibliotecas escolares de los barrios.",
      pregunta: "¿Qué estrategia usa el autor para defender su propuesta?",
      opciones: [
        "Cita datos estadísticos de una investigación.",
        "Reconoce una dificultad práctica (el costo) y plantea una alternativa más viable.",
        "Ataca a quienes proponen ampliar el horario sin dar razones.",
        "Cuenta una experiencia personal."
      ],
      correcta: 1,
      explicacion: "El autor no insulta ni descalifica a quienes proponen ampliar el horario: les reconoce una objeción práctica, el costo del personal y los servicios, y a partir de ella sugiere una alternativa, invertir primero en las bibliotecas escolares. No cita estadísticas ni narra una experiencia personal."
    }
  ],

  "colombia/sabertyt/competencias-ciudadanas": [
    {
      tema: "convivencia",
      habilidad: "Resolución de conflictos",
      dificultad: "Fácil",
      pregunta: "Los vecinos de un edificio tienen un conflicto por el ruido de una tienda en las noches. ¿Cuál es la vía más constructiva?",
      opciones: [
        "Acordar horarios de música y ruido mediante el diálogo y, si no hay acuerdo, acudir a la autoridad competente.",
        "Dañar la tienda para que cierre.",
        "Amenazar al dueño de la tienda.",
        "Ignorar el problema para siempre."
      ],
      correcta: 0,
      explicacion: "La vía más constructiva es dialogar para llegar a un acuerdo justo y, si no se logra, usar los canales legales e institucionales. Dañar la tienda o amenazar son acciones ilegales que agravan el conflicto, e ignorarlo no lo resuelve."
    },
    {
      tema: "convivencia",
      habilidad: "Respeto a la ley",
      dificultad: "Medio",
      pregunta: "Una persona firma un contrato de arrendamiento y deja de pagar el arriendo durante tres meses. ¿Qué es lo más correcto en un Estado social de derecho?",
      opciones: [
        "Que el arrendador la saque por la fuerza de la casa.",
        "Que no pase nada, porque las deudas no se cobran.",
        "Que la policía embargue los muebles sin orden.",
        "Buscar un acuerdo o acudir a la justicia, porque nadie puede tomar justicia por mano propia."
      ],
      correcta: 3,
      explicacion: "El contrato obliga a ambas partes y su incumplimiento debe resolverse por acuerdo o por las vías judiciales. En un Estado de derecho nadie puede hacer justicia por mano propia, desalojar por la fuerza ni embargar sin orden de autoridad competente. Y las deudas sí se pueden cobrar legalmente."
    },
    {
      tema: "participacion",
      habilidad: "Participación ciudadana",
      dificultad: "Fácil",
      pregunta: "¿Cuál de las siguientes es una forma legítima de participar en la vida pública?",
      opciones: [
        "Bloquear vías y destruir bienes públicos.",
        "Ofrecer dinero para cambiar el voto de una persona.",
        "Organizar una marcha pacífica y presentar peticiones a las autoridades.",
        "Difundir noticias falsas sobre un candidato."
      ],
      correcta: 2,
      explicacion: "La Constitución garantiza el derecho a reunirse y manifestarse pacíficamente y a presentar peticiones respetuosas a las autoridades. Bloquear vías destruyendo bienes, comprar votos o difundir noticias falsas son conductas ilegales que dañan la democracia."
    },
    {
      tema: "participacion",
      habilidad: "Control ciudadano",
      dificultad: "Medio",
      pregunta: "Un alcalde debe informar a la comunidad sobre cómo invierte los recursos públicos. ¿Cómo fortalece esto la democracia?",
      opciones: [
        "Elimina la necesidad de votar.",
        "Permite que cualquiera gaste los recursos a su antojo.",
        "Impide que los ciudadanos hagan preguntas.",
        "Permite que los ciudadanos hagan seguimiento y exijan transparencia."
      ],
      correcta: 3,
      explicacion: "La rendición de cuentas permite que la ciudadanía conozca en qué se gastan los recursos públicos, haga preguntas y exija transparencia y responsabilidad a los gobernantes. Eso fortalece la democracia; no elimina el voto ni autoriza a gastar los recursos de cualquier manera."
    },
    {
      tema: "pluralidad",
      habilidad: "Inclusión",
      dificultad: "Medio",
      pregunta: "Un grupo de personas con discapacidad auditiva necesita atención en una entidad pública. ¿Qué medida respeta la inclusión?",
      opciones: [
        "Negarles el servicio porque no oyen.",
        "Ofrecer intérprete de lengua de señas o atención escrita para que puedan comunicarse.",
        "Exigirles que hablen solo de viva voz.",
        "Atenderlos solo cuando la oficina esté vacía."
      ],
      correcta: 1,
      explicacion: "La inclusión implica eliminar las barreras que impiden a las personas ejercer sus derechos en igualdad de condiciones. Ofrecer un intérprete de lengua de señas o atención escrita permite la comunicación y garantiza el acceso al servicio. Negarlo, exigir algo imposible o aislarlos discrimina."
    }
  ],

  "colombia/sabertyt/ingles": [
    {
      tema: "vocabulario",
      habilidad: "Vocabulary in context",
      dificultad: "Fácil",
      pregunta: "Choose the word that best completes the sentence: «My brother is very ______; he gets up at 5 a.m. every day to exercise.»",
      opciones: ["lazy", "bored", "careless", "hardworking"],
      correcta: 3,
      explicacion: "La pista es que se levanta a las 5 a. m. todos los días para hacer ejercicio. Eso describe a alguien disciplinado y trabajador: hardworking. Lazy significa perezoso, careless significa descuidado y bored significa aburrido."
    },
    {
      tema: "vocabulario",
      habilidad: "Antonyms",
      dificultad: "Fácil",
      pregunta: "Choose the word that has the opposite meaning of «expensive».",
      opciones: ["cheap", "rich", "big", "fast"],
      correcta: 0,
      explicacion: "Expensive significa costoso o caro. Su antónimo es cheap, que significa barato. Rich significa rico (con dinero), big significa grande y fast significa rápido; ninguna de esas palabras se opone a «caro»."
    },
    {
      tema: "gramatica",
      habilidad: "Present simple",
      dificultad: "Fácil",
      pregunta: "Choose the correct option: «She ______ to music every night before sleeping.»",
      opciones: ["listen", "listens", "listening", "to listen"],
      correcta: 1,
      explicacion: "En presente simple, con sujetos en tercera persona del singular (she, he, it) el verbo lleva -s: she listens. «Listen» se usa con I, you, we, they; «listening» necesita el verbo to be (she is listening) y «to listen» no completa la oración."
    },
    {
      tema: "gramatica",
      habilidad: "First conditional",
      dificultad: "Medio",
      pregunta: "Choose the correct option: «If it ______ tomorrow, we will stay at home.»",
      opciones: ["will rain", "rain", "rains", "rained"],
      correcta: 2,
      explicacion: "En el primer condicional, la parte que empieza con «if» usa presente simple y la otra usa will + verbo: If it rains, we will stay at home. «Will rain» no se usa después de if; «rain» sería para sujetos plurales (if they rain) y «rained» daría un significado de pasado hipotético que no corresponde a «tomorrow»."
    },
    {
      tema: "lectura",
      habilidad: "Reading comprehension",
      dificultad: "Medio",
      texto: "Hi! My name is Camila. I work as a nurse in a small hospital. I usually start my shift at 7:00 a.m. and finish at 3:00 p.m. On my days off, I love hiking in the mountains with my dog. Last month, we climbed a 2,500-meter hill in just four hours!",
      pregunta: "What does Camila do on her days off?",
      opciones: [
        "She works at the hospital.",
        "She goes hiking with her dog.",
        "She climbs a 2,500-meter hill every day.",
        "She starts her shift at 7:00 a.m."
      ],
      correcta: 1,
      explicacion: "El texto dice: «On my days off, I love hiking in the mountains with my dog» (en sus días libres le encanta caminar por las montañas con su perro). Trabajar en el hospital y empezar a las 7:00 son actividades de sus días de trabajo, y la caminata de 2,500 metros fue el mes pasado, no todos los días."
    }
  ],

  // ================= COLOMBIA · SABER PRO =================

  "colombia/saberpro/razonamiento-cuantitativo": [
    {
      tema: "interpretacion",
      habilidad: "Promedios ponderados",
      dificultad: "Medio",
      pregunta: "En un curso de 40 estudiantes, la nota promedio de un examen fue 3,2 sobre 5. Si 25 estudiantes obtuvieron en promedio 3,0, ¿cuál fue el promedio aproximado de los 15 estudiantes restantes?",
      opciones: ["3,20", "3,40", "3,53", "3,80"],
      correcta: 2,
      explicacion: "La suma de todas las notas es 40 × 3,2 = 128. Los 25 primeros estudiantes suman 25 × 3,0 = 75. Entonces los 15 restantes suman 128 − 75 = 53, y su promedio es 53 ÷ 15 ≈ 3,53. No se puede promediar 3,2 y 3,0 directamente porque los grupos tienen tamaños distintos."
    },
    {
      tema: "interpretacion",
      habilidad: "Variación porcentual",
      dificultad: "Medio",
      pregunta: "Un producto cuesta $50.000 y sube un 20 %. Luego, sobre el nuevo precio, se aplica un descuento del 10 %. ¿Cuál es el precio final?",
      opciones: ["$54.000", "$50.000", "$55.000", "$58.000"],
      correcta: 0,
      explicacion: "El aumento del 20 % lleva el precio a 50.000 × 1,20 = $60.000. El descuento del 10 % se aplica sobre ese nuevo precio: 60.000 × 0,90 = $54.000. No se vuelve al precio inicial ni queda en $55.000, porque el descuento se calcula sobre una base mayor."
    },
    {
      tema: "formulacion",
      habilidad: "Desigualdades",
      dificultad: "Medio",
      pregunta: "Una empresa de mudanzas cobra $80.000 por el desplazamiento más $12.000 por cada caja. Si el cliente tiene un presupuesto máximo de $250.000, ¿cuál es el número máximo de cajas que puede transportar?",
      opciones: ["12 cajas", "21 cajas", "15 cajas", "14 cajas"],
      correcta: 3,
      explicacion: "Se necesita 80.000 + 12.000c ≤ 250.000. Al restar 80.000 queda 12.000c ≤ 170.000, así que c ≤ 14,16... Como las cajas son unidades enteras, el máximo es 14 cajas, con un costo de $248.000. Con 15 cajas el costo sería $260.000, que supera el presupuesto."
    },
    {
      tema: "formulacion",
      habilidad: "Volumen",
      dificultad: "Medio",
      pregunta: "Un tanque cilíndrico tiene 1 m de radio y 2 m de altura. ¿Cuál es su capacidad aproximada en litros? (Usa π ≈ 3,14 y recuerda que 1 m³ = 1.000 L).",
      opciones: ["628 L", "6.280 L", "12.560 L", "62.800 L"],
      correcta: 1,
      explicacion: "El volumen del cilindro es V = π × r² × h = 3,14 × 1² × 2 = 6,28 m³. Como cada metro cúbico equivale a 1.000 litros, la capacidad es 6,28 × 1.000 = 6.280 litros. La opción 12.560 L resultaría de usar π ≈ 6,28 o de duplicar el resultado."
    },
    {
      tema: "argumentacion",
      habilidad: "Interpretación de datos",
      dificultad: "Difícil",
      pregunta: "En un municipio se comparó el número de accidentes de tránsito antes y después de instalar cámaras de velocidad. Antes hubo 120 accidentes al año; después, 78. ¿Cuál afirmación se puede sostener con estos datos?",
      opciones: [
        "Las cámaras fueron la única causa de la reducción.",
        "El número de accidentes disminuyó un 35 % en ese municipio durante el periodo comparado.",
        "Ya no hay accidentes en el municipio.",
        "La velocidad promedio de todos los vehículos bajó a la mitad."
      ],
      correcta: 1,
      explicacion: "La disminución fue de 120 − 78 = 42 accidentes, que respecto a los 120 iniciales es 42 ÷ 120 = 0,35, es decir, un 35 %. Con solo dos datos no se puede afirmar que las cámaras sean la única causa (pudieron influir otras medidas), ni que no haya accidentes (aún hubo 78), ni cuánto cambió la velocidad promedio."
    }
  ],

  "colombia/saberpro/lectura-critica": [
    {
      tema: "comprension",
      habilidad: "Comprensión literal",
      dificultad: "Fácil",
      texto: "La inteligencia artificial se ha vuelto una herramienta común en las oficinas. Redacta correos, resume informes y responde preguntas en segundos. Sin embargo, comete errores con seguridad: inventa datos que suenan plausibles y a veces no distingue una fuente confiable de un rumor. Por eso, quienes la usan deben verificar lo que produce antes de firmarlo.",
      pregunta: "Según el texto, ¿por qué es necesario verificar lo que produce la inteligencia artificial?",
      opciones: [
        "Porque puede inventar datos y dar por buenas fuentes dudosas.",
        "Porque tarda demasiado en responder.",
        "Porque no sabe redactar correos.",
        "Porque solo funciona sin conexión a internet."
      ],
      correcta: 0,
      explicacion: "El texto afirma que la inteligencia artificial «inventa datos que suenan plausibles y a veces no distingue una fuente confiable de un rumor». Esa es la razón por la que se debe verificar lo que produce. El texto dice que redacta en segundos, no que tarda, y no habla de conexión a internet."
    },
    {
      tema: "inferencia",
      habilidad: "Actitud del autor",
      dificultad: "Medio",
      texto: "La inteligencia artificial se ha vuelto una herramienta común en las oficinas. Redacta correos, resume informes y responde preguntas en segundos. Sin embargo, comete errores con seguridad: inventa datos que suenan plausibles y a veces no distingue una fuente confiable de un rumor. Por eso, quienes la usan deben verificar lo que produce antes de firmarlo.",
      pregunta: "¿Qué actitud frente a la inteligencia artificial recomienda el texto?",
      opciones: [
        "Rechazarla por completo por sus errores.",
        "Usarla sin revisar porque escribe bien.",
        "Aprovechar su rapidez, pero mantener la responsabilidad de revisar y decidir.",
        "Confiar más en ella que en cualquier fuente."
      ],
      correcta: 2,
      explicacion: "El texto reconoce las ventajas (rapidez, resúmenes) y también los riesgos (inventa datos, confunde fuentes). Por eso recomienda un punto medio: usarla, pero verificar lo producido antes de firmarlo. Ni el rechazo total ni la confianza ciega se deducen del texto."
    },
    {
      tema: "comprension",
      habilidad: "Información explícita",
      dificultad: "Fácil",
      texto: "Durante décadas se creyó que los espacios verdes solo embellecían las ciudades. Hoy, estudios en varias ciudades muestran que los barrios con más árboles registran temperaturas más bajas en verano, mejor calidad del aire y vecinos que caminan más. El beneficio no es únicamente estético: es también sanitario y climático.",
      pregunta: "¿Qué idea se creía antes sobre los espacios verdes, según el texto?",
      opciones: [
        "Que mejoraban la calidad del aire.",
        "Que aumentaban la actividad física de los vecinos.",
        "Que reducían las temperaturas en verano.",
        "Que solo servían para embellecer las ciudades."
      ],
      correcta: 3,
      explicacion: "El texto lo dice al comienzo: «Durante décadas se creyó que los espacios verdes solo embellecían las ciudades». Las otras tres opciones son beneficios que, según el texto, muestran los estudios actuales, no lo que se creía antes."
    },
    {
      tema: "inferencia",
      habilidad: "Inferencia",
      dificultad: "Medio",
      texto: "Durante décadas se creyó que los espacios verdes solo embellecían las ciudades. Hoy, estudios en varias ciudades muestran que los barrios con más árboles registran temperaturas más bajas en verano, mejor calidad del aire y vecinos que caminan más. El beneficio no es únicamente estético: es también sanitario y climático.",
      pregunta: "De la expresión «El beneficio no es únicamente estético» se puede inferir que...",
      opciones: [
        "la estética es el único beneficio de los árboles.",
        "los espacios verdes tienen beneficios que van más allá de la apariencia de la ciudad.",
        "los árboles no tienen ningún beneficio en verano.",
        "la salud no tiene relación con las ciudades."
      ],
      correcta: 1,
      explicacion: "Decir que el beneficio «no es únicamente estético» implica que la belleza del paisaje es solo una parte: también hay beneficios sanitarios (menos calor, aire más limpio, más actividad física) y climáticos. Las demás opciones niegan o distorsionan esa idea."
    },
    {
      tema: "argumentos",
      habilidad: "Postura del autor",
      dificultad: "Medio",
      texto: "Quienes defienden el teletrabajo afirman que reduce el tiempo de desplazamiento y mejora la conciliación familiar. Sus críticos responden que aísla a los trabajadores y dificulta el trabajo en equipo. Quizá ambos tengan razón: el resultado depende de la tarea y de la persona, y por eso las fórmulas mixtas suelen ser más razonables que las posiciones extremas.",
      pregunta: "¿Cuál es la posición del autor del texto?",
      opciones: [
        "Defiende el teletrabajo sin ninguna reserva.",
        "Rechaza el teletrabajo por completo.",
        "Considera que las fórmulas mixtas pueden ser más razonables, porque el efecto depende de la tarea y de la persona.",
        "Afirma que el trabajo en equipo nunca es importante."
      ],
      correcta: 2,
      explicacion: "El autor presenta los argumentos a favor y en contra y luego toma partido: «el resultado depende de la tarea y de la persona, y por eso las fórmulas mixtas suelen ser más razonables que las posiciones extremas». No defiende ni rechaza el teletrabajo de forma absoluta, y no niega la importancia del trabajo en equipo."
    }
  ],

  "colombia/saberpro/competencias-ciudadanas": [
    {
      tema: "convivencia",
      habilidad: "Convivencia laboral",
      dificultad: "Medio",
      pregunta: "Una empleada informa a su jefe que un compañero la humilla delante de otros de forma constante. ¿Cuál debería ser el primer paso de la empresa?",
      opciones: [
        "Ignorar la queja para no generar problemas.",
        "Pedirle que se defienda sola.",
        "Trasladar inmediatamente a la empleada sin escucharla.",
        "Escuchar a la empleada, activar el protocolo de convivencia laboral y garantizar que no sufra represalias."
      ],
      correcta: 3,
      explicacion: "El acoso laboral es una conducta que vulnera la dignidad y la ley ordena a las empresas prevenirlo y atenderlo. Lo correcto es escuchar la queja, activar los procedimientos internos de convivencia laboral y proteger a la persona denunciante de represalias. Ignorar, trasladar sin escuchar o dejarla sola no protege sus derechos."
    },
    {
      tema: "convivencia",
      habilidad: "Lucha contra la corrupción",
      dificultad: "Medio",
      pregunta: "Un funcionario le pide dinero a un ciudadano para agilizar un trámite gratuito. ¿Qué debe hacer el ciudadano?",
      opciones: [
        "Pagar rápido para evitar problemas.",
        "Negarse a pagar y denunciar el hecho ante las autoridades de control.",
        "Ofrecer más dinero para que se lo hagan aún más rápido.",
        "Publicar en redes sociales los datos personales del funcionario."
      ],
      correcta: 1,
      explicacion: "Pedir dinero por un trámite gratuito es un acto de corrupción. El ciudadano no debe pagar y debe denunciar el hecho ante los organismos de control competentes. Pagar o sobornar agrava el delito, y divulgar datos personales del funcionario para atacarlo tampoco es la vía legal."
    },
    {
      tema: "participacion",
      habilidad: "Órganos de control",
      dificultad: "Medio",
      pregunta: "¿Cuál es la función principal de la Contraloría General de la República?",
      opciones: [
        "Administrar justicia en los procesos penales.",
        "Vigilar y controlar el manejo de los recursos públicos.",
        "Hacer las leyes de la República.",
        "Convocar y organizar las elecciones."
      ],
      correcta: 1,
      explicacion: "La Contraloría es el máximo órgano de control fiscal: vigila y controla cómo se manejan los recursos públicos. Administrar justicia es función de la rama judicial; hacer las leyes, del Congreso; y organizar las elecciones corresponde a la Registraduría Nacional y al Consejo Nacional Electoral."
    },
    {
      tema: "participacion",
      habilidad: "Rendición de cuentas",
      dificultad: "Medio",
      pregunta: "¿Cuál situación refleja mejor la rendición de cuentas en una universidad pública?",
      opciones: [
        "Publicar cada semestre un informe claro, accesible y verificable sobre ingresos, gastos y resultados, y responder preguntas de la comunidad.",
        "Entregar el informe solo a personas de confianza.",
        "No publicar información porque toda es confidencial.",
        "Cambiar las cifras según quién pregunte."
      ],
      correcta: 0,
      explicacion: "La rendición de cuentas implica informar de manera transparente, accesible y verificable sobre el uso de los recursos y los resultados, y abrir espacios para preguntas y críticas. Limitar la información a allegados, ocultarla o manipular las cifras contradice ese deber."
    },
    {
      tema: "pluralidad",
      habilidad: "Igualdad e inclusión",
      dificultad: "Medio",
      pregunta: "En una empresa, las personas con discapacidad han tenido menos oportunidades de empleo. ¿Qué medida se orienta a la inclusión?",
      opciones: [
        "Exigir requisitos que todos cumplan, aunque dejen por fuera a las personas con discapacidad.",
        "Asumir que no pueden trabajar y no entrevistarlas.",
        "Adaptar los puestos de trabajo y ofrecer condiciones razonables para que puedan participar en igualdad de condiciones.",
        "Contratarlas solo para cumplir una cifra, sin adaptación ni apoyo."
      ],
      correcta: 2,
      explicacion: "La igualdad material no consiste solo en tratar a todos igual, sino en eliminar las barreras que impiden la participación real. Adaptar los puestos y ofrecer ajustes razonables permite que las personas con discapacidad trabajen en igualdad de condiciones. Excluirlas, darlas por incapaces o contratarlas sin apoyo mantiene la desigualdad."
    }
  ],

  "colombia/saberpro/ingles": [
    {
      tema: "vocabulario",
      habilidad: "Vocabulary in context",
      dificultad: "Medio",
      pregunta: "Choose the word that best completes the sentence: «Although the initial results were disappointing, the researchers decided to ______ the experiment with a larger sample.»",
      opciones: ["replicate", "reply", "regret", "represent"],
      correcta: 0,
      explicacion: "El contexto habla de una investigación con resultados decepcionantes y una muestra más grande. La palabra que indica repetir el experimento para comprobarlo es replicate (replicar). Reply significa responder, regret significa lamentar y represent significa representar; ninguna completa el sentido."
    },
    {
      tema: "vocabulario",
      habilidad: "Vocabulary in context",
      dificultad: "Medio",
      pregunta: "The word «scarce» in «Fresh water is becoming scarce in many regions» is closest in meaning to:",
      opciones: ["abundant", "insufficient", "polluted", "expensive"],
      correcta: 1,
      explicacion: "Scarce significa escaso, insuficiente. La oración dice que el agua dulce se está volviendo escasa en muchas regiones, es decir, insufficient. Abundant es lo contrario (abundante); polluted significa contaminada y expensive, costosa."
    },
    {
      tema: "gramatica",
      habilidad: "Past perfect",
      dificultad: "Medio",
      pregunta: "Choose the correct option: «By the time the manager arrived, the team ______ the report.»",
      opciones: ["has finished", "was finish", "finishes", "had finished"],
      correcta: 3,
      explicacion: "Para una acción que ya había terminado antes de otra acción en el pasado se usa el past perfect (had + participio): had finished. «Has finished» es present perfect, «finishes» es presente y «was finish» es incorrecto gramaticalmente."
    },
    {
      tema: "gramatica",
      habilidad: "Relative clauses",
      dificultad: "Medio",
      pregunta: "Choose the correct option: «The proposal, ______ was submitted last week, is still under review.»",
      opciones: ["who", "whose", "which", "whom"],
      correcta: 2,
      explicacion: "La oración habla de una cosa (the proposal) y usa una cláusula explicativa entre comas. En ese caso se usa which. Who y whom se usan para personas; whose indica posesión (cuyo/cuya) y no corresponde aquí."
    },
    {
      tema: "lectura",
      habilidad: "Reading comprehension",
      dificultad: "Medio",
      texto: "A recent study followed 2,000 workers for five years and found that those who took short breaks every 90 minutes reported less stress and made fewer mistakes than those who worked without pausing. The researchers caution, however, that breaks are useful only when they involve stepping away from the screen; checking social media at the desk did not produce the same effect.",
      pregunta: "According to the study, what kind of break was associated with less stress and fewer mistakes?",
      opciones: [
        "Any break, including checking social media at the desk.",
        "Only long vacations.",
        "Working without pausing.",
        "Breaks that involved stepping away from the screen."
      ],
      correcta: 3,
      explicacion: "El estudio encontró que quienes tomaban pausas breves cada 90 minutos tenían menos estrés y cometían menos errores, pero los investigadores aclaran que las pausas solo sirven si implican alejarse de la pantalla. Revisar redes sociales en el escritorio no produjo el mismo efecto, y las vacaciones no se mencionan."
    }
  ],

  // ================= CHILE · PAES =================

  "chile/paes/competencia-lectora": [
    {
      tema: "localizar",
      habilidad: "Localizar información explícita",
      dificultad: "Fácil",
      texto: "El archipiélago de Chiloé, en el sur de Chile, es conocido por sus iglesias de madera, construidas por carpinteros locales a partir del siglo XVII. Muchas de ellas fueron declaradas Patrimonio de la Humanidad por la UNESCO en el año 2000 y se caracterizan por sus tejados de tejuela de ciprés y su integración con el paisaje.",
      pregunta: "Según el texto, ¿qué material destaca en los tejados de las iglesias de Chiloé?",
      opciones: ["Tejuela de ciprés.", "Piedra volcánica.", "Zinc importado.", "Adobe y caña."],
      correcta: 0,
      explicacion: "El texto dice que las iglesias «se caracterizan por sus tejados de tejuela de ciprés». Los otros materiales no se mencionan. En este tipo de pregunta basta con buscar en el texto la palabra clave «tejados» y leer lo que sigue."
    },
    {
      tema: "localizar",
      habilidad: "Localizar información explícita",
      dificultad: "Fácil",
      texto: "El archipiélago de Chiloé, en el sur de Chile, es conocido por sus iglesias de madera, construidas por carpinteros locales a partir del siglo XVII. Muchas de ellas fueron declaradas Patrimonio de la Humanidad por la UNESCO en el año 2000 y se caracterizan por sus tejados de tejuela de ciprés y su integración con el paisaje.",
      pregunta: "¿En qué año fueron declaradas Patrimonio de la Humanidad muchas de estas iglesias?",
      opciones: ["1700", "1900", "2000", "2020"],
      correcta: 2,
      explicacion: "El texto dice que la UNESCO las declaró Patrimonio de la Humanidad «en el año 2000». El siglo XVII aparece como la época en que empezaron a construirse, no como el año de la declaración."
    },
    {
      tema: "interpretar",
      habilidad: "Interpretar y relacionar",
      dificultad: "Medio",
      texto: "A diferencia de otras aves, el pingüino de Humboldt no puede volar, pero nada a gran velocidad gracias a sus alas rígidas, que funcionan como aletas. Habita las costas de Chile y Perú, donde sigue al cardumen de peces que le sirve de alimento. La contaminación y la pesca excesiva han reducido su población en las últimas décadas.",
      pregunta: "¿Por qué se dice que las alas del pingüino de Humboldt «funcionan como aletas»?",
      opciones: [
        "Porque le permiten volar más alto.",
        "Porque cambian de color según la estación.",
        "Porque le ayudan a caminar sobre la arena.",
        "Porque le sirven para nadar velozmente bajo el agua."
      ],
      correcta: 3,
      explicacion: "El texto dice que el pingüino no puede volar, pero nada a gran velocidad gracias a sus alas rígidas, que funcionan como aletas. La comparación con las aletas se explica, entonces, porque le sirven para nadar. La opción de volar contradice el texto y las otras dos no tienen respaldo en él."
    },
    {
      tema: "interpretar",
      habilidad: "Interpretar y relacionar",
      dificultad: "Medio",
      texto: "A diferencia de otras aves, el pingüino de Humboldt no puede volar, pero nada a gran velocidad gracias a sus alas rígidas, que funcionan como aletas. Habita las costas de Chile y Perú, donde sigue al cardumen de peces que le sirve de alimento. La contaminación y la pesca excesiva han reducido su población en las últimas décadas.",
      pregunta: "¿Qué relación existe entre la pesca excesiva y el pingüino de Humboldt según el texto?",
      opciones: [
        "La pesca excesiva le ofrece más alimento.",
        "Al reducirse los peces de los que se alimenta, su población disminuye.",
        "La pesca excesiva no tiene relación con el pingüino.",
        "La pesca excesiva lo obliga a volar hacia el interior."
      ],
      correcta: 1,
      explicacion: "El texto dice que el pingüino sigue al cardumen de peces que le sirve de alimento y que la contaminación y la pesca excesiva han reducido su población. Se relaciona así: si la pesca excesiva agota los peces, el pingüino tiene menos alimento y su población disminuye. No se dice que la pesca le dé más alimento ni que el pingüino vuele."
    },
    {
      tema: "evaluar",
      habilidad: "Reflexionar y evaluar",
      dificultad: "Medio",
      texto: "Cada vez más municipios instalan puntos limpios para reciclar. Sin embargo, un punto limpio no sirve de nada si las personas llegan con bolsas mezcladas: el vidrio, el cartón y el plástico deben separarse en casa. La educación ambiental empieza, entonces, mucho antes de llegar al contenedor.",
      pregunta: "¿Cuál es la intención principal del autor al mencionar que «el vidrio, el cartón y el plástico deben separarse en casa»?",
      opciones: [
        "Criticar la existencia de los puntos limpios.",
        "Explicar que el éxito del reciclaje depende también de lo que se hace antes, en el hogar.",
        "Afirmar que reciclar es imposible sin tecnología.",
        "Demostrar que los municipios no invierten en educación."
      ],
      correcta: 1,
      explicacion: "El autor no está en contra de los puntos limpios: dice que son útiles solo si los residuos llegan separados. Con ese ejemplo refuerza su idea final: la educación ambiental empieza en casa, antes de llegar al contenedor. No afirma que reciclar sea imposible ni que los municipios no inviertan."
    }
  ],

  "chile/paes/matematica1": [
    {
      tema: "numeros",
      habilidad: "Porcentajes",
      dificultad: "Fácil",
      pregunta: "En una tienda, un artículo de $24.000 tiene un 25 % de descuento. ¿Cuánto se paga por él?",
      opciones: ["$18.000", "$6.000", "$19.200", "$21.000"],
      correcta: 0,
      explicacion: "El 25 % de $24.000 es 0,25 × 24.000 = $6.000, que es el descuento. Se resta al precio original: 24.000 − 6.000 = $18.000. También se puede calcular directo el 75 %: 24.000 × 0,75 = $18.000. La opción $6.000 es solo el descuento."
    },
    {
      tema: "numeros",
      habilidad: "Proporcionalidad inversa",
      dificultad: "Medio",
      pregunta: "Si 4 pintores pintan una pared en 6 horas, trabajando al mismo ritmo, ¿cuánto demorarán 6 pintores en pintar la misma pared?",
      opciones: ["3 horas", "9 horas", "4,5 horas", "4 horas"],
      correcta: 3,
      explicacion: "La cantidad de trabajo es 4 × 6 = 24 horas de un solo pintor. Repartidas entre 6 pintores: 24 ÷ 6 = 4 horas. Es una proporción inversa: al aumentar los pintores, el tiempo disminuye. La opción 9 horas aplicaría proporción directa por error."
    },
    {
      tema: "geometria",
      habilidad: "Círculo",
      dificultad: "Fácil",
      pregunta: "Un círculo tiene un radio de 5 cm. ¿Cuál es su área aproximada? (Usa π ≈ 3,14).",
      opciones: ["15,7 cm²", "31,4 cm²", "78,5 cm²", "157 cm²"],
      correcta: 2,
      explicacion: "El área del círculo es A = π × r² = 3,14 × 5² = 3,14 × 25 = 78,5 cm². La opción 31,4 cm² corresponde al perímetro o circunferencia (2 × π × r = 2 × 3,14 × 5), no al área, y 15,7 cm² es π × r."
    },
    {
      tema: "geometria",
      habilidad: "Volumen",
      dificultad: "Fácil",
      pregunta: "Un cubo tiene 4 cm de arista. ¿Cuál es su volumen?",
      opciones: ["16 cm³", "48 cm³", "64 cm³", "96 cm³"],
      correcta: 2,
      explicacion: "El volumen de un cubo es arista al cubo: V = 4 × 4 × 4 = 64 cm³. La opción 16 cm² sería el área de una cara (4 × 4); 48 cm³ resulta de multiplicar 12 aristas por 4 cm y 96 cm³ es el área total de las 6 caras (6 × 16), no el volumen."
    },
    {
      tema: "datos",
      habilidad: "Promedio ponderado",
      dificultad: "Medio",
      tabla: {
        encabezados: ["Libros leídos en el mes", "Estudiantes"],
        filas: [
          ["0", "2"],
          ["1", "6"],
          ["2", "8"],
          ["3", "4"]
        ]
      },
      pregunta: "La tabla muestra cuántos libros leyó cada estudiante de un curso en un mes. ¿Cuál es el promedio de libros leídos por estudiante?",
      opciones: ["1,5 libros", "1,7 libros", "2,0 libros", "2,5 libros"],
      correcta: 1,
      explicacion: "El total de estudiantes es 2 + 6 + 8 + 4 = 20. El total de libros leídos es 0×2 + 1×6 + 2×8 + 3×4 = 0 + 6 + 16 + 12 = 34. El promedio es 34 ÷ 20 = 1,7 libros por estudiante. No se puede promediar solo los valores 0, 1, 2 y 3 porque cada uno tiene distinta cantidad de estudiantes."
    }
  ],

  "chile/paes/matematica2": [
    {
      tema: "algebra",
      habilidad: "Funciones",
      dificultad: "Medio",
      pregunta: "Si f(x) = x² − 4x + 1, ¿cuál es el valor de f(3)?",
      opciones: ["22", "1", "4", "−2"],
      correcta: 3,
      explicacion: "Se reemplaza x por 3: f(3) = 3² − 4×3 + 1 = 9 − 12 + 1 = −2. Hay que respetar la jerarquía de operaciones y los signos: 9 − 12 es −3 y −3 + 1 es −2."
    },
    {
      tema: "algebra",
      habilidad: "Sistemas de ecuaciones",
      dificultad: "Medio",
      pregunta: "Resuelve el sistema: x + y = 10 y 2x − y = 5. ¿Cuánto vale x?",
      opciones: ["3", "4", "5", "15"],
      correcta: 2,
      explicacion: "Al sumar las dos ecuaciones se elimina la y: (x + y) + (2x − y) = 10 + 5, es decir, 3x = 15, de donde x = 5. Reemplazando en la primera ecuación, y = 5. Se comprueba en la segunda: 2×5 − 5 = 5."
    },
    {
      tema: "geometria",
      habilidad: "Teorema de Pitágoras",
      dificultad: "Medio",
      pregunta: "En un triángulo rectángulo, la hipotenusa mide 13 cm y uno de los catetos mide 5 cm. ¿Cuánto mide el otro cateto?",
      opciones: ["8 cm", "12 cm", "13 cm", "18 cm"],
      correcta: 1,
      explicacion: "Por el teorema de Pitágoras, hipotenusa² = cateto² + cateto². Entonces 13² = 5² + c², es decir, 169 = 25 + c², de donde c² = 144 y c = 12 cm. La opción 18 cm resultaría de sumar 13 + 5, y 8 cm de restar 13 − 5."
    },
    {
      tema: "geometria",
      habilidad: "Ecuación de la recta",
      dificultad: "Medio",
      pregunta: "¿Cuál es la ecuación de la recta que pasa por los puntos (1, 2) y (3, 6)?",
      opciones: ["y = 2x", "y = 2x + 1", "y = 3x − 1", "y = x + 1"],
      correcta: 0,
      explicacion: "La pendiente es el cambio en y dividido entre el cambio en x: (6 − 2) ÷ (3 − 1) = 4 ÷ 2 = 2. Con el punto (1, 2): y − 2 = 2(x − 1), de donde y = 2x. Se comprueba con (3, 6): 2 × 3 = 6. Las otras rectas no pasan por los dos puntos."
    },
    {
      tema: "probabilidad",
      habilidad: "Probabilidad",
      dificultad: "Medio",
      pregunta: "Se elige al azar un número entero del 1 al 20. ¿Cuál es la probabilidad de que sea múltiplo de 3 o de 5?",
      opciones: ["1/2", "9/20", "2/5", "11/20"],
      correcta: 1,
      explicacion: "Múltiplos de 3 del 1 al 20: 3, 6, 9, 12, 15 y 18 (6). Múltiplos de 5: 5, 10, 15 y 20 (4). El 15 se repite en ambas listas, así que se cuenta una sola vez: 6 + 4 − 1 = 9 casos favorables de 20 posibles. La probabilidad es 9/20."
    }
  ],

  "chile/paes/ciencias": [
    {
      tema: "biologia",
      habilidad: "Célula",
      dificultad: "Fácil",
      pregunta: "¿Cuál de las siguientes estructuras está presente tanto en las células animales como en las vegetales?",
      opciones: ["Cloroplasto.", "Pared celular.", "Núcleo.", "Vacuola central gigante."],
      correcta: 2,
      explicacion: "Tanto las células animales como las vegetales son eucariontes y tienen núcleo, donde se guarda el material genético. Los cloroplastos y la pared celular son propios de las células vegetales, y la vacuola central gigante es característica de la célula vegetal adulta."
    },
    {
      tema: "biologia",
      habilidad: "Genética",
      dificultad: "Medio",
      pregunta: "Una mutación en el ADN de una célula puede...",
      opciones: [
        "aumentar siempre el tamaño del organismo.",
        "cambiar la información para producir una proteína.",
        "convertir a la célula en un virus.",
        "impedir la respiración de todas las células del cuerpo."
      ],
      correcta: 1,
      explicacion: "El ADN contiene la información para fabricar proteínas. Si cambia su secuencia (una mutación), puede cambiar la proteína que se produce y, con ella, algún rasgo o función celular. No siempre aumenta el tamaño del organismo, no transforma células en virus y no afecta necesariamente a todas las células."
    },
    {
      tema: "fisica",
      habilidad: "Cinemática",
      dificultad: "Fácil",
      pregunta: "Un auto se mueve a velocidad constante de 20 m/s durante 10 s. ¿Qué distancia recorre?",
      opciones: ["2 m", "20 m", "200 m", "400 m"],
      correcta: 2,
      explicacion: "A velocidad constante, la distancia es velocidad por tiempo: d = v × t = 20 m/s × 10 s = 200 m. Las unidades se cancelan correctamente (m/s × s = m). Las otras opciones dividen mal o multiplican de más."
    },
    {
      tema: "fisica",
      habilidad: "Electricidad",
      dificultad: "Medio",
      pregunta: "Si un resistor de 10 Ω se conecta a una batería de 6 V, ¿cuál es la corriente que circula por él?",
      opciones: ["0,6 A", "1,67 A", "16,7 A", "60 A"],
      correcta: 0,
      explicacion: "La ley de Ohm dice que V = I × R, por lo que I = V ÷ R = 6 V ÷ 10 Ω = 0,6 A. La opción 1,67 A resultaría de dividir R entre V (10 ÷ 6) y 60 A de multiplicar V por R."
    },
    {
      tema: "quimica",
      habilidad: "Conservación de la masa",
      dificultad: "Medio",
      pregunta: "En un recipiente cerrado, 10 g de una sustancia A reaccionan completamente con 15 g de una sustancia B y se produce una única sustancia C. ¿Cuántos gramos de C se forman?",
      opciones: ["5 g", "10 g", "15 g", "25 g"],
      correcta: 3,
      explicacion: "Según la ley de conservación de la masa (Lavoisier), en un sistema cerrado la masa de los reactivos es igual a la masa de los productos. Por eso se forman 10 g + 15 g = 25 g de C. La opción 5 g resultaría de restar las masas en lugar de sumarlas."
    }
  ],

  "chile/paes/historia-ciencias-sociales": [
    {
      tema: "historia",
      habilidad: "Independencia de Chile",
      dificultad: "Fácil",
      pregunta: "¿Qué proceso histórico llevó a la independencia de Chile respecto de España a comienzos del siglo XIX?",
      opciones: [
        "La Revolución Industrial inglesa.",
        "La Guerra Fría.",
        "La Primera Guerra Mundial.",
        "Las guerras de independencia hispanoamericanas, influidas por las ideas ilustradas y la crisis de la monarquía española."
      ],
      correcta: 3,
      explicacion: "La independencia de Chile forma parte de las guerras de independencia hispanoamericanas de comienzos del siglo XIX. Influyeron las ideas de la Ilustración, la crisis de la monarquía española tras la invasión napoleónica y el ejemplo de otras colonias. La Revolución Industrial fue un proceso económico inglés y las guerras mundiales son del siglo XX."
    },
    {
      tema: "historia",
      habilidad: "Guerra Fría",
      dificultad: "Medio",
      pregunta: "¿Qué caracterizó al periodo de la Guerra Fría (1947–1991)?",
      opciones: [
        "La cooperación total entre Estados Unidos y la Unión Soviética.",
        "La rivalidad política, económica e ideológica entre el bloque capitalista y el bloque socialista.",
        "La desaparición de los Estados nacionales.",
        "El fin de las alianzas militares en el mundo."
      ],
      correcta: 1,
      explicacion: "Tras la Segunda Guerra Mundial, el mundo se dividió en dos bloques liderados por Estados Unidos (capitalista) y la Unión Soviética (socialista). Fue una rivalidad política, económica e ideológica que, aunque no enfrentó directamente a las dos potencias, generó conflictos en otros países y alianzas militares como la OTAN y el Pacto de Varsovia."
    },
    {
      tema: "formacion",
      habilidad: "Democracia",
      dificultad: "Medio",
      pregunta: "¿Cuál es un principio básico del Estado democrático de derecho?",
      opciones: [
        "La concentración de todos los poderes en una sola persona.",
        "La separación de poderes y el respeto a los derechos fundamentales.",
        "La censura previa de la prensa.",
        "La imposibilidad de reclamar las decisiones públicas."
      ],
      correcta: 1,
      explicacion: "En un Estado democrático de derecho el poder no se concentra en una sola persona: se reparte entre órganos (legislativo, ejecutivo y judicial) que se controlan entre sí. Además, las autoridades están sometidas a la ley y deben respetar los derechos fundamentales. La censura previa y la falta de reclamo son contrarias a la democracia."
    },
    {
      tema: "economia",
      habilidad: "Oferta y demanda",
      dificultad: "Medio",
      pregunta: "Si en un mercado la demanda de un producto aumenta mientras la oferta se mantiene igual, ¿qué ocurre normalmente con su precio?",
      opciones: ["Tiende a subir.", "Tiende a bajar.", "Se mantiene exactamente igual.", "El producto desaparece del mercado."],
      correcta: 0,
      explicacion: "Si más personas quieren comprar el mismo producto y la cantidad disponible no cambia, el producto se vuelve relativamente más escaso. Ante una mayor demanda, los vendedores pueden subir el precio y aun así encontrar compradores. Si la oferta aumentara sin cambiar la demanda, el precio tendería a bajar."
    },
    {
      tema: "economia",
      habilidad: "Banco central",
      dificultad: "Medio",
      pregunta: "¿Cuál es una función típica del Banco Central de un país?",
      opciones: [
        "Cobrar los impuestos.",
        "Administrar justicia.",
        "Conducir la política monetaria para contribuir a la estabilidad de los precios.",
        "Definir el presupuesto de la educación."
      ],
      correcta: 2,
      explicacion: "El Banco Central conduce la política monetaria: regula la cantidad de dinero y las tasas de interés para controlar la inflación y contribuir a la estabilidad de los precios. Cobrar impuestos corresponde a la administración tributaria, administrar justicia a los tribunales y definir el presupuesto público al Gobierno y al Congreso."
    }
  ],

  // ================= MÉXICO · EXANI-II =================
  // Las preguntas de la app tienen 4 opciones (A, B, C y D).

  "mexico/exani2/comprension-lectora": [
    {
      tema: "literal",
      habilidad: "Comprensión literal",
      dificultad: "Fácil",
      texto: "El ajolote es un anfibio originario de los canales de Xochimilco, en la Ciudad de México. A diferencia de otros anfibios, conserva sus branquias durante toda su vida adulta y puede regenerar extremidades completas cuando las pierde. Su nombre proviene del náhuatl axolotl, que significa «monstruo de agua», y hoy está en peligro de extinción debido a la contaminación y a la introducción de especies invasoras.",
      pregunta: "Según el texto, ¿qué capacidad especial tiene el ajolote?",
      opciones: [
        "Regenerar extremidades completas.",
        "Cambiar de sexo durante su vida.",
        "Vivir fuera del agua toda su vida adulta.",
        "Cambiar de color según la temperatura del agua."
      ],
      correcta: 0,
      explicacion: "El texto dice que el ajolote «puede regenerar extremidades completas cuando las pierde». No menciona cambios de sexo ni cambios de color, y, al contrario, dice que conserva sus branquias durante toda su vida adulta, lo que indica que vive en el agua."
    },
    {
      tema: "literal",
      habilidad: "Comprensión literal",
      dificultad: "Fácil",
      texto: "El ajolote es un anfibio originario de los canales de Xochimilco, en la Ciudad de México. A diferencia de otros anfibios, conserva sus branquias durante toda su vida adulta y puede regenerar extremidades completas cuando las pierde. Su nombre proviene del náhuatl axolotl, que significa «monstruo de agua», y hoy está en peligro de extinción debido a la contaminación y a la introducción de especies invasoras.",
      pregunta: "¿Cuál es una causa de que el ajolote esté en peligro de extinción, según el texto?",
      opciones: [
        "La falta de alimento en los canales.",
        "La contaminación y la introducción de especies invasoras.",
        "El hecho de conservar sus branquias.",
        "La regeneración de sus extremidades, que gasta mucha energía."
      ],
      correcta: 1,
      explicacion: "El texto señala que está en peligro «debido a la contaminación y a la introducción de especies invasoras». La falta de alimento no se menciona, y ni conservar las branquias ni regenerar extremidades son causas de extinción: son características de la especie."
    },
    {
      tema: "inferencial",
      habilidad: "Comprensión inferencial",
      dificultad: "Medio",
      texto: "María dejó sobre la mesa su tarea de biología y salió al patio a colgar la ropa. Cuando volvió, la hoja estaba cubierta de huellas pequeñas y húmedas, y el saco de alimento del perro estaba abierto.",
      pregunta: "¿Qué se puede inferir de lo que encontró María?",
      opciones: [
        "El perro se subió a la mesa y abrió su alimento.",
        "Alguien robó el alimento del perro.",
        "El viento mojó la tarea.",
        "María olvidó cerrar la ventana antes de salir."
      ],
      correcta: 0,
      explicacion: "Las huellas pequeñas sobre la hoja y el saco de alimento abierto apuntan al perro, el único animal mencionado en el texto. El viento no deja huellas ni abre un saco, una ventana abierta no explica las huellas ni el alimento abierto, y no hay ningún dato que indique un robo."
    },
    {
      tema: "inferencial",
      habilidad: "Comprensión inferencial",
      dificultad: "Medio",
      texto: "En las ciudades costeras, muchas familias instalan tinacos en las azoteas para almacenar agua. Aunque esto ayuda cuando el servicio se interrumpe, también crea criaderos de mosquitos si no se limpian y se tapan adecuadamente. Por eso, las campañas de salud insisten en revisarlos cada semana.",
      pregunta: "¿Qué se desprende del texto sobre los tinacos?",
      opciones: [
        "Son la única causa de los problemas de agua en las ciudades costeras.",
        "Deberían prohibirse en todas las ciudades costeras.",
        "Pueden ser útiles, pero representan un riesgo sanitario si no se les da mantenimiento.",
        "Son más peligrosos que beneficiosos en todas las ciudades costeras."
      ],
      correcta: 2,
      explicacion: "El texto reconoce una ventaja (ayudan cuando se interrumpe el servicio) y un riesgo (criaderos de mosquitos si no se limpian ni se tapan). Por eso la conclusión es que son útiles pero requieren mantenimiento. No son la única causa de problemas de agua, el texto no pide prohibirlos y tampoco afirma que siempre sean más peligrosos que beneficiosos."
    },
    {
      tema: "critica",
      habilidad: "Lectura crítica",
      dificultad: "Medio",
      texto: "Algunos consideran que prohibir el uso de celulares en las aulas mejora la atención de los estudiantes. Sin embargo, la evidencia es mixta: en algunas escuelas las prohibiciones reducen las distracciones, mientras que en otras los docentes prefieren integrar los celulares en actividades guiadas. El debate, por tanto, está lejos de cerrarse.",
      pregunta: "¿Cuál es la postura del autor del texto?",
      opciones: [
        "Está totalmente a favor de prohibir los celulares.",
        "Está totalmente en contra de prohibir los celulares.",
        "Presenta el debate como abierto y con evidencia mixta.",
        "Asegura que las prohibiciones siempre reducen las distracciones."
      ],
      correcta: 2,
      explicacion: "El autor no toma partido: menciona que la evidencia es mixta, da ejemplos de escuelas en las que la prohibición ayuda y de otras en las que se prefiere integrar los celulares, y concluye que «el debate está lejos de cerrarse». Por eso no corresponden ni las posturas totales ni la idea de que las prohibiciones siempre funcionan."
    }
  ],

  "mexico/exani2/redaccion-indirecta": [
    {
      tema: "coherencia",
      habilidad: "Orden de las ideas",
      dificultad: "Fácil",
      pregunta: "Ordena las oraciones para formar un párrafo coherente: 1. Primero se mezclan la harina y la levadura con agua tibia. 2. Luego se amasa durante diez minutos. 3. Después se deja reposar hasta que la masa crezca. 4. Finalmente se hornea hasta que dore. ¿Cuál es el orden correcto?",
      opciones: ["1, 2, 3, 4", "2, 1, 4, 3", "3, 2, 1, 4", "1, 3, 2, 4"],
      correcta: 0,
      explicacion: "Los marcadores de orden («primero», «luego», «después», «finalmente») indican la secuencia lógica de la receta: mezclar, amasar, dejar reposar y hornear. El orden 1, 2, 3, 4 es el único que respeta tanto esos marcadores como la lógica del proceso."
    },
    {
      tema: "coherencia",
      habilidad: "Unidad del párrafo",
      dificultad: "Medio",
      texto: "La lectura en voz alta tiene varios beneficios. (1) Ayuda a mejorar la pronunciación. (2) Fortalece la comprensión del texto. (3) Los automóviles eléctricos son cada vez más comunes. (4) Además, aumenta la confianza para hablar en público.",
      pregunta: "¿Cuál oración no pertenece al párrafo?",
      opciones: ["Oración 1.", "Oración 4.", "Oración 3.", "Oración 2."],
      correcta: 2,
      explicacion: "El párrafo trata sobre los beneficios de leer en voz alta: pronunciación, comprensión y confianza. La oración 3 habla de los automóviles eléctricos, un tema completamente distinto que rompe la unidad del párrafo."
    },
    {
      tema: "cohesion",
      habilidad: "Conectores",
      dificultad: "Medio",
      pregunta: "Completa la oración: «Ana estudió toda la semana para el examen; ______, obtuvo la calificación más alta del grupo».",
      opciones: ["sin embargo", "por lo tanto", "aunque", "además"],
      correcta: 1,
      explicacion: "Estudiar toda la semana es la causa y obtener la calificación más alta es la consecuencia esperada. El conector que expresa consecuencia es «por lo tanto». «Sin embargo» y «aunque» expresan contraste u oposición, y «además» agrega información; ninguno marca la relación de causa y consecuencia entre las dos partes."
    },
    {
      tema: "cohesion",
      habilidad: "Pronombres y referencia",
      dificultad: "Medio",
      texto: "La ballena gris viaja cada año desde el Ártico hasta las lagunas de Baja California. Allí, ______ da a luz a sus crías.",
      pregunta: "¿Cuál palabra completa mejor el texto?",
      opciones: ["éstas", "ella", "ellos", "éste"],
      correcta: 1,
      explicacion: "La palabra debe referirse a «la ballena gris», que es femenina y singular. «Ella» concuerda y además es quien da a luz a las crías. «Éstas» se refiere a las lagunas, «ellos» es masculino plural y «éste» es masculino singular, así que ninguno funciona."
    },
    {
      tema: "normativa",
      habilidad: "Ortografía",
      dificultad: "Medio",
      pregunta: "Elige la oración que está escrita correctamente:",
      opciones: [
        "No sé si iré a la fiesta, pero creo que sí.",
        "No se si iré a la fiesta, pero creo que si.",
        "No sé si iré a la fiesta, pero creo que si.",
        "No se si iré a la fiesta, pero creo que sí."
      ],
      correcta: 0,
      explicacion: "«Sé» lleva tilde cuando es del verbo saber («no sé»); «sí» lleva tilde cuando es afirmación («creo que sí»); y «si» no lleva tilde cuando introduce una condición o duda («si iré»). Solo «No sé si iré a la fiesta, pero creo que sí» sigue las tres reglas; las otras oraciones fallan al menos en una de ellas."
    }
  ],

  "mexico/exani2/pensamiento-matematico": [
    {
      tema: "aritmetica",
      habilidad: "Porcentajes",
      dificultad: "Fácil",
      pregunta: "Un artículo cuesta $250 y tiene un descuento del 20 %. ¿Cuánto se paga por él?",
      opciones: ["$50", "$200", "$230", "$300"],
      correcta: 1,
      explicacion: "El 20 % de $250 es 0,20 × 250 = $50, que es el descuento. Se resta al precio original: 250 − 50 = $200. Otra forma es calcular el 80 %: 250 × 0,80 = $200. La opción $50 es solo el descuento y $300 resulta de sumar el 20 % en lugar de restarlo."
    },
    {
      tema: "aritmetica",
      habilidad: "Proporcionalidad inversa",
      dificultad: "Medio",
      pregunta: "Si tres obreros construyen una barda en 12 días, ¿en cuántos días construirán la misma barda seis obreros trabajando al mismo ritmo?",
      opciones: ["4 días", "6 días", "24 días", "9 días"],
      correcta: 1,
      explicacion: "El trabajo total equivale a 3 × 12 = 36 días de un solo obrero. Repartidos entre 6 obreros: 36 ÷ 6 = 6 días. Al duplicar el número de obreros, el tiempo se reduce a la mitad. La opción 24 días aplicaría proporción directa por error."
    },
    {
      tema: "algebra",
      habilidad: "Ecuaciones lineales",
      dificultad: "Fácil",
      pregunta: "Si 4x − 7 = 2x + 9, ¿cuál es el valor de x?",
      opciones: ["8", "4", "16", "1"],
      correcta: 0,
      explicacion: "Se agrupan las x a un lado y los números al otro: 4x − 2x = 9 + 7, es decir, 2x = 16. Al dividir entre 2, x = 8. Se comprueba: 4×8 − 7 = 25 y 2×8 + 9 = 25. El valor 1 aparece si se resta 7 en lugar de sumarlo al pasar el término al otro lado."
    },
    {
      tema: "algebra",
      habilidad: "Sucesiones",
      dificultad: "Medio",
      pregunta: "¿Cuál es el siguiente término de la sucesión 3, 7, 15, 31, ...?",
      opciones: ["47", "62", "63", "64"],
      correcta: 2,
      explicacion: "Cada término se obtiene multiplicando el anterior por 2 y sumando 1: 3×2+1=7, 7×2+1=15, 15×2+1=31. Entonces el siguiente es 31×2+1=63. Otra forma: las diferencias son 4, 8 y 16, que se duplican; la siguiente diferencia es 32 y 31 + 32 = 63."
    },
    {
      tema: "geometria",
      habilidad: "Área del triángulo",
      dificultad: "Fácil",
      pregunta: "Un triángulo tiene 10 cm de base y 6 cm de altura. ¿Cuál es su área?",
      opciones: ["60 cm²", "16 cm²", "30 cm²", "20 cm²"],
      correcta: 2,
      explicacion: "El área del triángulo es base por altura dividida entre 2: (10 × 6) ÷ 2 = 60 ÷ 2 = 30 cm². La opción 60 cm² olvida dividir entre 2, 16 cm² resulta de sumar la base y la altura, y 20 cm² saldría de dividir entre 3 en lugar de entre 2."
    }
  ],

  // ================= BRASIL · ENEM =================
  // Las preguntas van en portugués, como en el ENEM; la explicación va en español.

  "brasil/enem/lenguajes": [
    {
      tema: "interpretacion",
      habilidad: "Interpretação de texto",
      dificultad: "Fácil",
      texto: "A internet mudou a forma como as pessoas se informam. Hoje, qualquer cidadão com um celular pode publicar uma notícia em segundos. Essa facilidade, no entanto, tem um preço: notícias falsas se espalham rapidamente e podem causar danos reais. Por isso, antes de compartilhar uma informação, é importante verificar a fonte e comparar com outros veículos confiáveis.",
      pregunta: "De acordo com o texto, o que o leitor deve fazer antes de compartilhar uma informação?",
      opciones: [
        "Verificar a fonte e comparar com outros veículos confiáveis.",
        "Publicar rapidamente para ser o primeiro.",
        "Evitar usar o celular para se informar.",
        "Compartilhar apenas notícias com imagens."
      ],
      correcta: 0,
      explicacion: "El texto lo dice al final: «antes de compartilhar uma informação, é importante verificar a fonte e comparar com outros veículos confiáveis». No recomienda publicar rápido ni dejar de usar el celular, y no menciona las imágenes."
    },
    {
      tema: "interpretacion",
      habilidad: "Interpretação de texto",
      dificultad: "Medio",
      texto: "A leitura literária não serve apenas para entreter. Ao acompanhar as escolhas de uma personagem, o leitor experimenta outros pontos de vista e aprende a lidar com a ambiguidade: nem sempre há um culpado claro ou uma solução simples. Essa experiência, segundo educadores, ajuda a formar cidadãos mais tolerantes e críticos.",
      pregunta: "Segundo o texto, qual é um efeito da leitura literária?",
      opciones: [
        "Ensinar soluções simples para problemas complexos.",
        "Substituir o entretenimento por obrigações escolares.",
        "Ajudar a formar cidadãos mais tolerantes e críticos.",
        "Mostrar que sempre existe um culpado claro."
      ],
      correcta: 2,
      explicacion: "El texto afirma que la experiencia de leer literatura «ajuda a formar cidadãos mais tolerantes e críticos». Al contrario de lo que dicen las otras opciones, señala que no siempre hay un culpable claro ni una solución simple, y no plantea sustituir el entretenimiento."
    },
    {
      tema: "lengua-literatura",
      habilidad: "Figuras de linguagem",
      dificultad: "Medio",
      texto: "«O vento sussurrava segredos entre as folhas.»",
      pregunta: "Qual figura de linguagem predomina nesse verso?",
      opciones: ["Hipérbole.", "Comparação.", "Eufemismo.", "Personificação (prosopopeia)."],
      correcta: 3,
      explicacion: "La personificación (prosopopeya) atribuye acciones o cualidades humanas a seres que no lo son. Aquí el viento «susurra» (sussurrava), una acción humana. La hipérbole sería una exageración; el eufemismo, una forma suave de decir algo desagradable; la comparación usaría un término comparativo como «como»."
    },
    {
      tema: "lengua-literatura",
      habilidad: "Variação linguística",
      dificultad: "Medio",
      pregunta: "«Cê vai lá hoje?» e «Você vai lá hoje?» representam diferentes usos da língua. Qual afirmação está de acordo com a sociolinguística?",
      opciones: [
        "A primeira frase é um erro que deve ser corrigido em qualquer situação.",
        "As duas são variedades linguísticas adequadas a situações diferentes; nenhuma é superior à outra.",
        "A segunda frase é sempre inadequada em qualquer contexto.",
        "Só existe língua correta quando se segue a norma-padrão."
      ],
      correcta: 1,
      explicacion: "La sociolingüística estudia la lengua en uso y muestra que existen variedades: «cê» es una forma coloquial propia del habla informal, y «você» es la forma estándar. Ambas son adecuadas según la situación comunicativa; ninguna es «superior» a la otra, y la norma estándar es solo una de las variedades."
    },
    {
      tema: "ingles",
      habilidad: "Reading comprehension",
      dificultad: "Fácil",
      texto: "The museum is closed on Mondays, but it opens from Tuesday to Sunday.",
      pregunta: "On which day can you visit the museum?",
      opciones: ["Monday.", "Sunday.", "Only Tuesday.", "Never."],
      correcta: 1,
      explicacion: "El texto dice que el museo está cerrado los lunes («closed on Mondays») y que abre de martes a domingo («from Tuesday to Sunday»). Por eso se puede visitar un domingo. Las otras opciones contradicen la información del texto."
    }
  ],

  "brasil/enem/ciencias-humanas": [
    {
      tema: "historia",
      habilidad: "Brasil colonial",
      dificultad: "Fácil",
      pregunta: "No Brasil colonial, a economia açucareira do Nordeste organizou-se em torno de...",
      opciones: [
        "pequenas propriedades familiares e trabalho assalariado.",
        "latifúndios (engenhos) e trabalho escravo de africanos e afrodescendentes.",
        "fábricas urbanas com mão de obra livre.",
        "cooperativas de imigrantes europeus."
      ],
      correcta: 1,
      explicacion: "La economía azucarera colonial se organizó en grandes propiedades (latifundios) llamadas engenhos, con trabajo esclavo de africanos y afrodescendientes. Las pequeñas propiedades con trabajo asalariado, las fábricas urbanas y las cooperativas de inmigrantes europeos corresponden a otros periodos y regiones."
    },
    {
      tema: "historia",
      habilidad: "Era Vargas",
      dificultad: "Medio",
      pregunta: "A Era Vargas (1930–1945) foi marcada por...",
      opciones: [
        "privatização de todas as empresas estatais.",
        "plena democracia liberal durante todo o período, sem censura.",
        "ampliação dos direitos trabalhistas e forte intervenção do Estado na economia, com um regime autoritário no Estado Novo.",
        "fim da legislação trabalhista no Brasil."
      ],
      correcta: 2,
      explicacion: "La Era Vargas se caracterizó por la ampliación de los derechos laborales (legislación del trabajo, justicia laboral), la fuerte intervención del Estado en la economía y, entre 1937 y 1945, por el Estado Novo, un régimen autoritario con censura y represión política. No fue una democracia liberal plena, no privatizó las empresas estatales y creó, más bien, legislación laboral."
    },
    {
      tema: "geografia",
      habilidad: "Urbanização",
      dificultad: "Fácil",
      pregunta: "O processo de urbanização no Brasil intensificou-se a partir de meados do século XX devido, principalmente, à...",
      opciones: [
        "redução das taxas de natalidade no campo.",
        "proibição da agricultura familiar.",
        "desconcentração industrial e ao êxodo urbano.",
        "mecanização do campo e à industrialização, que atraíram trabalhadores para as cidades."
      ],
      correcta: 3,
      explicacion: "La mecanización del campo redujo la necesidad de mano de obra rural y expulsó a muchos trabajadores hacia las ciudades, mientras la industrialización urbana ofrecía empleo. Ese proceso migratorio (éxodo rural) intensificó la urbanización brasileña desde mediados del siglo XX. No hubo prohibición de la agricultura familiar ni un éxodo urbano."
    },
    {
      tema: "geografia",
      habilidad: "Meio ambiente",
      dificultad: "Medio",
      pregunta: "O desmatamento da Amazônia contribui para o aquecimento global porque...",
      opciones: [
        "aumenta a absorção de dióxido de carbono pelas florestas.",
        "reduz a retirada de CO₂ da atmosfera e libera carbono armazenado na vegetação.",
        "provoca exclusivamente o resfriamento do planeta.",
        "impede a formação de chuvas na Europa."
      ],
      correcta: 1,
      explicacion: "Los bosques absorben dióxido de carbono (CO₂) de la atmósfera. Al deforestarlos, se reduce esa absorción y, además, el carbono almacenado en la vegetación se libera a la atmósfera al quemarse o descomponerse, lo que intensifica el efecto invernadero. No aumenta la absorción ni enfría el planeta."
    },
    {
      tema: "filosofia",
      habilidad: "Contratualismo",
      dificultad: "Medio",
      pregunta: "A ideia de que os governos devem se basear em um contrato social e no consentimento dos cidadãos está associada a pensadores como...",
      opciones: [
        "Hobbes, Locke e Rousseau.",
        "Platão, Aristóteles e Tomás de Aquino.",
        "Comte, Durkheim e Weber.",
        "Descartes, Espinosa e Leibniz."
      ],
      correcta: 0,
      explicacion: "El contrato social es la idea de que la sociedad política nace de un pacto entre sus miembros. Sus principales representantes son Hobbes, Locke y Rousseau (siglos XVII y XVIII). Platón y Aristóteles son filósofos griegos anteriores; Comte, Durkheim y Weber son sociólogos; Descartes, Espinosa y Leibniz son racionalistas modernos."
    }
  ],

  "brasil/enem/ciencias-naturaleza": [
    {
      tema: "biologia",
      habilidad: "Cadeia alimentar",
      dificultad: "Fácil",
      pregunta: "Em uma cadeia alimentar composta por capim → gafanhoto → sapo → cobra, o sapo ocupa o lugar de...",
      opciones: ["produtor.", "consumidor primário.", "consumidor secundário.", "decompositor."],
      correcta: 2,
      explicacion: "El pasto (capim) es el productor, porque fabrica su propio alimento por fotosíntesis. El saltamontes (gafanhoto), que come pasto, es el consumidor primario. El sapo, que come saltamontes, es el consumidor secundario, y la serpiente (cobra) es el consumidor terciario."
    },
    {
      tema: "biologia",
      habilidad: "Genética",
      dificultad: "Medio",
      pregunta: "No cruzamento entre duas plantas heterozigotas (Aa × Aa), qual é a proporção esperada de descendentes com o fenótipo recessivo (aa)?",
      opciones: ["0 %", "75 %", "50 %", "25 %"],
      correcta: 3,
      explicacion: "En el cruzamiento Aa × Aa, las combinaciones posibles son AA, Aa, Aa y aa, cada una con 25 % de probabilidad. Solo aa muestra el fenotipo recesivo, por lo que la proporción esperada es 1 de cada 4, es decir, 25 %."
    },
    {
      tema: "fisica",
      habilidad: "Cinemática",
      dificultad: "Fácil",
      pregunta: "Um carro percorre 120 km em 2 horas. Qual é a sua velocidade média?",
      opciones: ["30 km/h", "60 km/h", "120 km/h", "240 km/h"],
      correcta: 1,
      explicacion: "La velocidad media es la distancia recorrida dividida entre el tiempo: vm = Δs ÷ Δt = 120 km ÷ 2 h = 60 km/h. Las otras opciones dividen mal o multiplican la distancia por el tiempo."
    },
    {
      tema: "fisica",
      habilidad: "Energia elétrica",
      dificultad: "Medio",
      pregunta: "Um aparelho de 1.000 W funciona por 2 horas. Quantos kWh de energia elétrica consome?",
      opciones: ["0,5 kWh", "1 kWh", "2 kWh", "2.000 kWh"],
      correcta: 2,
      explicacion: "Primero se pasa la potencia a kilovatios: 1.000 W = 1 kW. La energía es potencia por tiempo: E = 1 kW × 2 h = 2 kWh. La opción 2.000 corresponde a vatios-hora (Wh), no a kilovatios-hora."
    },
    {
      tema: "quimica",
      habilidad: "pH",
      dificultad: "Fácil",
      pregunta: "Qual das substâncias a seguir apresenta pH ácido?",
      opciones: [
        "Suco de limão (pH ≈ 2).",
        "Água sanitária (pH ≈ 12).",
        "Leite de magnésia (pH ≈ 10).",
        "Água pura (pH = 7)."
      ],
      correcta: 0,
      explicacion: "El pH ácido es menor que 7. El jugo de limón tiene pH ≈ 2, así que es ácido. La lejía (água sanitária) y la leche de magnesia son básicas (pH mayor que 7), y el agua pura es neutra (pH = 7)."
    }
  ],

  "brasil/enem/matematicas": [
    {
      tema: "aritmetica",
      habilidad: "Porcentagem",
      dificultad: "Fácil",
      pregunta: "Uma bicicleta custa R$ 1.200,00. Na promoção, ela recebe um desconto de 15 %. Qual é o preço final?",
      opciones: ["R$ 1.020,00", "R$ 180,00", "R$ 1.050,00", "R$ 1.380,00"],
      correcta: 0,
      explicacion: "El 15 % de R$ 1.200 es 0,15 × 1.200 = R$ 180, que es el descuento. El precio final es 1.200 − 180 = R$ 1.020. También se calcula como 1.200 × 0,85 = 1.020. La opción R$ 180 es solo el descuento."
    },
    {
      tema: "aritmetica",
      habilidad: "Escalas",
      dificultad: "Medio",
      pregunta: "Em um mapa, 1 cm corresponde a 25 km. Se dois pontos estão a 8 cm no mapa, qual é a distância real?",
      opciones: ["32 km", "100 km", "200 km", "500 km"],
      correcta: 2,
      explicacion: "Cada centímetro del mapa representa 25 km reales. Entonces 8 cm representan 8 × 25 = 200 km. La opción 32 km sumaría 25 + 8 o multiplicaría mal, y 100 km correspondería a 4 cm."
    },
    {
      tema: "funciones",
      habilidad: "Função afim",
      dificultad: "Fácil",
      pregunta: "O preço de um serviço é dado por P(x) = 50 + 30x, em que x é o número de horas trabalhadas. Qual é o preço para 4 horas?",
      opciones: ["R$ 120,00", "R$ 230,00", "R$ 200,00", "R$ 170,00"],
      correcta: 3,
      explicacion: "Se reemplaza x por 4 en la fórmula: P(4) = 50 + 30 × 4 = 50 + 120 = 170. El servicio cuesta R$ 170 por 4 horas. La opción 200 olvida sumar el valor fijo de 50."
    },
    {
      tema: "funciones",
      habilidad: "Geometria plana",
      dificultad: "Fácil",
      pregunta: "Um terreno retangular tem 12 m de comprimento e 8 m de largura. Qual é a área total do terreno?",
      opciones: ["20 m²", "40 m²", "96 m²", "192 m²"],
      correcta: 2,
      explicacion: "El área de un rectángulo es largo por ancho: 12 × 8 = 96 m². La opción 20 resulta de sumar 12 + 8; 40 m corresponde al perímetro (2 × (12 + 8)) y 192 m² es el doble del área."
    },
    {
      tema: "datos",
      habilidad: "Mediana",
      dificultad: "Medio",
      pregunta: "As notas de cinco alunos foram: 4, 6, 7, 9, 10. Qual é a mediana dessas notas?",
      opciones: ["6", "7", "7,2", "8"],
      correcta: 1,
      explicacion: "La mediana es el valor que queda en el centro cuando los datos están ordenados. Como 4, 6, 7, 9, 10 ya están en orden y son cinco valores, el del centro es 7. El 7,2 es el promedio (suma 36 ÷ 5 = 7,2), no la mediana."
    }
  ],

  // ================= ESPAÑA · PAU =================

  "espana/pau/lengua-castellana": [
    {
      tema: "comprension",
      habilidad: "Comprensión lectora",
      dificultad: "Fácil",
      texto: "La expresión «aldea global» se popularizó en los años sesenta para describir un mundo en el que las distancias parecían acortarse gracias a los medios de comunicación. Hoy, con internet, esa idea resulta casi evidente: una noticia ocurrida en cualquier lugar del planeta llega a nuestros móviles en cuestión de segundos. Sin embargo, la misma velocidad que acerca la información también facilita que los rumores se difundan sin comprobación.",
      pregunta: "Según el texto, ¿qué doble efecto tiene la velocidad de las comunicaciones?",
      opciones: [
        "Acerca la información, pero también favorece la difusión de rumores sin comprobar.",
        "Solo facilita el acceso a información veraz.",
        "Hace más lentos los medios tradicionales.",
        "Impide conocer noticias internacionales."
      ],
      correcta: 0,
      explicacion: "El texto reconoce las dos caras: internet acerca la información (una noticia llega en segundos), pero «la misma velocidad [...] también facilita que los rumores se difundan sin comprobación». Las demás opciones ignoran una de las dos partes o contradicen el texto."
    },
    {
      tema: "comprension",
      habilidad: "Significado en contexto",
      dificultad: "Medio",
      texto: "La expresión «aldea global» se popularizó en los años sesenta para describir un mundo en el que las distancias parecían acortarse gracias a los medios de comunicación. Hoy, con internet, esa idea resulta casi evidente: una noticia ocurrida en cualquier lugar del planeta llega a nuestros móviles en cuestión de segundos. Sin embargo, la misma velocidad que acerca la información también facilita que los rumores se difundan sin comprobación.",
      pregunta: "¿Qué significa «aldea global» en el texto?",
      opciones: [
        "Una localidad rural muy pequeña.",
        "Una red social para pueblos pequeños.",
        "Un conjunto de medios de comunicación estatales.",
        "La idea de un mundo interconectado en el que las distancias parecen acortarse."
      ],
      correcta: 3,
      explicacion: "El propio texto define la expresión: describe «un mundo en el que las distancias parecían acortarse gracias a los medios de comunicación». La palabra «aldea» se usa como metáfora de un mundo interconectado, no en su sentido literal de pueblo pequeño."
    },
    {
      tema: "gramatica",
      habilidad: "Sintaxis",
      dificultad: "Medio",
      pregunta: "En la oración «Los estudiantes entregaron los trabajos al profesor», ¿cuál es la función sintáctica de «al profesor»?",
      opciones: [
        "Complemento directo.",
        "Complemento indirecto.",
        "Atributo.",
        "Complemento circunstancial de lugar."
      ],
      correcta: 1,
      explicacion: "«Al profesor» indica quién recibe la acción de entregar los trabajos: es el complemento indirecto (se puede sustituir por «le»: «le entregaron los trabajos»). El complemento directo es «los trabajos». Aunque empieza por «a», la preposición no indica aquí lugar, sino destinatario."
    },
    {
      tema: "gramatica",
      habilidad: "Sintaxis",
      dificultad: "Medio",
      pregunta: "En «No fui a la fiesta porque no me sentía bien», la proposición «porque no me sentía bien» es...",
      opciones: [
        "subordinada adjetiva.",
        "subordinada sustantiva.",
        "subordinada adverbial causal.",
        "coordinada adversativa."
      ],
      correcta: 2,
      explicacion: "La proposición encabezada por «porque» expresa la causa de lo que dice la oración principal (no fui a la fiesta) y cumple la función de un complemento circunstancial de causa. Por eso es una subordinada adverbial causal. No puede ser adjetiva (no acompaña a un sustantivo), ni sustantiva, ni coordinada."
    },
    {
      tema: "literatura",
      habilidad: "Literatura española",
      dificultad: "Fácil",
      pregunta: "¿A qué generación literaria perteneció Federico García Lorca?",
      opciones: ["Generación del 98.", "Generación del 27.", "Generación del 50.", "Modernismo."],
      correcta: 1,
      explicacion: "Federico García Lorca pertenece a la Generación del 27, junto a poetas como Alberti, Salinas, Guillén, Aleixandre y Cernuda. Su nombre proviene del homenaje a Góngora celebrado en Sevilla en 1927. La Generación del 98 incluye a Unamuno, Azorín, Baroja y Machado; el Modernismo tiene su gran referente en Rubén Darío."
    }
  ],

  "espana/pau/historia": [
    {
      tema: "siglo-xix",
      habilidad: "Guerra de la Independencia",
      dificultad: "Fácil",
      pregunta: "¿Qué acontecimiento de 1808 marcó el inicio de la Guerra de la Independencia española contra la invasión napoleónica?",
      opciones: [
        "La Revolución Francesa.",
        "La independencia de las colonias americanas.",
        "La invasión de las tropas de Napoleón y el levantamiento del 2 de mayo en Madrid.",
        "La firma del Tratado de Versalles."
      ],
      correcta: 2,
      explicacion: "En 1808 las tropas de Napoleón ocuparon España y forzaron las abdicaciones de Bayona. El 2 de mayo de 1808 el pueblo de Madrid se levantó contra la ocupación francesa, y la revuelta se extendió por el país. La Revolución Francesa había comenzado en 1789; la independencia de las colonias americanas fue posterior y el Tratado de Versalles es de 1919."
    },
    {
      tema: "siglo-xix",
      habilidad: "Revolución liberal",
      dificultad: "Medio",
      pregunta: "¿Qué fue la desamortización de Mendizábal (1836)?",
      opciones: [
        "La venta de tierras de la Iglesia para obtener ingresos y crear propietarios afines al liberalismo.",
        "La devolución de tierras a los campesinos sin recursos.",
        "La prohibición de vender bienes raíces.",
        "La expropiación de las tierras de la nobleza para repartirlas entre los municipios."
      ],
      correcta: 0,
      explicacion: "La desamortización de Mendizábal consistió en poner en venta, principalmente, tierras de la Iglesia. Con ello el Estado buscaba ingresos para la guerra carlista y, al mismo tiempo, crear un grupo de propietarios partidarios del liberalismo. No fue una entrega de tierras a campesinos pobres, sino una venta pública."
    },
    {
      tema: "siglo-xx",
      habilidad: "Segunda República",
      dificultad: "Medio",
      pregunta: "¿Qué estableció la Constitución española de 1931?",
      opciones: [
        "La monarquía parlamentaria.",
        "La dictadura franquista.",
        "La restauración borbónica.",
        "La Segunda República, con sufragio universal (incluido el voto femenino) y una amplia declaración de derechos."
      ],
      correcta: 3,
      explicacion: "La Constitución de 1931, aprobada durante la Segunda República, definió a España como una república democrática de trabajadores. Reconoció el sufragio universal, incluido el voto de las mujeres, una amplia declaración de derechos y la separación entre Iglesia y Estado. La monarquía parlamentaria se estableció con la Constitución de 1978."
    },
    {
      tema: "siglo-xx",
      habilidad: "Transición democrática",
      dificultad: "Medio",
      pregunta: "¿Cuál fue una característica central de la Transición española tras la muerte de Franco en 1975?",
      opciones: [
        "La ruptura revolucionaria con el régimen anterior.",
        "La victoria militar de la oposición en 1977.",
        "La independencia de Cataluña.",
        "La negociación entre reformistas del régimen y la oposición democrática, que condujo a la Constitución de 1978."
      ],
      correcta: 3,
      explicacion: "La Transición se hizo mediante reformas negociadas entre los sectores reformistas del régimen y la oposición democrática, no mediante una ruptura revolucionaria ni una guerra. Fruto de esos acuerdos y del consenso fueron la amnistía, los Pactos de la Moncloa y la Constitución de 1978."
    },
    {
      tema: "actualidad",
      habilidad: "España y la Unión Europea",
      dificultad: "Fácil",
      pregunta: "¿Desde qué año forma parte España de la Unión Europea (entonces Comunidad Económica Europea)?",
      opciones: ["1957", "1986", "1992", "2002"],
      correcta: 1,
      explicacion: "España firmó el Tratado de Adhesión en 1985 y entró a formar parte de la Comunidad Económica Europea el 1 de enero de 1986, junto con Portugal. 1957 es el año del Tratado de Roma, 1992 el del Tratado de Maastricht y 2002 el de la puesta en circulación de las monedas y billetes de euro."
    }
  ],

  "espana/pau/lengua-extranjera": [
    {
      tema: "gramatica",
      habilidad: "Present perfect",
      dificultad: "Fácil",
      pregunta: "Choose the correct option: «I ______ in Granada since 2019.»",
      opciones: ["live", "am living", "lived", "have lived"],
      correcta: 3,
      explicacion: "Con «since» se indica el momento en que empezó una acción que continúa hasta el presente. Para eso se usa el present perfect: have lived. El present simple «live» no se combina con since; el past simple «lived» indicaría una acción terminada y «am living» no expresa duración desde un punto del pasado."
    },
    {
      tema: "gramatica",
      habilidad: "Conditionals",
      dificultad: "Medio",
      pregunta: "Choose the correct option: «If I ______ more time, I would learn another language.»",
      opciones: ["have", "had", "would have", "will have"],
      correcta: 1,
      explicacion: "Es un condicional de segundo tipo (hipotético en el presente o futuro): If + past simple, would + verbo en infinitivo. Por eso se usa «had»: If I had more time, I would learn... «Would have» no puede ir en la parte con if, y «have» y «will have» no corresponden a este condicional."
    },
    {
      tema: "vocabulario",
      habilidad: "Vocabulary in context",
      dificultad: "Fácil",
      pregunta: "Choose the word that best completes the sentence: «The hotel had excellent ______: a swimming pool, a gym and a sauna.»",
      opciones: ["facilities", "instructions", "souvenirs", "neighbours"],
      correcta: 0,
      explicacion: "La oración enumera servicios e instalaciones del hotel: piscina, gimnasio y sauna. La palabra que los engloba es facilities (instalaciones). Instructions significa instrucciones, souvenirs recuerdos y neighbours vecinos; ninguna describe esos servicios."
    },
    {
      tema: "vocabulario",
      habilidad: "Vocabulary in context",
      dificultad: "Medio",
      pregunta: "Choose the word closest in meaning to «reluctant»: «She was reluctant to lend her notes to her classmates.»",
      opciones: ["eager", "proud", "unwilling", "grateful"],
      correcta: 2,
      explicacion: "Reluctant significa reticente, poco dispuesta a hacer algo. En la oración, ella era reluctant a prestar sus apuntes, es decir, unwilling (poco dispuesta). Eager significa entusiasmada (lo contrario), proud significa orgullosa y grateful, agradecida."
    },
    {
      tema: "lectura",
      habilidad: "Reading comprehension",
      dificultad: "Medio",
      texto: "Many people believe that learning a language requires memorising long lists of words. While vocabulary is important, experts agree that reading for pleasure and listening to real conversations help just as much. The reason is simple: the brain remembers words better when it meets them in meaningful contexts rather than in isolation.",
      pregunta: "According to the text, why do reading and listening help language learners?",
      opciones: [
        "Because they replace the need to learn any vocabulary.",
        "Because real conversations are easier than written texts.",
        "Because memorising lists is impossible.",
        "Because the brain remembers words better in meaningful contexts."
      ],
      correcta: 3,
      explicacion: "El texto da la razón de forma explícita: «the brain remembers words better when it meets them in meaningful contexts rather than in isolation». No dice que leer y escuchar sustituyan el vocabulario, ni que las listas sean imposibles de memorizar, ni compara la dificultad de conversaciones y textos."
    }
  ],

  "espana/pau/materias-modalidad": [
    {
      tema: "matematicas",
      habilidad: "Funciones",
      dificultad: "Fácil",
      pregunta: "Si f(x) = x² − 3x, ¿cuál es el valor de f(4)?",
      opciones: ["1", "4", "12", "28"],
      correcta: 1,
      explicacion: "Se sustituye x por 4: f(4) = 4² − 3×4 = 16 − 12 = 4. Cuidado con el orden de las operaciones: primero se calculan las potencias y los productos, y después la resta."
    },
    {
      tema: "matematicas",
      habilidad: "Derivadas",
      dificultad: "Medio",
      pregunta: "¿Cuál es la derivada de f(x) = 3x² + 2x?",
      opciones: ["3x + 2", "6x² + 2", "6x", "6x + 2"],
      correcta: 3,
      explicacion: "Se aplica la regla de la potencia: la derivada de 3x² es 3 × 2x = 6x, y la derivada de 2x es 2. La derivada de la suma es la suma de las derivadas: f'(x) = 6x + 2. «6x² + 2» olvida restar 1 al exponente y «6x» olvida la derivada de 2x."
    },
    {
      tema: "filosofia",
      habilidad: "Platón",
      dificultad: "Medio",
      pregunta: "Según Platón, ¿qué son las Ideas?",
      opciones: [
        "Las imágenes que percibimos por los sentidos.",
        "Normas políticas escritas por los gobernantes.",
        "Impresiones pasajeras que el alma recibe del cuerpo.",
        "Realidades eternas e inmutables, conocidas por la razón, que son el modelo de las cosas sensibles."
      ],
      correcta: 3,
      explicacion: "En la teoría de las Ideas de Platón, las Ideas son realidades eternas, inmutables y universales que existen en el mundo inteligible y son el modelo de las cosas del mundo sensible. Se conocen por la razón, no por los sentidos, que solo captan copias imperfectas."
    },
    {
      tema: "filosofia",
      habilidad: "Kant",
      dificultad: "Medio",
      pregunta: "Para Kant, el conocimiento se origina en...",
      opciones: [
        "la voluntad divina que ilumina la mente.",
        "las ideas innatas que el alma posee desde el nacimiento, sin necesidad de experiencia.",
        "la experiencia sensible, que aporta el contenido, y las estructuras a priori del sujeto, que ordenan ese contenido.",
        "la costumbre y la asociación de impresiones, sin participación del sujeto."
      ],
      correcta: 2,
      explicacion: "Kant sintetiza racionalismo y empirismo: todo conocimiento comienza con la experiencia, que aporta el contenido (las intuiciones sensibles), pero las formas a priori del sujeto (espacio, tiempo y categorías) organizan ese contenido. Su idea de que el sujeto es activo en el conocimiento se resume en que «los conceptos sin intuiciones están vacíos y las intuiciones sin conceptos son ciegas»."
    },
    {
      tema: "biologia",
      habilidad: "División celular",
      dificultad: "Fácil",
      pregunta: "En la mitosis, una célula madre diploide origina...",
      opciones: [
        "dos células hijas genéticamente idénticas a la madre.",
        "cuatro células hijas con la mitad de cromosomas.",
        "dos células hijas con la mitad de cromosomas.",
        "una sola célula con el doble de cromosomas."
      ],
      correcta: 0,
      explicacion: "La mitosis es el proceso de división celular que da lugar a dos células hijas con el mismo número de cromosomas y la misma información genética que la célula madre. Es propia del crecimiento y la reparación de tejidos. La meiosis, en cambio, produce cuatro células hijas con la mitad de cromosomas."
    }
  ],

  // ================= ESTADOS UNIDOS · SAT =================
  // Las preguntas van en inglés, como en el SAT; la explicación va en español.

  "estados-unidos/sat/reading-writing": [
    {
      tema: "information",
      habilidad: "Information and Ideas",
      dificultad: "Fácil",
      texto: "When the city library announced it would close on Sundays, many residents protested. In response, the library director proposed a compromise: the building would remain open on Sunday afternoons, staffed entirely by volunteers. The proposal passed, but the director warned that the schedule could not be sustained without more funding.",
      pregunta: "According to the text, what condition could prevent the Sunday schedule from continuing?",
      opciones: [
        "The protest of residents.",
        "A lack of additional funding.",
        "Too many volunteers.",
        "The closure of the building on Sundays."
      ],
      correcta: 1,
      explicacion: "El texto dice que el director advirtió que el horario «could not be sustained without more funding»: no se podría mantener sin más financiación. La protesta fue lo que motivó la propuesta, no lo que la impediría, y los voluntarios son parte de la solución, no un problema."
    },
    {
      tema: "information",
      habilidad: "Command of Evidence",
      dificultad: "Medio",
      texto: "A student hypothesized that plants watered with diluted coffee grounds would grow taller than plants watered with plain water. She grew 20 identical seedlings, gave 10 of them coffee solution and 10 plain water, and measured their heights after four weeks.",
      pregunta: "Which result would best support the student's hypothesis?",
      opciones: [
        "The plants given coffee solution were, on average, taller than those given plain water.",
        "All the seedlings grew to the same height.",
        "The plants given plain water were, on average, taller.",
        "The coffee solution killed all the seedlings."
      ],
      correcta: 0,
      explicacion: "La hipótesis afirma que las plantas con café diluido crecerían más altas que las de agua simple. El resultado que la apoya es justamente que, en promedio, las plantas con café crecieron más. Si todas crecieran igual o las de agua fueran más altas, la hipótesis no se apoyaría; si el café matara las plantas, la contradiría."
    },
    {
      tema: "craft",
      habilidad: "Words in Context",
      dificultad: "Medio",
      texto: "The proposal seemed modest at first: a single bike lane along Main Street. Yet within two years, it had transformed the downtown, drawing shoppers who had previously avoided the crowded area.",
      pregunta: "As used in the text, «modest» most nearly means...",
      opciones: ["inexpensive", "limited in size or ambition", "morally proper", "poorly designed"],
      correcta: 1,
      explicacion: "El autor contrasta «modest at first» con «yet... it had transformed the downtown»: la propuesta parecía pequeña o poco ambiciosa (un solo carril), pero tuvo un gran efecto. «Modest» aquí significa limitada en tamaño o ambición, no barata, moralmente correcta ni mal diseñada; del costo y la calidad no se habla."
    },
    {
      tema: "expression",
      habilidad: "Transitions",
      dificultad: "Medio",
      pregunta: "Choose the best transition: «A researcher found that students who took handwritten notes recalled more information than students who typed. ______, she recommends that teachers encourage handwriting for certain kinds of assignments.»",
      opciones: ["For example", "Nevertheless", "Therefore", "In contrast"],
      correcta: 2,
      explicacion: "La segunda oración es una consecuencia de la primera: como el hallazgo muestra que escribir a mano ayuda a recordar más, la investigadora recomienda fomentarlo. La transición que expresa consecuencia es Therefore. Nevertheless e In contrast expresan contraste, y For example introduciría un ejemplo."
    },
    {
      tema: "conventions",
      habilidad: "Standard English Conventions",
      dificultad: "Medio",
      pregunta: "Which choice completes the sentence so that it conforms to Standard English? «The documentary, ______ was filmed over three years, won several awards.»",
      opciones: ["that", "it", "whose", "which"],
      correcta: 3,
      explicacion: "La cláusula entre comas es explicativa (no restrictiva) y se refiere a una cosa, «the documentary». En inglés estándar se usa which para ese tipo de cláusula; that no se usa en cláusulas explicativas entre comas. «It» duplicaría el sujeto y «whose» indica posesión, que no corresponde."
    }
  ],

  "estados-unidos/sat/math": [
    {
      tema: "algebra",
      habilidad: "Linear equations",
      dificultad: "Fácil",
      pregunta: "If 3x + 7 = 22, what is the value of x?",
      opciones: ["3", "5", "7", "15"],
      correcta: 1,
      explicacion: "Se resta 7 a ambos lados: 3x = 15. Después se divide entre 3: x = 5. Se comprueba: 3×5 + 7 = 15 + 7 = 22. La opción 15 es el valor de 3x, no el de x."
    },
    {
      tema: "algebra",
      habilidad: "Slope",
      dificultad: "Fácil",
      pregunta: "A line passes through the points (2, 5) and (6, 13). What is the slope of the line?",
      opciones: ["1/2", "4", "8", "2"],
      correcta: 3,
      explicacion: "La pendiente es el cambio en y dividido entre el cambio en x: (13 − 5) ÷ (6 − 2) = 8 ÷ 4 = 2. Las opciones 8 y 4 son solo el cambio en y o en x por separado, no el cociente; 1/2 invertiría la fracción."
    },
    {
      tema: "advanced",
      habilidad: "Quadratic functions",
      dificultad: "Medio",
      pregunta: "The function f is defined by f(x) = x² − 4x + 7. What is the minimum value of f?",
      opciones: ["3", "2", "4", "7"],
      correcta: 0,
      explicacion: "Completando el cuadrado: x² − 4x + 7 = (x − 2)² + 3. Como (x − 2)² nunca es negativo, el valor mínimo se alcanza cuando x = 2 y es 3. También se obtiene con el vértice: x = −b/(2a) = 4/2 = 2 y f(2) = 4 − 8 + 7 = 3. La opción 2 es la x del vértice, no el valor mínimo."
    },
    {
      tema: "data",
      habilidad: "Problem-Solving and Data Analysis",
      dificultad: "Medio",
      pregunta: "A survey of 200 students found that 45 % play a sport and 30 % play a musical instrument. If 20 students do both, how many students play a sport but not a musical instrument?",
      opciones: ["40", "60", "70", "90"],
      correcta: 2,
      explicacion: "El 45 % de 200 es 0,45 × 200 = 90 estudiantes que practican un deporte. De ellos, 20 también tocan un instrumento, así que los que practican solo un deporte son 90 − 20 = 70. La opción 90 es el total de deportistas sin descontar a quienes hacen ambas cosas, y 40 son los que tocan un instrumento pero no practican deporte."
    },
    {
      tema: "geometry",
      habilidad: "Geometry and Trigonometry",
      dificultad: "Medio",
      pregunta: "A right circular cylinder has a radius of 3 inches and a height of 5 inches. What is its volume, in cubic inches? (Use V = πr²h).",
      opciones: ["15π", "30π", "45π", "75π"],
      correcta: 2,
      explicacion: "Se sustituyen los valores en la fórmula: V = π × 3² × 5 = π × 9 × 5 = 45π pulgadas cúbicas. La opción 15π resultaría de multiplicar π × 3 × 5 (olvidando elevar el radio al cuadrado), y 30π corresponde a 2πrh, que es parte del área lateral."
    }
  ]
};
