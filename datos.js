/* ============================================================
   CATÁLOGO — Países, pruebas, áreas y temas
   ============================================================

   (Para la app "PreparaT")

   Este archivo dice QUÉ se puede elegir en la app:

     1. Áreas o materias (AREAS): nombre y sigla de cada una.
     2. Países y sus pruebas (CATALOGO). Dentro de cada prueba
        está la lista "areas", y dentro de cada área está la lista
        "temas" (los subtemas que se pueden practicar).

   Las preguntas van aparte, en el archivo preguntas.js
   (BANCO_PREGUNTAS). Los ejercicios de escritura también van en
   preguntas.js (EJERCICIOS_ESCRITURA).

   ¿CÓMO SE DESBLOQUEA UNA OPCIÓN?
   --------------------------------
   La app revisa sola cuántas preguntas hay para cada opción:

     - Un TEMA se desbloquea si al menos 1 pregunta de esa área
       tiene ese tema (campo "tema" en preguntas.js) o si el tema
       tiene un ejercicio de escritura en EJERCICIOS_ESCRITURA.
     - Un ÁREA se desbloquea si al menos uno de sus temas tiene
       preguntas o un ejercicio de escritura.
     - Una PRUEBA se desbloquea si al menos un área tiene contenido.
     - Un PAÍS se desbloquea si al menos una prueba tiene contenido.

   Lo que no tenga contenido aparece con el aviso "Próximamente"
   y no se puede abrir.

   AHORA MISMO (edición preparat-v2):
   ---------------------------------
   - Colombia: Saber 3°, Saber 5°, Saber 9°, Saber 11, Saber TyT
     y Saber Pro.
   - Chile: PAES.
   - México: EXANI-II.
   - Brasil: ENEM.
   - España: PAU.
   - Estados Unidos: SAT.

   Las áreas de escritura (Comunicación Escrita y Redacción) se
   marcan con "tipo: \"escritura\"" y no llevan preguntas de
   selección múltiple: llevan un ejercicio de escritura con su
   lista de autoevaluación (ver EJERCICIOS_ESCRITURA en
   preguntas.js).

   CÓMO AGREGAR UN TEMA NUEVO
   --------------------------
   Dentro del área correspondiente, agrega un objeto a "temas":

        { id: "geometria", nombre: "Geometría" },

   El "id" no debe tener espacios ni tildes, y debe escribirse
   igual en el campo "tema" de cada pregunta (preguntas.js).

   CÓMO AGREGAR UN ÁREA A UNA PRUEBA
   ---------------------------------
   1. Si el área todavía no existe, agrégala en AREAS con su
      nombre y su sigla.
   2. En la prueba que corresponda, agrega dentro de "areas":

        {
          id: "matematicas",
          temas: [
            { id: "algebra", nombre: "Álgebra y cálculo" },
            { id: "geometria", nombre: "Geometría" }
          ]
        },

      Si es un área de escritura, agrega "tipo: \"escritura\"":

        {
          id: "comunicacion-escrita",
          tipo: "escritura",
          temas: [ { id: "ejercicio", nombre: "Ejercicio de escritura" } ]
        }

   3. Crea las preguntas en preguntas.js con la clave
      "paisId/pruebaId/areaId" y el "tema" de cada pregunta.
      Si es un área de escritura, crea el ejercicio en
      EJERCICIOS_ESCRITURA con la clave
      "paisId/pruebaId/areaId/temaId".

   CÓMO AGREGAR UNA PRUEBA O UN PAÍS NUEVO
   ---------------------------------------
   - Prueba: copia un bloque de prueba dentro de "pruebas" y
     cámbiale id, nombre, sigla y áreas.
   - País: copia un bloque de país (desde { hasta },) y pégalo
     antes del último corchete "];". Cámbiale id, nombre, sigla,
     institución (opcional) y pruebas.

   Los ids deben escribirse igual en datos.js y en preguntas.js.
   ============================================================ */

