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

   CONTENIDO ACTUAL (edición preparat-v12)
   --------------------------------------
   - Colombia: Saber 3°, Saber 5°, Saber 9°, Saber 11, Saber TyT
     y Saber Pro.
   - Chile: PAES. México: EXANI-II. Brasil: ENEM.
   - España: PAU. Estados Unidos: SAT.

   Todas las preguntas son de selección múltiple con única
   respuesta y tienen 4 opciones (A, B, C y D). Cada área tiene
   5 preguntas, salvo las áreas de Saber 11 que tienen más
   preguntas según su temario (Matemáticas tiene 31; Lectura
   Crítica, Sociales y Ciudadanas, Ciencia, Tecnología y Sociedad
   e Inglés tienen 10 cada una; Biología, Física y Química tienen
   20 cada una). No hay ejercicios de escritura.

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
     en sw.js (por ejemplo, de preparat-v10 a preparat-v11) para que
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