// ---------- 1) ÁREAS O MATERIAS ----------
// La "sigla" es el texto corto que se muestra en el cuadrito.
// Los temas de cada área se definen dentro de cada prueba,
// porque una misma área puede tener temas distintos según la prueba.
const AREAS = {
  lenguaje: { nombre: "Lenguaje", sigla: "L" },
  matematicas: { nombre: "Matemáticas", sigla: "M" },
  "ciencias-naturales": { nombre: "Ciencias Naturales", sigla: "CN" },
  "competencias-ciudadanas": { nombre: "Competencias Ciudadanas", sigla: "CC" },
  "lectura-critica": { nombre: "Lectura Crítica", sigla: "LC" },
  "sociales-ciudadanas": { nombre: "Sociales y Ciudadanas", sigla: "SC" },
  ingles: { nombre: "Inglés", sigla: "ING" },
  "razonamiento-cuantitativo": { nombre: "Razonamiento Cuantitativo", sigla: "RC" },
  "comunicacion-escrita": { nombre: "Comunicación Escrita", sigla: "CE" },

  "competencia-lectora": { nombre: "Competencia Lectora", sigla: "CL" },
  matematica1: { nombre: "Matemática 1", sigla: "M1" },
  matematica2: { nombre: "Matemática 2", sigla: "M2" },
  ciencias: { nombre: "Ciencias", sigla: "CI" },
  "historia-ciencias-sociales": { nombre: "Historia y Ciencias Sociales", sigla: "HCS" },

  "comprension-lectora": { nombre: "Comprensión Lectora", sigla: "CL" },
  "redaccion-indirecta": { nombre: "Redacción Indirecta", sigla: "RI" },
  "pensamiento-matematico": { nombre: "Pensamiento Matemático", sigla: "PM" },

  lenguajes: { nombre: "Lenguajes", sigla: "LEN" },
  "ciencias-humanas": { nombre: "Ciencias Humanas", sigla: "CH" },
  "ciencias-naturaleza": { nombre: "Ciencias de la Naturaleza", sigla: "CN" },
  redaccion: { nombre: "Redacción", sigla: "RED" },

  "lengua-castellana": { nombre: "Lengua Castellana", sigla: "LC" },
  historia: { nombre: "Historia", sigla: "H" },
  "lengua-extranjera": { nombre: "Lengua Extranjera", sigla: "LE" },
  "materias-modalidad": { nombre: "Materias de Modalidad", sigla: "MM" },

  "reading-writing": { nombre: "Reading and Writing", sigla: "RW" },
  math: { nombre: "Math", sigla: "M" }
};

// ---------- 2) PAÍSES Y SUS PRUEBAS ----------
// El orden de esta lista es el orden en que se ven en la app.
const CATALOGO = [
  {
    id: "colombia",
    nombre: "Colombia",
    sigla: "CO",
    institucion: "ICFES",
    pruebas: [
      {
        id: "saber3",
        nombre: "Saber 3°",
        sigla: "3°",
        areas: [
          {
            id: "lenguaje",
            temas: [
              { id: "semantico", nombre: "Semántico (significado)" },
              { id: "sintactico", nombre: "Sintáctico (estructura)" },
              { id: "pragmatico", nombre: "Pragmático (uso)" }
            ]
          },
          {
            id: "matematicas",
            temas: [
              { id: "numerico", nombre: "Pensamiento numérico" },
              { id: "geometrico", nombre: "Geometría y medición" },
              { id: "aleatorio", nombre: "Datos y probabilidad" }
            ]
          }
        ]
      },
      {
        id: "saber5",
        nombre: "Saber 5°",
        sigla: "5°",
        areas: [
          {
            id: "lenguaje",
            temas: [
              { id: "semantico", nombre: "Semántico (significado)" },
              { id: "sintactico", nombre: "Sintáctico (estructura)" },
              { id: "pragmatico", nombre: "Pragmático (uso)" }
            ]
          },
          {
            id: "matematicas",
            temas: [
              { id: "numerico", nombre: "Pensamiento numérico" },
              { id: "geometrico", nombre: "Geometría y medición" },
              { id: "aleatorio", nombre: "Datos y probabilidad" }
            ]
          },
          {
            id: "ciencias-naturales",
            temas: [
              { id: "uso", nombre: "Uso del conocimiento" },
              { id: "explicacion", nombre: "Explicación de fenómenos" },
              { id: "indagacion", nombre: "Indagación" }
            ]
          },
          {
            id: "competencias-ciudadanas",
            temas: [
              { id: "convivencia", nombre: "Convivencia y paz" },
              { id: "participacion", nombre: "Participación democrática" },
              { id: "pluralidad", nombre: "Pluralidad y diferencias" }
            ]
          }
        ]
      },
      {
        id: "saber9",
        nombre: "Saber 9°",
        sigla: "9°",
        areas: [
          {
            id: "lenguaje",
            temas: [
              { id: "semantico", nombre: "Semántico (significado)" },
              { id: "sintactico", nombre: "Sintáctico (estructura)" },
              { id: "pragmatico", nombre: "Pragmático (uso)" }
            ]
          },
          {
            id: "matematicas",
            temas: [
              { id: "numerico", nombre: "Pensamiento numérico" },
              { id: "geometrico", nombre: "Geometría y medición" },
              { id: "aleatorio", nombre: "Datos y probabilidad" }
            ]
          },
          {
            id: "ciencias-naturales",
            temas: [
              { id: "uso", nombre: "Uso del conocimiento" },
              { id: "explicacion", nombre: "Explicación de fenómenos" },
              { id: "indagacion", nombre: "Indagación" }
            ]
          },
          {
            id: "competencias-ciudadanas",
            temas: [
              { id: "convivencia", nombre: "Convivencia y paz" },
              { id: "participacion", nombre: "Participación democrática" },
              { id: "pluralidad", nombre: "Pluralidad y diferencias" }
            ]
          }
        ]
      },
      {
        id: "saber11",
        nombre: "Saber 11",
        sigla: "11",
        areas: [
          {
            id: "matematicas",
            temas: [
              { id: "algebra", nombre: "Álgebra y cálculo" },
              { id: "geometria", nombre: "Geometría" },
              { id: "estadistica", nombre: "Estadística" }
            ]
          },
          {
            id: "lectura-critica",
            temas: [
              { id: "comprension", nombre: "Comprensión" },
              { id: "inferencia", nombre: "Inferencia" },
              { id: "argumentos", nombre: "Argumentos" }
            ]
          },
          {
            id: "sociales-ciudadanas",
            temas: [
              { id: "historia", nombre: "Historia" },
              { id: "geografia", nombre: "Geografía" },
              { id: "constitucion", nombre: "Constitución" }
            ]
          },
          {
            id: "ciencias-naturales",
            temas: [
              { id: "biologia", nombre: "Biología" },
              { id: "fisica", nombre: "Física" },
              { id: "quimica", nombre: "Química" }
            ]
          },
          {
            id: "ingles",
            temas: [
              { id: "vocabulario", nombre: "Vocabulario" },
              { id: "gramatica", nombre: "Gramática" },
              { id: "lectura", nombre: "Lectura" }
            ]
          }
        ]
      },
      {
        id: "sabertyt",
        nombre: "Saber TyT",
        sigla: "TyT",
        areas: [
          {
            id: "razonamiento-cuantitativo",
            temas: [
              { id: "interpretacion", nombre: "Interpretación y representación" },
              { id: "formulacion", nombre: "Formulación y ejecución" },
              { id: "argumentacion", nombre: "Argumentación" }
            ]
          },
          {
            id: "lectura-critica",
            temas: [
              { id: "comprension", nombre: "Comprensión" },
              { id: "inferencia", nombre: "Inferencia" },
              { id: "argumentos", nombre: "Argumentos" }
            ]
          },
          {
            id: "competencias-ciudadanas",
            temas: [
              { id: "convivencia", nombre: "Convivencia y paz" },
              { id: "participacion", nombre: "Participación democrática" },
              { id: "pluralidad", nombre: "Pluralidad y diferencias" }
            ]
          },
          {
            id: "comunicacion-escrita",
            tipo: "escritura",
            temas: [
              { id: "ejercicio", nombre: "Ejercicio de escritura" }
            ]
          },
          {
            id: "ingles",
            temas: [
              { id: "vocabulario", nombre: "Vocabulario" },
              { id: "gramatica", nombre: "Gramática" },
              { id: "lectura", nombre: "Lectura" }
            ]
          }
        ]
      },
      {
        id: "saberpro",
        nombre: "Saber Pro",
        sigla: "Pro",
        areas: [
          {
            id: "razonamiento-cuantitativo",
            temas: [
              { id: "interpretacion", nombre: "Interpretación y representación" },
              { id: "formulacion", nombre: "Formulación y ejecución" },
              { id: "argumentacion", nombre: "Argumentación" }
            ]
          },
          {
            id: "lectura-critica",
            temas: [
              { id: "comprension", nombre: "Comprensión" },
              { id: "inferencia", nombre: "Inferencia" },
              { id: "argumentos", nombre: "Argumentos" }
            ]
          },
          {
            id: "competencias-ciudadanas",
            temas: [
              { id: "convivencia", nombre: "Convivencia y paz" },
              { id: "participacion", nombre: "Participación democrática" },
              { id: "pluralidad", nombre: "Pluralidad y diversidad" }
            ]
          },
          {
            id: "comunicacion-escrita",
            tipo: "escritura",
            temas: [
              { id: "ejercicio", nombre: "Ejercicio de escritura" }
            ]
          },
          {
            id: "ingles",
            temas: [
              { id: "vocabulario", nombre: "Vocabulario" },
              { id: "gramatica", nombre: "Gramática" },
              { id: "lectura", nombre: "Lectura" }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "chile",
    nombre: "Chile",
    sigla: "CL",
    institucion: "DEMRE",
    pruebas: [
      {
        id: "paes",
        nombre: "PAES",
        sigla: "PAES",
        areas: [
          {
            id: "competencia-lectora",
            temas: [
              { id: "localizar", nombre: "Localizar" },
              { id: "interpretar", nombre: "Interpretar y relacionar" },
              { id: "evaluar", nombre: "Reflexionar y evaluar" }
            ]
          },
          {
            id: "matematica1",
            temas: [
              { id: "numeros", nombre: "Números y proporcionalidad" },
              { id: "geometria", nombre: "Geometría y medición" },
              { id: "datos", nombre: "Datos y probabilidad" }
            ]
          },
          {
            id: "matematica2",
            temas: [
              { id: "algebra", nombre: "Álgebra y funciones" },
              { id: "geometria", nombre: "Geometría" },
              { id: "probabilidad", nombre: "Probabilidad y estadística" }
            ]
          },
          {
            id: "ciencias",
            temas: [
              { id: "biologia", nombre: "Biología" },
              { id: "fisica", nombre: "Física" },
              { id: "quimica", nombre: "Química" }
            ]
          },
          {
            id: "historia-ciencias-sociales",
            temas: [
              { id: "historia", nombre: "Historia" },
              { id: "formacion", nombre: "Formación ciudadana" },
              { id: "economia", nombre: "Economía y sociedad" }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "mexico",
    nombre: "México",
    sigla: "MX",
    institucion: "CENEVAL",
    pruebas: [
      {
        id: "exani2",
        nombre: "EXANI-II",
        sigla: "EXANI",
        areas: [
          {
            id: "comprension-lectora",
            temas: [
              { id: "literal", nombre: "Comprensión literal" },
              { id: "inferencial", nombre: "Comprensión inferencial" },
              { id: "critica", nombre: "Lectura crítica" }
            ]
          },
          {
            id: "redaccion-indirecta",
            temas: [
              { id: "coherencia", nombre: "Coherencia y estructura" },
              { id: "cohesion", nombre: "Cohesión y conectores" },
              { id: "normativa", nombre: "Corrección y normativa" }
            ]
          },
          {
            id: "pensamiento-matematico",
            temas: [
              { id: "aritmetica", nombre: "Aritmética y proporciones" },
              { id: "algebra", nombre: "Álgebra y funciones" },
              { id: "geometria", nombre: "Geometría y datos" }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "brasil",
    nombre: "Brasil",
    sigla: "BR",
    institucion: "INEP",
    pruebas: [
      {
        id: "enem",
        nombre: "ENEM",
        sigla: "ENEM",
        areas: [
          {
            id: "lenguajes",
            temas: [
              { id: "interpretacion", nombre: "Interpretación de textos" },
              { id: "lengua-literatura", nombre: "Lengua y literatura" },
              { id: "ingles", nombre: "Inglés" }
            ]
          },
          {
            id: "ciencias-humanas",
            temas: [
              { id: "historia", nombre: "Historia" },
              { id: "geografia", nombre: "Geografía" },
              { id: "filosofia", nombre: "Filosofía y sociología" }
            ]
          },
          {
            id: "ciencias-naturaleza",
            temas: [
              { id: "biologia", nombre: "Biología" },
              { id: "fisica", nombre: "Física" },
              { id: "quimica", nombre: "Química" }
            ]
          },
          {
            id: "matematicas",
            temas: [
              { id: "aritmetica", nombre: "Aritmética y proporcionalidad" },
              { id: "funciones", nombre: "Funciones y geometría" },
              { id: "datos", nombre: "Estadística y probabilidad" }
            ]
          },
          {
            id: "redaccion",
            tipo: "escritura",
            temas: [
              { id: "ejercicio", nombre: "Ejercicio de redacción" }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "espana",
    nombre: "España",
    sigla: "ES",
    pruebas: [
      {
        id: "pau",
        nombre: "PAU",
        sigla: "PAU",
        areas: [
          {
            id: "lengua-castellana",
            temas: [
              { id: "comprension", nombre: "Comprensión y análisis" },
              { id: "gramatica", nombre: "Gramática y sintaxis" },
              { id: "literatura", nombre: "Literatura" }
            ]
          },
          {
            id: "historia",
            temas: [
              { id: "siglo-xix", nombre: "Siglo XIX" },
              { id: "siglo-xx", nombre: "Siglo XX" },
              { id: "actualidad", nombre: "España actual" }
            ]
          },
          {
            id: "lengua-extranjera",
            temas: [
              { id: "gramatica", nombre: "Grammar" },
              { id: "vocabulario", nombre: "Vocabulary" },
              { id: "lectura", nombre: "Reading" }
            ]
          },
          {
            id: "materias-modalidad",
            temas: [
              { id: "matematicas", nombre: "Matemáticas II" },
              { id: "filosofia", nombre: "Historia de la Filosofía" },
              { id: "biologia", nombre: "Biología" }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "estados-unidos",
    nombre: "Estados Unidos",
    sigla: "US",
    institucion: "College Board",
    pruebas: [
      {
        id: "sat",
        nombre: "SAT",
        sigla: "SAT",
        areas: [
          {
            id: "reading-writing",
            temas: [
              { id: "information", nombre: "Information and Ideas" },
              { id: "craft", nombre: "Craft and Structure" },
              { id: "expression", nombre: "Expression of Ideas" },
              { id: "conventions", nombre: "Standard English Conventions" }
            ]
          },
          {
            id: "math",
            temas: [
              { id: "algebra", nombre: "Algebra" },
              { id: "advanced", nombre: "Advanced Math" },
              { id: "data", nombre: "Problem-Solving and Data Analysis" },
              { id: "geometry", nombre: "Geometry and Trigonometry" }
            ]
          }
        ]
      }
    ]
  }
];
