/* ============================================================
   PreparaT
   "Cerebro" de la app: elige país, prueba, área y tema; muestra
   las preguntas, revisa las respuestas, calcula el puntaje y
   arma el repaso de falladas.
   ============================================================ */

(function () {
  "use strict";

  const LETRAS = ["A", "B", "C", "D"];
  const PREFIJO_MEJOR = "practica-mejor:";
  const CLAVE_MEJOR_DEFECTO = PREFIJO_MEJOR + "colombia/saber11/matematicas";
  const CLAVE_MEJOR_ANTERIOR = "saber11-matematicas-mejor";
  const ID_PRACTICAR_TODO = "todos";
  const PREFIERE_MENOS_MOVIMIENTO = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Inicio de sesión de demostración (por ahora local, sin servidor)
  const CLAVE_SESION = "preparat-sesion";
  const CREDENCIALES = { correo: "ADMIN", clave: "juliogod" };

  // La ventana de carga se ve al abrir la app (y también sin internet)
  const DURACION_CARGA = 1200;
  const DURACION_SALIDA_CARGA = 280;

  // ---------- Ayudantes para escribir en la página ----------

  const $ = (id) => document.getElementById(id);

  function crear(etiqueta, clase, texto) {
    const nodo = document.createElement(etiqueta);
    if (clase) nodo.className = clase;
    if (texto !== undefined) nodo.textContent = texto;
    return nodo;
  }

  function normalizar(texto) {
    return String(texto || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  }

  function claseDificultad(dificultad) {
    const d = normalizar(dificultad);
    if (d.startsWith("facil")) return "chip-facil";
    if (d.startsWith("medio") || d.startsWith("media")) return "chip-medio";
    if (d.startsWith("dificil")) return "chip-dificil";
    return "";
  }

  // ---------- Acceso a los datos de datos.js y preguntas.js ----------
  // Se usan funciones porque los archivos podrían faltar o estar mal
  // escritos; así la app puede mostrar un aviso claro en vez de romperse.

  function catalogo() {
    return typeof CATALOGO !== "undefined" && Array.isArray(CATALOGO) ? CATALOGO : [];
  }

  function areasCatalogo() {
    const areas = typeof AREAS !== "undefined" ? AREAS : null;
    return areas && typeof areas === "object" && !Array.isArray(areas) ? areas : {};
  }

  function areasValidas() {
    const areas = typeof AREAS !== "undefined" ? AREAS : null;
    return Boolean(areas) && typeof areas === "object" && !Array.isArray(areas);
  }

  function bancoPreguntas() {
    const banco = typeof BANCO_PREGUNTAS !== "undefined" ? BANCO_PREGUNTAS : null;
    return banco && typeof banco === "object" && !Array.isArray(banco) ? banco : {};
  }

  function claveBanco(paisId, pruebaId, areaId) {
    return [paisId, pruebaId, areaId].join("/");
  }

  function buscarPais(paisId) {
    if (!paisId) return null;
    return catalogo().find(function (pais) { return pais && pais.id === paisId; }) || null;
  }

  function buscarPrueba(pais, pruebaId) {
    if (!pais || !pruebaId || !Array.isArray(pais.pruebas)) return null;
    return pais.pruebas.find(function (prueba) { return prueba && prueba.id === pruebaId; }) || null;
  }

  // Cada prueba tiene su lista de áreas, y cada área su lista de temas.
  function listaAreasPrueba(prueba) {
    if (!prueba || !Array.isArray(prueba.areas)) return [];
    return prueba.areas.filter(function (area) {
      return area && typeof area === "object" && typeof area.id === "string";
    });
  }

  function datosArea(pais, prueba, areaId) {
    if (!prueba || !areaId) return null;
    return listaAreasPrueba(prueba).find(function (area) { return area.id === areaId; }) || null;
  }

  function temasDeArea(pais, prueba, areaId) {
    const area = datosArea(pais, prueba, areaId);
    return area && Array.isArray(area.temas) ? area.temas : [];
  }

  function nombreTema(pais, prueba, areaId, temaId) {
    const tema = temasDeArea(pais, prueba, areaId).find(function (t) { return t && t.id === temaId; });
    return tema && typeof tema.nombre === "string" && tema.nombre.trim() !== "" ? tema.nombre : String(temaId || "");
  }

  function nombreArea(areaId) {
    const area = areasCatalogo()[areaId];
    return area && area.nombre ? area.nombre : String(areaId || "");
  }

  function preguntasDe(paisId, pruebaId, areaId) {
    if (!paisId || !pruebaId || !areaId) return [];
    const lista = bancoPreguntas()[claveBanco(paisId, pruebaId, areaId)];
    return Array.isArray(lista) ? lista : [];
  }

  function preguntasDeTema(paisId, pruebaId, areaId, temaId) {
    return preguntasDe(paisId, pruebaId, areaId).filter(function (p) {
      return p && String(p.tema || "") === String(temaId || "");
    });
  }

  function temaTieneContenido(paisId, pruebaId, areaId, temaId) {
    return preguntasDeTema(paisId, pruebaId, areaId, temaId).length > 0;
  }

  function areaTieneContenido(paisId, pruebaId, areaId) {
    return preguntasDe(paisId, pruebaId, areaId).length > 0;
  }

  function pruebaDisponible(pais, prueba) {
    if (!pais || !prueba) return false;
    return listaAreasPrueba(prueba).some(function (area) {
      return areaTieneContenido(pais.id, prueba.id, area.id);
    });
  }

  function paisDisponible(pais) {
    if (!pais || !Array.isArray(pais.pruebas)) return false;
    return pais.pruebas.some(function (prueba) {
      return pruebaDisponible(pais, prueba);
    });
  }

  function areasConContenido(pais, prueba) {
    if (!pais || !prueba) return [];
    return listaAreasPrueba(prueba).filter(function (area) {
      return areaTieneContenido(pais.id, prueba.id, area.id);
    });
  }

  function hayPreguntasDisponibles() {
    return catalogo().some(function (pais) { return paisDisponible(pais); });
  }

  // ---------- Videos recomendados por tema (videos.js) ----------
  // Cada tema puede tener un video de YouTube en VIDEOS_TEMA con la clave
  // "areaId/temaId". Si videos.js falta o un enlace está mal escrito, la app
  // sigue funcionando igual y simplemente no muestra ese video.

  const PATRON_ID_YOUTUBE = /^[A-Za-z0-9_-]{11}$/;
  const PATRON_DURACION = /^\d{1,2}:\d{2}(?::\d{2})?$/;
  const NS_SVG = "http://www.w3.org/2000/svg";

  function videosTema() {
    const videos = typeof VIDEOS_TEMA !== "undefined" ? VIDEOS_TEMA : null;
    return videos && typeof videos === "object" && !Array.isArray(videos) ? videos : {};
  }

  function videoDeTema(areaId, temaId) {
    if (!areaId || !temaId) return null;
    const videos = videosTema();
    const clave = String(areaId) + "/" + String(temaId);
    if (!Object.prototype.hasOwnProperty.call(videos, clave)) return null;

    const video = videos[clave];
    if (!video || typeof video !== "object") return null;
    if (typeof video.id !== "string" || !PATRON_ID_YOUTUBE.test(video.id)) return null;

    const duracion = typeof video.duracion === "string" && PATRON_DURACION.test(video.duracion.trim())
      ? video.duracion.trim()
      : "";

    return {
      id: video.id,
      titulo: typeof video.titulo === "string" ? video.titulo.trim() : "",
      canal: typeof video.canal === "string" ? video.canal.trim() : "",
      duracion: duracion
    };
  }

  function crearIconoVideo() {
    const icono = crear("span", "video-tema-icono");
    icono.setAttribute("aria-hidden", "true");
    const svg = document.createElementNS(NS_SVG, "svg");
    svg.setAttribute("class", "video-tema-svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("focusable", "false");
    const triangulo = document.createElementNS(NS_SVG, "path");
    triangulo.setAttribute("d", "M8 5v14l11-7z");
    triangulo.setAttribute("fill", "currentColor");
    svg.appendChild(triangulo);
    icono.appendChild(svg);
    return icono;
  }

  function crearEnlaceVideo(video, nombre, enPractica) {
    const enlace = crear("a", "video-tema" + (enPractica ? " video-practica" : ""));
    enlace.href = "https://www.youtube.com/watch?v=" + video.id;
    enlace.target = "_blank";
    enlace.rel = "noopener noreferrer";
    enlace.dataset.videoId = video.id;

    const descripcion = ["Ver video en YouTube para entender " + (nombre || "este tema")];
    if (video.titulo) descripcion.push(": " + video.titulo);
    if (video.canal) descripcion.push(" (" + video.canal + ")");
    descripcion.push(". Se abre en una pestaña nueva y necesita internet.");
    enlace.setAttribute("aria-label", descripcion.join(""));

    const bloque = crear("span", "video-tema-bloque");
    bloque.appendChild(crear("span", "video-tema-etiqueta", "¿No entiendes? Mira este video en YouTube"));
    if (video.titulo) bloque.appendChild(crear("span", "video-tema-titulo", video.titulo));

    const meta = [];
    if (video.canal) meta.push(video.canal);
    if (video.duracion) meta.push(video.duracion);
    meta.push("Se abre en YouTube · necesita internet");
    bloque.appendChild(crear("span", "video-tema-canal", meta.join(" · ")));

    const flecha = crear("span", "video-tema-flecha", "↗");
    flecha.setAttribute("aria-hidden", "true");

    enlace.append(crearIconoVideo(), bloque, flecha);
    return enlace;
  }

  // ---------- Partes de la página que vamos a usar ----------

  const pantallas = {
    login: $("pantalla-login"),
    inicio: $("pantalla-inicio"),
    paises: $("pantalla-paises"),
    pruebas: $("pantalla-pruebas"),
    areas: $("pantalla-areas"),
    temas: $("pantalla-temas"),
    practica: $("pantalla-practica"),
    resultado: $("pantalla-resultado")
  };

  const el = {
    // Ventana de carga e inicio de sesión
    pantallaCarga: $("pantalla-carga"),
    formLogin: $("form-login"),
    tituloLogin: $("titulo-login"),
    loginCorreo: $("login-correo"),
    loginClave: $("login-clave"),
    loginError: $("login-error"),
    btnEntrar: $("btn-entrar"),
    sesionPie: $("sesion-pie"),
    sesionCorreo: $("sesion-correo"),
    btnCerrarSesion: $("btn-cerrar-sesion"),

    // Inicio
    btnEmpezar: $("btn-empezar"),
    btnInstalar: $("btn-instalar"),
    avisoPreguntas: $("aviso-preguntas"),

    // Selección: país, prueba, área y tema
    tituloPaises: $("titulo-paises"),
    tituloPruebas: $("titulo-pruebas"),
    tituloAreas: $("titulo-areas"),
    tituloTemas: $("titulo-temas"),
    ayudaTemas: $("ayuda-temas"),
    btnAtrasPaises: $("btn-atras-paises"),
    btnAtrasPruebas: $("btn-atras-pruebas"),
    btnAtrasAreas: $("btn-atras-areas"),
    btnAtrasTemas: $("btn-atras-temas"),
    contextoPruebas: $("contexto-pruebas"),
    contextoAreas: $("contexto-areas"),
    contextoTemas: $("contexto-temas"),
    listaPaises: $("lista-paises"),
    listaPruebas: $("lista-pruebas"),
    listaAreas: $("lista-areas"),
    listaTemas: $("lista-temas"),

    // Práctica
    btnSalir: $("btn-salir"),
    contador: $("contador-practica"),
    contextoPractica: $("contexto-practica"),
    barraProgreso: $("barra-progreso"),
    progresoRelleno: $("progreso-relleno"),
    contenedorVideo: $("contenedor-video"),
    etiquetaTema: $("etiqueta-tema"),
    etiquetaDificultad: $("etiqueta-dificultad"),
    contenedorTexto: $("contenedor-texto"),
    contenedorVisual: $("contenedor-visual"),
    textoPregunta: $("texto-pregunta"),
    contenedorTabla: $("contenedor-tabla"),
    opciones: $("opciones"),
    retroalimentacion: $("retroalimentacion"),
    btnComprobar: $("btn-comprobar"),

    // Resultado
    btnAtrasResultado: $("btn-atras-resultado"),
    resultadoEtiqueta: $("resultado-etiqueta"),
    resultadoContexto: $("resultado-contexto"),
    circuloPuntaje: $("circulo-puntaje"),
    resultadoPuntaje: $("resultado-puntaje"),
    resultadoPorcentaje: $("resultado-porcentaje"),
    resultadoTitulo: $("resultado-titulo"),
    resultadoMensaje: $("resultado-mensaje"),
    resultadoRecord: $("resultado-record"),
    resultadoMejor: $("resultado-mejor"),
    resultadoCorrectas: $("resultado-correctas"),
    resultadoPorRepasar: $("resultado-por-repasar"),
    btnRepasar: $("btn-repasar"),
    btnReiniciar: $("btn-reiniciar"),
    btnInicio: $("btn-inicio"),
    seccionRepaso: $("seccion-repaso"),
    tituloRepaso: $("titulo-repaso"),
    listaRepaso: $("lista-repaso")
  };

  // ---------- Estado de la app ----------
  // paisId, pruebaId, areaId y temaId = lo que el estudiante eligió.
  // temaId = null significa "Practicar todo" (toda el área).
  // ronda = {
  //   origen: "completa" (todas las preguntas del área o del tema) o
  //           "repaso" (solo las falladas de la ronda anterior),
  //   cola: índices de las preguntas (dentro de la lista del área) que se van a mostrar,
  //   posicion: pregunta actual dentro de la cola,
  //   respuestas: [{ indice, elegida }] de las preguntas ya comprobadas,
  //   seleccion: opción marcada antes de pulsar "Comprobar",
  //   comprobada: si la pregunta actual ya fue corregida
  // }

  function estadoVacio() {
    return { paisId: null, pruebaId: null, areaId: null, temaId: null, ronda: null };
  }

  let estado = estadoVacio();
  let eventoInstalacion = null;
  let sesionActual = null;

  function paisActual() {
    return buscarPais(estado.paisId);
  }

  function pruebaActual() {
    return buscarPrueba(paisActual(), estado.pruebaId);
  }

  function temasActuales() {
    return temasDeArea(paisActual(), pruebaActual(), estado.areaId);
  }

  function nombreTemaActual(temaId) {
    return nombreTema(paisActual(), pruebaActual(), estado.areaId, temaId);
  }

  function preguntasActuales() {
    return preguntasDe(estado.paisId, estado.pruebaId, estado.areaId);
  }

  // Índices (dentro de la lista del área) de las preguntas del tema elegido.
  // Si temaId es null, devuelve todas las preguntas del área.
  function indicesDeTema(temaId) {
    const indices = [];
    preguntasActuales().forEach(function (p, i) {
      if (!temaId || (p && String(p.tema || "") === String(temaId))) indices.push(i);
    });
    return indices;
  }

  function contextoActual() {
    const pais = buscarPais(estado.paisId);
    const prueba = buscarPrueba(pais, estado.pruebaId);
    return {
      pais: pais ? pais.nombre : "",
      prueba: prueba ? prueba.nombre : "",
      area: nombreArea(estado.areaId),
      tema: estado.temaId ? nombreTemaActual(estado.temaId) : "Todos los temas"
    };
  }

  function textoContextoArea() {
    const c = contextoActual();
    return [c.pais, c.prueba, c.area].filter(Boolean).join(" · ");
  }

  function textoContexto() {
    const c = contextoActual();
    return [c.pais, c.prueba, c.area, c.tema].filter(Boolean).join(" · ");
  }

  // Etiqueta que se muestra en la pregunta: tema + habilidad específica.
  function temaPregunta(pregunta) {
    const nombreTemaPregunta = pregunta && pregunta.tema ? nombreTemaActual(pregunta.tema) : "";
    const habilidad = pregunta && typeof pregunta.habilidad === "string" ? pregunta.habilidad.trim() : "";

    if (habilidad && normalizar(habilidad) !== normalizar(nombreTemaPregunta)) {
      return [nombreTemaPregunta, habilidad].filter(Boolean).join(" · ");
    }
    return habilidad || nombreTemaPregunta || nombreArea(estado.areaId);
  }

  // ---------- Validar datos.js y preguntas.js ----------

  function validarCatalogo() {
    const problemas = [];
    const hayAreas = areasValidas();

    if (!hayAreas) {
      problemas.push("No se encontró el catálogo de áreas (AREAS) en datos.js.");
    } else {
      Object.keys(AREAS).forEach(function (id) {
        const area = AREAS[id];
        if (!area || typeof area.nombre !== "string" || area.nombre.trim() === "") {
          problemas.push("Área «" + id + "» en datos.js: falta el campo nombre.");
        }
      });
    }

    if (typeof CATALOGO === "undefined" || !Array.isArray(CATALOGO) || CATALOGO.length === 0) {
      problemas.push("No se encontraron países (CATALOGO) en datos.js.");
      return problemas;
    }

    const areas = hayAreas ? AREAS : {};
    const idsPaises = {};

    CATALOGO.forEach(function (pais, i) {
      const ref = pais && pais.nombre ? "«" + pais.nombre + "»" : "País " + (i + 1);

      if (!pais || typeof pais.id !== "string" || pais.id.trim() === "") {
        problemas.push(ref + " en datos.js: falta el campo id.");
        return;
      }
      if (idsPaises[pais.id]) {
        problemas.push(ref + " en datos.js: el id «" + pais.id + "» está repetido.");
      }
      idsPaises[pais.id] = true;

      if (typeof pais.nombre !== "string" || pais.nombre.trim() === "") {
        problemas.push("País «" + pais.id + "» en datos.js: falta el campo nombre.");
      }
      if (!Array.isArray(pais.pruebas) || pais.pruebas.length === 0) {
        problemas.push(ref + " en datos.js: debe tener una lista «pruebas».");
        return;
      }

      const idsPruebas = {};
      pais.pruebas.forEach(function (prueba, j) {
        const refP = "Prueba " + (j + 1) + " de " + ref;

        if (!prueba || typeof prueba.id !== "string" || prueba.id.trim() === "") {
          problemas.push(refP + " en datos.js: falta el campo id.");
          return;
        }

        const refPN = "Prueba «" + prueba.id + "» de " + ref;
        if (idsPruebas[prueba.id]) {
          problemas.push(refPN + " en datos.js: el id está repetido.");
        }
        idsPruebas[prueba.id] = true;

        if (typeof prueba.nombre !== "string" || prueba.nombre.trim() === "") {
          problemas.push(refPN + " en datos.js: falta el campo nombre.");
        }
        if (!Array.isArray(prueba.areas)) {
          problemas.push(refPN + " en datos.js: debe tener una lista «areas» (aunque esté vacía: areas: []).");
          return;
        }

        const idsAreasPrueba = {};
        prueba.areas.forEach(function (areaEntrada, k) {
          const refA = "Área " + (k + 1) + " de " + refPN;

          if (!areaEntrada || typeof areaEntrada !== "object" || Array.isArray(areaEntrada)) {
            problemas.push(refA + " en datos.js: debe tener la forma { id: \"...\", temas: [ ... ] }.");
            return;
          }
          if (typeof areaEntrada.id !== "string" || areaEntrada.id.trim() === "") {
            problemas.push(refA + " en datos.js: falta el campo id.");
            return;
          }

          const refAN = "Área «" + areaEntrada.id + "» de " + refPN;
          if (idsAreasPrueba[areaEntrada.id]) {
            problemas.push(refAN + " en datos.js: el id está repetido.");
          }
          idsAreasPrueba[areaEntrada.id] = true;

          if (hayAreas && !areas[areaEntrada.id]) {
            problemas.push(refAN + " en datos.js: el área «" + areaEntrada.id + "» no existe en AREAS.");
          }
          if (!Array.isArray(areaEntrada.temas)) {
            problemas.push(refAN + " en datos.js: debe tener una lista «temas» (aunque esté vacía: temas: []).");
            return;
          }

          const idsTemas = {};
          areaEntrada.temas.forEach(function (tema, m) {
            const refT = "Tema " + (m + 1) + " de " + refAN;

            if (!tema || typeof tema !== "object" || Array.isArray(tema)) {
              problemas.push(refT + " en datos.js: debe tener la forma { id: \"...\", nombre: \"...\" }.");
              return;
            }
            if (typeof tema.id !== "string" || tema.id.trim() === "") {
              problemas.push(refT + " en datos.js: falta el campo id.");
              return;
            }

            const refTN = "Tema «" + tema.id + "» de " + refAN;
            if (idsTemas[tema.id]) {
              problemas.push(refTN + " en datos.js: el id está repetido.");
            }
            idsTemas[tema.id] = true;

            if (typeof tema.nombre !== "string" || tema.nombre.trim() === "") {
              problemas.push(refTN + " en datos.js: falta el campo nombre.");
            }
          });
        });
      });
    });

    return problemas;
  }

  function etiquetaClave(clave) {
    const partes = String(clave).split("/");
    if (partes.length === 3) {
      const pais = buscarPais(partes[0]);
      const prueba = buscarPrueba(pais, partes[1]);
      if (pais && prueba) {
        return pais.nombre + " · " + prueba.nombre + " · " + nombreArea(partes[2]);
      }
    }
    return "«" + clave + "»";
  }

  function esNumeroVisual(valor) {
    return typeof valor === "number" && Number.isFinite(valor);
  }

  function validarEjesVisual(v) {
    const problemas = [];
    const categoriasValidas =
      Array.isArray(v.categorias) &&
      v.categorias.length > 0 &&
      v.categorias.every(function (c) {
        return (typeof c === "string" || typeof c === "number") && String(c).trim() !== "";
      });

    if (!categoriasValidas) {
      problemas.push("«categorias» debe ser una lista no vacía de etiquetas.");
    }

    let maximo = 0;
    let seriesValidas = false;
    if (!Array.isArray(v.series) || v.series.length === 0) {
      problemas.push("«series» debe ser una lista no vacía.");
    } else {
      seriesValidas = true;
      const cantidad = Array.isArray(v.categorias) ? v.categorias.length : 0;
      v.series.forEach(function (s, i) {
        if (!s || typeof s !== "object" || !Array.isArray(s.valores) || s.valores.length !== cantidad) {
          problemas.push("la serie " + (i + 1) + " debe tener un valor por cada categoría.");
          seriesValidas = false;
          return;
        }
        if (s.valores.some(function (valor) { return !esNumeroVisual(valor) || valor < 0; })) {
          problemas.push("la serie " + (i + 1) + " tiene valores que no son números positivos o cero.");
          seriesValidas = false;
          return;
        }
        s.valores.forEach(function (valor) { if (valor > maximo) maximo = valor; });
        if (v.series.length > 1 && (typeof s.nombre !== "string" || s.nombre.trim() === "")) {
          problemas.push("la serie " + (i + 1) + " necesita un «nombre» para la leyenda.");
        }
      });
    }

    const yMaxValido = esNumeroVisual(v.yMax) && v.yMax > 0;
    const yPasoValido = esNumeroVisual(v.yPaso) && v.yPaso > 0;
    if (!yMaxValido) problemas.push("«yMax» debe ser un número mayor que cero.");
    if (!yPasoValido) problemas.push("«yPaso» debe ser un número mayor que cero.");
    if (yMaxValido && yPasoValido) {
      const pasos = v.yMax / v.yPaso;
      if (Math.abs(pasos - Math.round(pasos)) > 1e-9) {
        problemas.push("«yMax» debe ser múltiplo de «yPaso».");
      }
      if (seriesValidas && maximo > v.yMax) {
        problemas.push("hay valores mayores que «yMax».");
      }
    }

    return problemas;
  }

  function validarVisual(v) {
    const problemas = [];

    if (!v || typeof v !== "object" || Array.isArray(v)) {
      return ["el campo «visual» no tiene el formato correcto."];
    }
    if (typeof v.titulo !== "string" || v.titulo.trim() === "") {
      problemas.push("el recurso visual necesita «titulo».");
    }
    if (typeof v.descripcion !== "string" || v.descripcion.trim().length < 20) {
      problemas.push("el recurso visual necesita una «descripcion» clara para lectores de pantalla.");
    }

    if (["barras", "lineas", "circular", "figura", "infografia"].indexOf(v.tipo) === -1) {
      problemas.push("el tipo de recurso visual «" + String(v.tipo) + "» no es válido.");
      return problemas;
    }

    if (v.tipo === "barras" || v.tipo === "lineas") {
      validarEjesVisual(v).forEach(function (mensaje) { problemas.push(mensaje); });
    } else if (v.tipo === "circular") {
      if (!Array.isArray(v.datos) || v.datos.length < 2) {
        problemas.push("la gráfica circular necesita al menos dos datos.");
      } else {
        let total = 0;
        v.datos.forEach(function (d, i) {
          if (
            !d ||
            typeof d !== "object" ||
            typeof d.etiqueta !== "string" ||
            d.etiqueta.trim() === "" ||
            !esNumeroVisual(d.valor) ||
            d.valor < 0
          ) {
            problemas.push("el dato " + (i + 1) + " de la gráfica circular no es válido.");
            return;
          }
          total += d.valor;
        });
        if (total <= 0) problemas.push("la gráfica circular necesita valores mayores que cero.");
      }
      if (v.unidad !== undefined && typeof v.unidad !== "string") {
        problemas.push("«unidad» debe ser texto.");
      }
    } else if (v.tipo === "figura") {
      if (!esNumeroVisual(v.ancho) || v.ancho <= 0 || !esNumeroVisual(v.alto) || v.alto <= 0) {
        problemas.push("la figura necesita «ancho» y «alto» mayores que cero.");
      }
      if (!Array.isArray(v.elementos) || v.elementos.length === 0) {
        problemas.push("la figura necesita una lista «elementos».");
      } else {
        v.elementos.forEach(function (e, i) {
          const ref = "el elemento " + (i + 1) + " de la figura";
          if (!e || typeof e !== "object" || Array.isArray(e)) {
            problemas.push(ref + " no es válido.");
            return;
          }
          if (e.tipo === "poligono") {
            const puntosValidos =
              Array.isArray(e.puntos) &&
              e.puntos.length >= 2 &&
              e.puntos.every(function (p) {
                return Array.isArray(p) && p.length === 2 && esNumeroVisual(p[0]) && esNumeroVisual(p[1]);
              });
            if (!puntosValidos) problemas.push(ref + " (polígono) necesita «puntos» válidos.");
          } else if (e.tipo === "linea") {
            if (!["x1", "y1", "x2", "y2"].every(function (k) { return esNumeroVisual(e[k]); })) {
              problemas.push(ref + " (línea) necesita coordenadas numéricas.");
            }
          } else if (e.tipo === "rectangulo") {
            if (!["x", "y", "ancho", "alto"].every(function (k) { return esNumeroVisual(e[k]); })) {
              problemas.push(ref + " (rectángulo) necesita x, y, ancho y alto numéricos.");
            }
          } else if (e.tipo === "circulo") {
            if (!["cx", "cy", "radio"].every(function (k) { return esNumeroVisual(e[k]); }) || e.radio <= 0) {
              problemas.push(ref + " (círculo) necesita centro y radio válidos.");
            }
          } else if (e.tipo === "elipse") {
            if (!["cx", "cy", "rx", "ry"].every(function (k) { return esNumeroVisual(e[k]); }) || e.rx <= 0 || e.ry <= 0) {
              problemas.push(ref + " (elipse) necesita centro y radios válidos.");
            }
          } else if (e.tipo === "path") {
            if (typeof e.d !== "string" || e.d.trim() === "") {
              problemas.push(ref + " (trazado) necesita el atributo «d».");
            }
          } else if (e.tipo === "texto") {
            if (!esNumeroVisual(e.x) || !esNumeroVisual(e.y) || typeof e.texto !== "string" || e.texto.trim() === "") {
              problemas.push(ref + " (texto) necesita posición y contenido.");
            }
          } else {
            problemas.push(ref + " tiene un tipo no válido.");
          }
        });
      }
    } else if (v.tipo === "infografia") {
      if (v.estilo !== undefined && ["infografia", "afiche", "aviso", "etiqueta", "mensaje"].indexOf(v.estilo) === -1) {
        problemas.push("el estilo de la infografía «" + String(v.estilo) + "» no es válido.");
      }
      if (v.subtitulo !== undefined && (typeof v.subtitulo !== "string" || v.subtitulo.trim() === "")) {
        problemas.push("el campo «subtitulo» de la infografía debe ser texto.");
      }
      if (v.nota !== undefined && (typeof v.nota !== "string" || v.nota.trim() === "")) {
        problemas.push("el campo «nota» de la infografía debe ser texto.");
      }
      if (!Array.isArray(v.bloques) || v.bloques.length === 0) {
        problemas.push("la infografía necesita una lista «bloques».");
      } else {
        v.bloques.forEach(function (b, i) {
          const ref = "el bloque " + (i + 1) + " de la infografía";
          if (!b || typeof b !== "object" || Array.isArray(b)) {
            problemas.push(ref + " no es válido.");
            return;
          }
          if (typeof b.titulo !== "string" || b.titulo.trim() === "") {
            problemas.push(ref + " necesita «titulo».");
          }
          if (typeof b.texto !== "string" || b.texto.trim() === "") {
            problemas.push(ref + " necesita «texto».");
          }
          if (b.dato !== undefined && (typeof b.dato !== "string" || b.dato.trim() === "")) {
            problemas.push(ref + " tiene un «dato» vacío.");
          }
        });
      }
    }

    return problemas;
  }

  function validarPregunta(p, ref, temasArea) {
    const problemas = [];

    if (!p || typeof p !== "object") {
      problemas.push(ref + ": no tiene el formato correcto.");
      return problemas;
    }

    if (typeof p.tema !== "string" || p.tema.trim() === "") {
      problemas.push(ref + ": falta el campo «tema» (el id de uno de los temas del área en datos.js).");
    } else if (Array.isArray(temasArea) && !temasArea.some(function (t) { return t && t.id === p.tema; })) {
      problemas.push(ref + ": el tema «" + p.tema + "» no está en la lista de temas de esa área en datos.js.");
    }

    if (p.habilidad !== undefined && (typeof p.habilidad !== "string" || p.habilidad.trim() === "")) {
      problemas.push(ref + ": el campo «habilidad» está vacío.");
    }

    if (p.texto !== undefined && (typeof p.texto !== "string" || p.texto.trim() === "")) {
      problemas.push(ref + ": el campo «texto» está vacío (bórralo si la pregunta no necesita lectura).");
    }

    if (typeof p.pregunta !== "string" || p.pregunta.trim() === "") {
      problemas.push(ref + ": falta el texto de «pregunta».");
    }

    if (!Array.isArray(p.opciones) || p.opciones.length !== 4) {
      problemas.push(ref + ": «opciones» debe tener 4 respuestas (A, B, C y D).");
    } else if (p.opciones.some(function (o) { return typeof o !== "string" || o.trim() === ""; })) {
      problemas.push(ref + ": alguna de las opciones está vacía.");
    }

    if (!Number.isInteger(p.correcta) || p.correcta < 0 || p.correcta > 3) {
      problemas.push(ref + ": «correcta» debe ser 0 (A), 1 (B), 2 (C) o 3 (D).");
    }

    if (typeof p.explicacion !== "string" || p.explicacion.trim() === "") {
      problemas.push(ref + ": falta el texto de «explicacion».");
    }

    if (p.tabla !== undefined) {
      const t = p.tabla;
      const tablaValida =
        t &&
        Array.isArray(t.encabezados) &&
        t.encabezados.length > 0 &&
        Array.isArray(t.filas) &&
        t.filas.every(function (fila) {
          return Array.isArray(fila) && fila.length === t.encabezados.length;
        });

      if (!tablaValida) {
        problemas.push(ref + ": la «tabla» no tiene el formato correcto.");
      }
    }

    if (p.visual !== undefined) {
      validarVisual(p.visual).forEach(function (mensaje) {
        problemas.push(ref + ": " + mensaje);
      });
    }

    return problemas;
  }

  function validarBanco() {
    const problemas = [];

    if (typeof BANCO_PREGUNTAS === "undefined" || !BANCO_PREGUNTAS || typeof BANCO_PREGUNTAS !== "object" || Array.isArray(BANCO_PREGUNTAS)) {
      return ["No se encontró el banco de preguntas (BANCO_PREGUNTAS) en preguntas.js."];
    }

    Object.keys(BANCO_PREGUNTAS).forEach(function (clave) {
      const partes = clave.split("/");
      const lista = BANCO_PREGUNTAS[clave];

      if (partes.length !== 3 || partes.some(function (parte) { return parte === ""; })) {
        problemas.push(
          "La clave «" + clave + "» en preguntas.js debe tener la forma pais/prueba/area (por ejemplo: colombia/saber11/matematicas)."
        );
        return;
      }

      const pais = buscarPais(partes[0]);
      const prueba = buscarPrueba(pais, partes[1]);

      if (!pais || !prueba) {
        problemas.push("En preguntas.js hay preguntas para «" + clave + "», pero ese país o esa prueba no existe en datos.js.");
        return;
      }

      const areaEntrada = datosArea(pais, prueba, partes[2]);
      if (!areaEntrada) {
        problemas.push(
          "El área «" + partes[2] + "» tiene preguntas en preguntas.js, pero no está en la lista de áreas de «" + pais.nombre + " · " + prueba.nombre + "» en datos.js."
        );
        return;
      }

      if (!Array.isArray(lista)) {
        problemas.push("En preguntas.js, lo que está después de «" + clave + "» debe ser una lista entre corchetes [ ].");
        return;
      }

      const temasArea = Array.isArray(areaEntrada.temas) ? areaEntrada.temas : [];
      const etiqueta = etiquetaClave(clave);

      if (temasArea.length === 0 && lista.length > 0) {
        problemas.push("En «" + etiqueta + "» hay preguntas, pero el área no tiene temas en datos.js. Agrega al menos un tema a su lista «temas».");
        return;
      }

      lista.forEach(function (p, i) {
        validarPregunta(p, etiqueta + ", pregunta " + (i + 1), temasArea).forEach(function (mensaje) {
          problemas.push(mensaje);
        });
      });
    });

    return problemas;
  }

  function validarTodo() {
    return validarCatalogo().concat(validarBanco());
  }

  function mostrarAviso(tituloTexto, problemas) {
    el.avisoPreguntas.replaceChildren();

    const titulo = crear("p", "", tituloTexto);
    const lista = document.createElement("ul");
    problemas.slice(0, 8).forEach(function (texto) {
      lista.appendChild(crear("li", "", texto));
    });
    if (problemas.length > 8) {
      lista.appendChild(crear("li", "", "Y " + (problemas.length - 8) + " problema(s) más..."));
    }

    el.avisoPreguntas.append(titulo, lista);
    el.avisoPreguntas.classList.remove("oculto");
    el.btnEmpezar.disabled = true;
  }

  // ---------- Tablas (para preguntas que traen datos) ----------

  function crearTabla(tabla) {
    const envoltura = crear("div", "tabla-envoltura");
    const t = crear("table", "tabla-datos");

    const thead = document.createElement("thead");
    const filaEncabezados = document.createElement("tr");
    tabla.encabezados.forEach(function (texto) {
      filaEncabezados.appendChild(crear("th", "", String(texto)));
    });
    thead.appendChild(filaEncabezados);

    const tbody = document.createElement("tbody");
    tabla.filas.forEach(function (fila) {
      const tr = document.createElement("tr");
      fila.forEach(function (celda) {
        tr.appendChild(crear("td", "", String(celda)));
      });
      tbody.appendChild(tr);
    });

    t.append(thead, tbody);
    envoltura.appendChild(t);
    return envoltura;
  }

  // ---------- Gráficas y figuras (SVG hecho en la app, sin internet) ----------

  const SVG_NS = "http://www.w3.org/2000/svg";
  const COLORES_VISUAL = ["#2563eb", "#15803d", "#b45309", "#b91c1c", "#6d28d9", "#0e7490", "#be185d", "#4d7c0f"];

  function crearNodoSvg(etiqueta, atributos, texto) {
    const nodo = document.createElementNS(SVG_NS, etiqueta);
    if (atributos) {
      Object.keys(atributos).forEach(function (nombre) {
        if (atributos[nombre] !== undefined && atributos[nombre] !== null) {
          nodo.setAttribute(nombre, String(atributos[nombre]));
        }
      });
    }
    if (texto !== undefined) nodo.textContent = String(texto);
    return nodo;
  }

  function formatearNumeroVisual(valor) {
    const redondeado = Math.round(valor * 100) / 100;
    return String(redondeado).replace(".", ",");
  }

  function crearSvgVisual(visual, ancho, alto) {
    const svg = crearNodoSvg("svg", {
      viewBox: "0 0 " + ancho + " " + alto,
      class: "visual-svg",
      role: "img",
      "aria-label": visual.descripcion,
      preserveAspectRatio: "xMidYMid meet"
    });
    svg.appendChild(crearNodoSvg("title", null, visual.titulo || ""));
    svg.appendChild(crearNodoSvg("desc", null, visual.descripcion || ""));
    return svg;
  }

  function crearLeyendaVisual(items) {
    const lista = crear("ul", "visual-leyenda");
    items.forEach(function (item) {
      const li = crear("li", "visual-leyenda-item");
      const color = crear("span", "visual-leyenda-color");
      color.style.backgroundColor = item.color;
      color.setAttribute("aria-hidden", "true");
      li.append(color, crear("span", "visual-leyenda-texto", item.texto));
      lista.appendChild(li);
    });
    return lista;
  }

  function crearGraficaBarras(visual) {
    const ANCHO = 380;
    const ALTO = 250;
    const x0 = 46;
    const xFin = ANCHO - 14;
    const yTop = 26;
    const yBase = ALTO - 54;
    const anchoPlot = xFin - x0;
    const altoPlot = yBase - yTop;
    const svg = crearSvgVisual(visual, ANCHO, ALTO);
    const yMax = visual.yMax;
    const yPaso = visual.yPaso;
    const pasos = Math.round(yMax / yPaso);

    for (let i = 0; i <= pasos; i++) {
      const valor = i * yPaso;
      const y = yBase - (valor / yMax) * altoPlot;
      svg.appendChild(crearNodoSvg("line", {
        x1: x0,
        y1: y,
        x2: xFin,
        y2: y,
        stroke: valor === 0 ? "#94a3b8" : "#e2e8f0",
        "stroke-width": valor === 0 ? 1.2 : 1
      }));
      svg.appendChild(crearNodoSvg("text", {
        x: x0 - 7,
        y: y + 3.5,
        "text-anchor": "end",
        "font-size": 10.5,
        fill: "#475569"
      }, formatearNumeroVisual(valor)));
    }

    if (visual.ejeY) {
      svg.appendChild(crearNodoSvg("text", {
        x: x0,
        y: 14,
        "text-anchor": "start",
        "font-size": 10.5,
        "font-weight": 600,
        fill: "#64748b"
      }, visual.ejeY));
    }
    if (visual.ejeX) {
      svg.appendChild(crearNodoSvg("text", {
        x: xFin,
        y: ALTO - 7,
        "text-anchor": "end",
        "font-size": 10.5,
        "font-weight": 600,
        fill: "#64748b"
      }, visual.ejeX));
    }

    const categorias = visual.categorias.map(String);
    const n = categorias.length;
    const banda = anchoPlot / n;
    const series = visual.series;
    const numSeries = series.length;
    const anchoGrupo = banda * 0.68;
    const anchoBarra = numSeries === 1 ? Math.min(anchoGrupo, 34) : Math.max(4, anchoGrupo / numSeries - 2);
    const rotar = categorias.some(function (c) { return c.length > 10; }) || n > 7;

    for (let i = 0; i < n; i++) {
      const centro = x0 + (i + 0.5) * banda;
      const anchoTotal = numSeries === 1 ? anchoBarra : anchoGrupo;
      const inicio = centro - anchoTotal / 2;

      for (let j = 0; j < numSeries; j++) {
        const valor = series[j].valores[i];
        const altura = (valor / yMax) * altoPlot;
        const x = numSeries === 1 ? inicio : inicio + j * (anchoGrupo / numSeries);
        const ancho = numSeries === 1 ? anchoBarra : Math.max(4, anchoGrupo / numSeries - 2);

        if (altura > 0) {
          svg.appendChild(crearNodoSvg("rect", {
            x: x,
            y: yBase - altura,
            width: ancho,
            height: altura,
            rx: 3,
            fill: COLORES_VISUAL[j % COLORES_VISUAL.length],
            "data-categoria": categorias[i],
            "data-serie": series[j].nombre || "",
            "data-valor": String(valor)
          }));
        }
        if (visual.mostrarValores) {
          svg.appendChild(crearNodoSvg("text", {
            x: x + ancho / 2,
            y: yBase - altura - 4,
            "text-anchor": "middle",
            "font-size": 10,
            "font-weight": 700,
            fill: "#334155"
          }, formatearNumeroVisual(valor)));
        }
      }

      const attrsEtiqueta = {
        x: centro,
        y: rotar ? yBase + 16 : yBase + 18,
        "text-anchor": rotar ? "end" : "middle",
        "font-size": 11,
        fill: "#334155"
      };
      if (rotar) attrsEtiqueta.transform = "rotate(-30 " + centro + " " + (yBase + 16) + ")";
      svg.appendChild(crearNodoSvg("text", attrsEtiqueta, categorias[i]));
    }

    return svg;
  }

  function crearGraficaLineas(visual) {
    const ANCHO = 380;
    const ALTO = 260;
    const x0 = 46;
    const xFin = ANCHO - 14;
    const yTop = 26;
    const yBase = ALTO - 54;
    const anchoPlot = xFin - x0;
    const altoPlot = yBase - yTop;
    const svg = crearSvgVisual(visual, ANCHO, ALTO);
    const yMax = visual.yMax;
    const yPaso = visual.yPaso;
    const pasos = Math.round(yMax / yPaso);

    for (let i = 0; i <= pasos; i++) {
      const valor = i * yPaso;
      const y = yBase - (valor / yMax) * altoPlot;
      svg.appendChild(crearNodoSvg("line", {
        x1: x0,
        y1: y,
        x2: xFin,
        y2: y,
        stroke: valor === 0 ? "#94a3b8" : "#e2e8f0",
        "stroke-width": valor === 0 ? 1.2 : 1
      }));
      svg.appendChild(crearNodoSvg("text", {
        x: x0 - 7,
        y: y + 3.5,
        "text-anchor": "end",
        "font-size": 10.5,
        fill: "#475569"
      }, formatearNumeroVisual(valor)));
    }

    if (visual.ejeY) {
      svg.appendChild(crearNodoSvg("text", {
        x: x0,
        y: 14,
        "text-anchor": "start",
        "font-size": 10.5,
        "font-weight": 600,
        fill: "#64748b"
      }, visual.ejeY));
    }
    if (visual.ejeX) {
      svg.appendChild(crearNodoSvg("text", {
        x: xFin,
        y: ALTO - 7,
        "text-anchor": "end",
        "font-size": 10.5,
        "font-weight": 600,
        fill: "#64748b"
      }, visual.ejeX));
    }

    const categorias = visual.categorias.map(String);
    const n = categorias.length;
    const pad = 10;
    const xDe = function (i) {
      return n === 1 ? x0 + anchoPlot / 2 : x0 + pad + (i / (n - 1)) * (anchoPlot - 2 * pad);
    };
    const yDe = function (valor) {
      return yBase - (valor / yMax) * altoPlot;
    };
    const rotar = categorias.some(function (c) { return c.length > 8; }) || n > 8;

    visual.series.forEach(function (serie, j) {
      const color = COLORES_VISUAL[j % COLORES_VISUAL.length];
      const d = serie.valores.map(function (valor, i) {
        return (i === 0 ? "M " : "L ") + xDe(i).toFixed(2) + " " + yDe(valor).toFixed(2);
      }).join(" ");
      svg.appendChild(crearNodoSvg("path", {
        d: d,
        fill: "none",
        stroke: color,
        "stroke-width": 2.6,
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "data-serie": serie.nombre || ""
      }));

      serie.valores.forEach(function (valor, i) {
        const cx = xDe(i);
        const cy = yDe(valor);
        svg.appendChild(crearNodoSvg("circle", {
          cx: cx,
          cy: cy,
          r: 4,
          fill: "#ffffff",
          stroke: color,
          "stroke-width": 2.4,
          "data-categoria": categorias[i],
          "data-serie": serie.nombre || "",
          "data-valor": String(valor)
        }));
        if (visual.mostrarValores) {
          svg.appendChild(crearNodoSvg("text", {
            x: cx,
            y: cy - 9,
            "text-anchor": "middle",
            "font-size": 10,
            "font-weight": 700,
            fill: "#334155"
          }, formatearNumeroVisual(valor)));
        }
      });
    });

    categorias.forEach(function (categoria, i) {
      const x = xDe(i);
      const attrsEtiqueta = {
        x: x,
        y: rotar ? yBase + 16 : yBase + 18,
        "text-anchor": rotar ? "end" : "middle",
        "font-size": 11,
        fill: "#334155"
      };
      if (rotar) attrsEtiqueta.transform = "rotate(-30 " + x + " " + (yBase + 16) + ")";
      svg.appendChild(crearNodoSvg("text", attrsEtiqueta, categoria));
    });

    return svg;
  }

  function puntoCirculo(cx, cy, radio, anguloGrados) {
    const rad = ((anguloGrados - 90) * Math.PI) / 180;
    return { x: cx + radio * Math.cos(rad), y: cy + radio * Math.sin(rad) };
  }

  function crearGraficaCircular(visual) {
    const ANCHO = 300;
    const ALTO = 200;
    const cx = 150;
    const cy = 100;
    const radio = 80;
    const svg = crearSvgVisual(visual, ANCHO, ALTO);
    const datos = visual.datos;
    const unidad = visual.unidad || "";
    const total = datos.reduce(function (suma, d) { return suma + d.valor; }, 0);
    const items = [];
    let angulo = 0;

    datos.forEach(function (d, i) {
      const color = COLORES_VISUAL[i % COLORES_VISUAL.length];
      const barrido = (d.valor / total) * 360;
      const sufijo = unidad === "%" ? " %" : unidad ? " " + unidad : "";
      items.push({ color: color, texto: d.etiqueta + ": " + formatearNumeroVisual(d.valor) + sufijo });

      if (barrido <= 0) return;

      if (barrido >= 359.999) {
        svg.appendChild(crearNodoSvg("circle", {
          cx: cx,
          cy: cy,
          r: radio,
          fill: color,
          stroke: "#ffffff",
          "stroke-width": 2,
          "data-etiqueta": d.etiqueta,
          "data-valor": String(d.valor)
        }));
      } else {
        const p0 = puntoCirculo(cx, cy, radio, angulo);
        const p1 = puntoCirculo(cx, cy, radio, angulo + barrido);
        const grande = barrido > 180 ? 1 : 0;
        const dPath =
          "M " + cx + " " + cy +
          " L " + p0.x.toFixed(2) + " " + p0.y.toFixed(2) +
          " A " + radio + " " + radio + " 0 " + grande + " 1 " + p1.x.toFixed(2) + " " + p1.y.toFixed(2) + " Z";
        svg.appendChild(crearNodoSvg("path", {
          d: dPath,
          fill: color,
          stroke: "#ffffff",
          "stroke-width": 2,
          "stroke-linejoin": "round",
          "data-etiqueta": d.etiqueta,
          "data-valor": String(d.valor)
        }));

        if (barrido >= 40) {
          const medio = puntoCirculo(cx, cy, radio * 0.62, angulo + barrido / 2);
          svg.appendChild(crearNodoSvg("text", {
            x: medio.x.toFixed(2),
            y: medio.y.toFixed(2),
            dy: "0.35em",
            "text-anchor": "middle",
            "font-size": 11,
            "font-weight": 700,
            fill: "#ffffff",
            "aria-hidden": "true"
          }, formatearNumeroVisual(d.valor) + (unidad === "%" ? " %" : "")));
        }
      }

      angulo += barrido;
    });

    return { svg: svg, leyenda: crearLeyendaVisual(items) };
  }

  function atributosFormaVisual(e, rellenoDefecto, bordeDefecto) {
    const attrs = {
      fill: e.relleno !== undefined ? e.relleno : rellenoDefecto,
      stroke: e.borde !== undefined ? e.borde : bordeDefecto,
      "stroke-width": e.anchoBorde !== undefined ? e.anchoBorde : 1.5,
      "stroke-linejoin": "round",
      "stroke-linecap": "round"
    };
    if (e.discontinuo) attrs["stroke-dasharray"] = "6 5";
    if (e.opacidad !== undefined) attrs["fill-opacity"] = e.opacidad;
    return attrs;
  }

  function crearFiguraSvg(visual) {
    const ancho = visual.ancho || 320;
    const alto = visual.alto || 250;
    const svg = crearSvgVisual(visual, ancho, alto);

    visual.elementos.forEach(function (e) {
      if (e.tipo === "poligono") {
        const attrs = atributosFormaVisual(e, "none", "#475569");
        attrs.points = e.puntos.map(function (p) { return p[0] + "," + p[1]; }).join(" ");
        svg.appendChild(crearNodoSvg(e.cerrado === false ? "polyline" : "polygon", attrs));
      } else if (e.tipo === "linea") {
        const attrs = atributosFormaVisual(e, "none", "#475569");
        attrs.x1 = e.x1;
        attrs.y1 = e.y1;
        attrs.x2 = e.x2;
        attrs.y2 = e.y2;
        svg.appendChild(crearNodoSvg("line", attrs));
      } else if (e.tipo === "rectangulo") {
        const attrs = atributosFormaVisual(e, "none", "#475569");
        attrs.x = e.x;
        attrs.y = e.y;
        attrs.width = e.ancho;
        attrs.height = e.alto;
        if (e.radio !== undefined) attrs.rx = e.radio;
        svg.appendChild(crearNodoSvg("rect", attrs));
      } else if (e.tipo === "circulo") {
        const attrs = atributosFormaVisual(e, "none", "#475569");
        attrs.cx = e.cx;
        attrs.cy = e.cy;
        attrs.r = e.radio;
        svg.appendChild(crearNodoSvg("circle", attrs));
      } else if (e.tipo === "elipse") {
        const attrs = atributosFormaVisual(e, "none", "#475569");
        attrs.cx = e.cx;
        attrs.cy = e.cy;
        attrs.rx = e.rx;
        attrs.ry = e.ry;
        svg.appendChild(crearNodoSvg("ellipse", attrs));
      } else if (e.tipo === "path") {
        const attrs = atributosFormaVisual(e, "none", "#475569");
        attrs.d = e.d;
        svg.appendChild(crearNodoSvg("path", attrs));
      } else if (e.tipo === "texto") {
        svg.appendChild(crearNodoSvg("text", {
          x: e.x,
          y: e.y,
          "text-anchor": e.ancla || "middle",
          "font-size": e.tamano || 14,
          "font-weight": e.peso || 600,
          fill: e.color || "#0f172a"
        }, e.texto));
      }
    });

    return svg;
  }

  function crearInfografia(visual) {
    const estilo = visual.estilo || "infografia";
    const cuerpo = crear("div", "infografia-cuerpo infografia-estilo-" + estilo);

    if (typeof visual.subtitulo === "string" && visual.subtitulo.trim() !== "") {
      cuerpo.appendChild(crear("p", "infografia-subtitulo", visual.subtitulo));
    }

    const bloques = crear("div", "infografia-bloques");
    visual.bloques.forEach(function (b) {
      const bloque = crear("div", "infografia-bloque");
      if (typeof b.dato === "string" && b.dato.trim() !== "") {
        bloque.appendChild(crear("span", "infografia-dato", b.dato));
      }
      bloque.appendChild(crear("span", "infografia-bloque-titulo", b.titulo));
      bloque.appendChild(crear("span", "infografia-bloque-texto", b.texto));
      bloques.appendChild(bloque);
    });
    cuerpo.appendChild(bloques);

    if (typeof visual.nota === "string" && visual.nota.trim() !== "") {
      cuerpo.appendChild(crear("p", "infografia-nota", visual.nota));
    }

    // Descripción para lectores de pantalla (visualmente oculta, siempre presente)
    cuerpo.appendChild(crear("p", "visual-descripcion", visual.descripcion || ""));
    return cuerpo;
  }

  function crearRecursoVisual(visual) {
    const figura = crear("figure", "recurso-visual recurso-visual-" + visual.tipo);
    figura.dataset.tipo = visual.tipo;
    figura.appendChild(crear("figcaption", "visual-titulo", visual.titulo || ""));

    if (visual.tipo === "figura") {
      figura.appendChild(crearFiguraSvg(visual));
    } else if (visual.tipo === "infografia") {
      figura.appendChild(crearInfografia(visual));
    } else if (visual.tipo === "circular") {
      const resultado = crearGraficaCircular(visual);
      figura.appendChild(resultado.svg);
      if (resultado.leyenda) figura.appendChild(resultado.leyenda);
    } else {
      const svg = visual.tipo === "barras" ? crearGraficaBarras(visual) : crearGraficaLineas(visual);
      figura.appendChild(svg);
      if (Array.isArray(visual.series) && visual.series.length > 1) {
        const items = visual.series.map(function (s, i) {
          return {
            color: COLORES_VISUAL[i % COLORES_VISUAL.length],
            texto: s.nombre || "Serie " + (i + 1)
          };
        });
        figura.appendChild(crearLeyendaVisual(items));
      }
    }

    return figura;
  }

  // ---------- Cambiar de pantalla ----------

  function mostrarPantalla(nombre) {
    Object.keys(pantallas).forEach(function (clave) {
      pantallas[clave].classList.toggle("oculto", clave !== nombre);
    });
    window.scrollTo(0, 0);
  }

  function enfocar(id) {
    const nodo = $(id);
    if (nodo) nodo.focus({ preventScroll: true });
  }

  // ---------- Elegir país, prueba, área y tema ----------

  function crearTarjetaOpcion(datos) {
    const clases = ["tarjeta-opcion"];
    if (datos.disponible) {
      if (datos.destacada) clases.push("tarjeta-opcion-destacada");
    } else {
      clases.push("tarjeta-opcion-proximamente");
    }

    const boton = crear("button", clases.join(" "));
    boton.type = "button";
    boton.dataset.id = datos.id;
    boton.disabled = !datos.disponible;
    if (!datos.disponible) boton.setAttribute("aria-disabled", "true");

    const sigla = crear("span", "opcion-sigla", datos.sigla || "");
    sigla.setAttribute("aria-hidden", "true");

    const bloque = crear("span", "opcion-bloque");
    bloque.appendChild(crear("span", "opcion-nombre", datos.nombre));
    if (datos.detalle) {
      bloque.appendChild(crear("span", "opcion-detalle", datos.detalle));
    }
    if (!datos.disponible) {
      bloque.appendChild(crear("span", "opcion-proximamente", "Próximamente"));
    }
    boton.append(sigla, bloque);

    if (datos.disponible) {
      const flecha = crear("span", "opcion-flecha", "→");
      flecha.setAttribute("aria-hidden", "true");
      boton.appendChild(flecha);
      boton.addEventListener("click", datos.alElegir);
    }

    return boton;
  }

  function pintarPaises() {
    el.listaPaises.replaceChildren();

    catalogo().forEach(function (pais) {
      if (!pais || typeof pais !== "object") return;
      const disponible = paisDisponible(pais);
      const pruebas = Array.isArray(pais.pruebas) ? pais.pruebas : [];
      let detalle = "";

      if (disponible) {
        const total = pruebas.length;
        detalle = (pais.institucion ? pais.institucion + " · " : "") + total + (total === 1 ? " prueba" : " pruebas");
      } else {
        // Si el país aún no tiene preguntas, mostramos qué pruebas tendrá.
        detalle = pruebas.map(function (prueba) { return prueba.nombre; }).filter(Boolean).join(" · ");
      }

      el.listaPaises.appendChild(
        crearTarjetaOpcion({
          id: pais.id,
          sigla: pais.sigla || "",
          nombre: pais.nombre || pais.id,
          detalle: detalle,
          disponible: disponible,
          alElegir: function () { elegirPais(pais.id); }
        })
      );
    });
  }

  function elegirPais(paisId) {
    const pais = buscarPais(paisId);
    if (!pais || !paisDisponible(pais)) return;

    estado.paisId = paisId;
    estado.pruebaId = null;
    estado.areaId = null;
    estado.temaId = null;
    estado.ronda = null;
    irAPruebas();
  }

  function pintarPruebas() {
    const pais = buscarPais(estado.paisId);
    if (!pais) return;

    el.contextoPruebas.textContent = "País: " + pais.nombre;
    el.listaPruebas.replaceChildren();

    (Array.isArray(pais.pruebas) ? pais.pruebas : []).forEach(function (prueba) {
      if (!prueba || typeof prueba !== "object") return;

      const disponible = pruebaDisponible(pais, prueba);
      const conContenido = areasConContenido(pais, prueba);
      const totalAreas = listaAreasPrueba(prueba).length;
      let detalle;

      if (disponible) {
        const totalPreguntas = conContenido.reduce(function (suma, area) {
          return suma + preguntasDe(pais.id, prueba.id, area.id).length;
        }, 0);
        detalle =
          totalAreas + (totalAreas === 1 ? " área" : " áreas") + " · " +
          totalPreguntas + (totalPreguntas === 1 ? " pregunta" : " preguntas");
      } else if (totalAreas > 0) {
        detalle = totalAreas + (totalAreas === 1 ? " área" : " áreas") + " · sin contenido todavía";
      } else {
        detalle = "Aún no tiene áreas configuradas";
      }

      el.listaPruebas.appendChild(
        crearTarjetaOpcion({
          id: prueba.id,
          sigla: prueba.sigla || "",
          nombre: prueba.nombre || prueba.id,
          detalle: detalle,
          disponible: disponible,
          alElegir: function () { elegirPrueba(prueba.id); }
        })
      );
    });
  }

  function elegirPrueba(pruebaId) {
    const pais = buscarPais(estado.paisId);
    const prueba = buscarPrueba(pais, pruebaId);
    if (!prueba || !pruebaDisponible(pais, prueba)) return;

    estado.pruebaId = pruebaId;
    estado.areaId = null;
    estado.temaId = null;
    estado.ronda = null;
    irAAreas();
  }

  function pintarAreas() {
    const pais = buscarPais(estado.paisId);
    const prueba = buscarPrueba(pais, estado.pruebaId);
    if (!pais || !prueba) return;

    el.contextoAreas.textContent = pais.nombre + " · " + prueba.nombre;
    el.listaAreas.replaceChildren();

    listaAreasPrueba(prueba).forEach(function (entrada) {
      const datos = areasCatalogo()[entrada.id];
      if (!datos) return;

      const preguntas = preguntasDe(pais.id, prueba.id, entrada.id);
      const disponible = preguntas.length > 0;
      let detalle = "";

      if (disponible) {
        const temas = temasDeArea(pais, prueba, entrada.id);
        detalle =
          preguntas.length + (preguntas.length === 1 ? " pregunta" : " preguntas") + " · " +
          temas.length + (temas.length === 1 ? " tema" : " temas");

        const mejor = leerMejorPuntaje(PREFIJO_MEJOR + claveBanco(pais.id, prueba.id, entrada.id));
        if (mejor) {
          detalle += " · Tu mejor: " + mejor.aciertos + "/" + mejor.total + " (" + mejor.porcentaje + " %)";
        }
      }

      el.listaAreas.appendChild(
        crearTarjetaOpcion({
          id: entrada.id,
          sigla: datos.sigla || "",
          nombre: datos.nombre || entrada.id,
          detalle: detalle,
          disponible: disponible,
          alElegir: function () { elegirArea(entrada.id); }
        })
      );
    });
  }

  function elegirArea(areaId) {
    const pais = paisActual();
    const prueba = pruebaActual();
    if (!datosArea(pais, prueba, areaId)) return;
    if (!areaTieneContenido(estado.paisId, estado.pruebaId, areaId)) return;

    estado.areaId = areaId;
    estado.temaId = null;
    estado.ronda = null;
    irATemas();
  }

  function pintarTemas() {
    const pais = paisActual();
    const prueba = pruebaActual();
    if (!pais || !prueba) return;

    el.contextoTemas.textContent = textoContextoArea();
    el.listaTemas.replaceChildren();

    const preguntas = preguntasActuales();
    const temas = temasActuales();
    const total = preguntas.length;

    el.tituloTemas.textContent = "¿Qué tema quieres practicar?";
    if (el.ayudaTemas) {
      el.ayudaTemas.textContent = "Elige un tema para responder solo sus preguntas, o «Practicar todo» para responder todas las preguntas del área. Si un tema no lo entiendes, pulsa su video recomendado de YouTube (se abre en otra pestaña y necesitas internet).";
    }

    // Primera opción: practicar todas las preguntas del área.
    let detalleTodo = total + (total === 1 ? " pregunta" : " preguntas");
    if (temas.length > 0) detalleTodo += " · todos los temas";

    const mejorArea = leerMejorPuntaje(PREFIJO_MEJOR + claveBanco(estado.paisId, estado.pruebaId, estado.areaId));
    if (mejorArea) {
      detalleTodo += " · Tu mejor: " + mejorArea.aciertos + "/" + mejorArea.total + " (" + mejorArea.porcentaje + " %)";
    }

    el.listaTemas.appendChild(
      crearTarjetaOpcion({
        id: ID_PRACTICAR_TODO,
        sigla: "★",
        nombre: "Practicar todo",
        detalle: detalleTodo,
        disponible: total > 0,
        destacada: true,
        alElegir: function () { elegirTema(null); }
      })
    );

    // Una opción por cada tema del área.
    temas.forEach(function (tema, i) {
      if (!tema || typeof tema !== "object") return;

      const delTema = preguntasDeTema(estado.paisId, estado.pruebaId, estado.areaId, tema.id);
      const disponible = delTema.length > 0;
      let detalle = "";

      if (disponible) {
        detalle = delTema.length + (delTema.length === 1 ? " pregunta" : " preguntas");
        const clave = PREFIJO_MEJOR + claveBanco(estado.paisId, estado.pruebaId, estado.areaId) + "/" + tema.id;
        const mejor = leerMejorPuntaje(clave);
        if (mejor) {
          detalle += " · Tu mejor: " + mejor.aciertos + "/" + mejor.total + " (" + mejor.porcentaje + " %)";
        }
      }

      const tarjeta = crearTarjetaOpcion({
        id: tema.id,
        sigla: String(i + 1),
        nombre: tema.nombre || tema.id,
        detalle: detalle,
        disponible: disponible,
        alElegir: function () { elegirTema(tema.id); }
      });

      // Debajo de cada tema, un enlace aparte con su video recomendado de YouTube.
      const video = videoDeTema(estado.areaId, tema.id);
      if (video) {
        const opcion = crear("div", "opcion-con-video");
        opcion.append(tarjeta, crearEnlaceVideo(video, tema.nombre || tema.id, false));
        el.listaTemas.appendChild(opcion);
      } else {
        el.listaTemas.appendChild(tarjeta);
      }
    });
  }

  function elegirTema(temaId) {
    const pais = paisActual();
    const prueba = pruebaActual();
    if (!datosArea(pais, prueba, estado.areaId)) return;

    if (temaId !== null) {
      const existe = temasActuales().some(function (tema) { return tema && tema.id === temaId; });
      if (!existe) return;
    }

    const cola = indicesDeTema(temaId);
    if (cola.length === 0) return;

    estado.temaId = temaId;
    iniciarRonda(cola, "completa");
  }

  // ---------- Navegar hacia atrás ----------

  function irAInicio() {
    estado = estadoVacio();
    mostrarPantalla("inicio");
  }

  function irAPaises() {
    estado = estadoVacio();
    pintarPaises();
    mostrarPantalla("paises");
    enfocar("titulo-paises");
  }

  function irAPruebas() {
    estado.pruebaId = null;
    estado.areaId = null;
    estado.temaId = null;
    estado.ronda = null;

    if (!buscarPais(estado.paisId)) {
      irAPaises();
      return;
    }
    pintarPruebas();
    mostrarPantalla("pruebas");
    enfocar("titulo-pruebas");
  }

  function irAAreas() {
    estado.areaId = null;
    estado.temaId = null;
    estado.ronda = null;

    const pais = buscarPais(estado.paisId);
    const prueba = buscarPrueba(pais, estado.pruebaId);
    if (!pais || !prueba) {
      irAPaises();
      return;
    }
    pintarAreas();
    mostrarPantalla("areas");
    enfocar("titulo-areas");
  }

  function irATemas() {
    estado.temaId = null;
    estado.ronda = null;

    const pais = paisActual();
    const prueba = pruebaActual();
    const entrada = datosArea(pais, prueba, estado.areaId);
    if (!pais || !prueba || !entrada || !areaTieneContenido(estado.paisId, estado.pruebaId, estado.areaId)) {
      irAAreas();
      return;
    }
    pintarTemas();
    mostrarPantalla("temas");
    enfocar("titulo-temas");
  }

  // ---------- Práctica: iniciar ronda y pintar cada pregunta ----------

  function iniciarRonda(cola, origen) {
    estado.ronda = {
      origen: origen,
      cola: cola,
      posicion: 0,
      respuestas: [],
      seleccion: null,
      comprobada: false
    };
    mostrarPantalla("practica");
    pintarPregunta();
  }

  function pintarPregunta() {
    const ronda = estado.ronda;
    if (!ronda) return;

    const preguntas = preguntasActuales();
    const indice = ronda.cola[ronda.posicion];
    const pregunta = preguntas[indice];
    if (!pregunta) return;

    const totalRonda = ronda.cola.length;

    ronda.seleccion = null;
    ronda.comprobada = false;

    // Contexto (país · prueba · área · tema)
    el.contextoPractica.textContent = textoContexto();

    // Texto de avance y barra de progreso
    if (ronda.origen === "repaso") {
      el.contador.textContent = "Repaso · " + (ronda.posicion + 1) + " de " + totalRonda;
    } else {
      el.contador.textContent = "Pregunta " + (ronda.posicion + 1) + " de " + totalRonda;
    }

    el.barraProgreso.setAttribute("aria-valuemax", String(totalRonda));
    el.barraProgreso.setAttribute("aria-valuenow", String(ronda.posicion + 1));
    el.progresoRelleno.style.width = (((ronda.posicion + 1) / totalRonda) * 100) + "%";

    // Video recomendado para el tema de esta pregunta (si hay uno en videos.js)
    if (el.contenedorVideo) {
      const video = videoDeTema(estado.areaId, pregunta.tema);
      el.contenedorVideo.replaceChildren();
      if (video) {
        el.contenedorVideo.appendChild(crearEnlaceVideo(video, nombreTemaActual(pregunta.tema), true));
        el.contenedorVideo.classList.remove("oculto");
      } else {
        el.contenedorVideo.classList.add("oculto");
      }
    }

    // Etiquetas de tema y dificultad
    el.etiquetaTema.textContent = temaPregunta(pregunta);

    const dificultad = pregunta.dificultad || "";
    el.etiquetaDificultad.textContent = dificultad;
    el.etiquetaDificultad.className = "chip chip-dificultad " + claseDificultad(dificultad);
    el.etiquetaDificultad.classList.toggle("oculto", dificultad === "");

    // Lectura o texto que acompaña a la pregunta (si lo trae)
    el.contenedorTexto.replaceChildren();
    if (typeof pregunta.texto === "string" && pregunta.texto.trim() !== "") {
      el.contenedorTexto.appendChild(crear("div", "texto-lectura", pregunta.texto));
    }

    // Gráfica o figura opcional (va antes del enunciado)
    el.contenedorVisual.replaceChildren();
    if (pregunta.visual) {
      el.contenedorVisual.appendChild(crearRecursoVisual(pregunta.visual));
    }

    // Enunciado y tabla opcional
    el.textoPregunta.textContent = pregunta.pregunta;

    el.contenedorTabla.replaceChildren();
    if (pregunta.tabla) {
      el.contenedorTabla.appendChild(crearTabla(pregunta.tabla));
    }

    // Opciones de respuesta
    el.opciones.replaceChildren();
    pregunta.opciones.forEach(function (textoOpcion, i) {
      const boton = crear("button", "opcion");
      boton.type = "button";
      boton.setAttribute("role", "radio");
      boton.setAttribute("aria-checked", "false");
      boton.dataset.indice = String(i);

      boton.append(
        crear("span", "opcion-letra", LETRAS[i]),
        crear("span", "opcion-texto", textoOpcion),
        crear("span", "opcion-marca")
      );

      boton.addEventListener("click", function () {
        seleccionarOpcion(i);
      });

      el.opciones.appendChild(boton);
    });

    // Limpiar la retroalimentación de la pregunta anterior
    el.retroalimentacion.className = "retroalimentacion oculto";
    el.retroalimentacion.replaceChildren();

    // El botón vuelve a empezar desactivado hasta que se elija una opción
    el.btnComprobar.disabled = true;
    el.btnComprobar.textContent = "Comprobar respuesta";

    // Llevar el foco y la vista al inicio de la nueva pregunta
    window.scrollTo(0, 0);
    el.textoPregunta.focus({ preventScroll: true });
  }

  function seleccionarOpcion(i) {
    const ronda = estado.ronda;
    if (!ronda || ronda.comprobada) return;

    ronda.seleccion = i;

    Array.from(el.opciones.children).forEach(function (boton, indice) {
      const marcada = indice === i;
      boton.classList.toggle("seleccionada", marcada);
      boton.setAttribute("aria-checked", marcada ? "true" : "false");
    });

    el.btnComprobar.disabled = false;
  }

  // ---------- Corregir la respuesta y mostrar la explicación ----------

  function comprobarRespuesta() {
    const ronda = estado.ronda;
    if (!ronda || ronda.comprobada || ronda.seleccion === null) return;

    const indicePregunta = ronda.cola[ronda.posicion];
    const pregunta = preguntasActuales()[indicePregunta];
    const elegida = ronda.seleccion;
    const esCorrecta = elegida === pregunta.correcta;

    ronda.comprobada = true;
    ronda.respuestas.push({ indice: indicePregunta, elegida: elegida });

    // Pintar las opciones: la correcta en verde y, si falló, la elegida en rojo
    Array.from(el.opciones.children).forEach(function (boton, i) {
      boton.disabled = true;
      boton.classList.remove("seleccionada");
      if (i === pregunta.correcta) boton.classList.add("es-correcta");
      if (i === elegida && !esCorrecta) boton.classList.add("es-incorrecta");
    });

    // Armar el cuadro de explicación
    el.retroalimentacion.replaceChildren();
    el.retroalimentacion.className = "retroalimentacion " + (esCorrecta ? "correcta" : "incorrecta");

    el.retroalimentacion.appendChild(
      crear("p", "retro-titulo", esCorrecta ? "✓ ¡Respuesta correcta!" : "✗ Respuesta incorrecta")
    );

    if (!esCorrecta) {
      const linea = crear("p", "retro-respuesta");
      linea.append(
        document.createTextNode("La respuesta correcta era la "),
        crear("strong", "", LETRAS[pregunta.correcta] + ") " + pregunta.opciones[pregunta.correcta]),
        document.createTextNode(".")
      );
      el.retroalimentacion.appendChild(linea);
    }

    const explicacion = crear("p", "retro-explicacion");
    explicacion.append(
      crear("strong", "", "Explicación: "),
      document.createTextNode(pregunta.explicacion)
    );
    el.retroalimentacion.appendChild(explicacion);

    // El botón principal ahora avanza
    const esUltima = ronda.posicion === ronda.cola.length - 1;
    el.btnComprobar.textContent = esUltima ? "Ver resultados" : "Siguiente pregunta";
    el.btnComprobar.disabled = false;

    // Acompañar la lectura llevando la explicación al centro de la pantalla
    requestAnimationFrame(function () {
      el.retroalimentacion.scrollIntoView({
        behavior: PREFIERE_MENOS_MOVIMIENTO ? "auto" : "smooth",
        block: "center"
      });
    });
  }

  function siguientePregunta() {
    const ronda = estado.ronda;
    if (!ronda || !ronda.comprobada) return;

    if (ronda.posicion === ronda.cola.length - 1) {
      mostrarResultado();
      return;
    }

    ronda.posicion += 1;
    pintarPregunta();
  }

  // ---------- Resultado final ----------

  function mensajeResultado(porcentaje, origen, area) {
    if (origen === "repaso") {
      if (porcentaje === 100) {
        return {
          titulo: "¡Repaso completado sin errores!",
          mensaje: "Respondiste bien todas las preguntas que habías fallado. ¡Muy buen trabajo!"
        };
      }
      if (porcentaje >= 50) {
        return {
          titulo: "¡Buen avance en el repaso!",
          mensaje: "Ya corriges varias de tus falladas. Lee con calma las explicaciones de las que aún se te dificultan y vuelve a intentarlo."
        };
      }
      return {
        titulo: "Repaso terminado",
        mensaje: "Todavía hay preguntas por reforzar. Lee con calma cada explicación y prueba otra vez: cada intento te ayuda a mejorar."
      };
    }

    if (porcentaje >= 90) {
      return {
        titulo: "¡Excelente trabajo!",
        mensaje: "Dominas muy bien estos temas de " + area + ". ¡Sigue así!"
      };
    }
    if (porcentaje >= 70) {
      return {
        titulo: "¡Muy bien!",
        mensaje: "Tienes una buena base. Repasa las preguntas que fallaste para llegar aún más lejos."
      };
    }
    if (porcentaje >= 50) {
      return {
        titulo: "Vas por buen camino",
        mensaje: "Aciertas más de la mitad. Lee con calma las explicaciones de las falladas y vuelve a intentarlo."
      };
    }
    return {
      titulo: "¡Buen punto de partida!",
      mensaje: "No te preocupes por el resultado de hoy: revisa las explicaciones del repaso y prueba de nuevo. Cada intento te acerca a tu meta."
    };
  }

  function falladasDeRonda(ronda) {
    const preguntas = preguntasActuales();
    return ronda.respuestas.filter(function (r) {
      return r.elegida !== preguntas[r.indice].correcta;
    });
  }

  // Número de la pregunta dentro de lo que se está practicando:
  // en "Practicar todo" es su posición en el área y en un tema es su
  // posición dentro de ese tema.
  function numeroEnAlcance(indicePregunta) {
    const posicion = indicesDeTema(estado.temaId).indexOf(indicePregunta);
    return posicion >= 0 ? posicion + 1 : indicePregunta + 1;
  }

  function crearItemRepaso(respuesta) {
    const pregunta = preguntasActuales()[respuesta.indice];
    const articulo = crear("article", "item-repaso");

    // Cabecera: número de pregunta y etiquetas
    const cabecera = crear("div", "item-cabecera");
    cabecera.append(
      crear("span", "item-numero", "Pregunta " + numeroEnAlcance(respuesta.indice)),
      crear("span", "chip chip-tema", temaPregunta(pregunta))
    );

    const dificultad = pregunta.dificultad || "";
    if (dificultad) {
      cabecera.appendChild(crear("span", "chip chip-dificultad " + claseDificultad(dificultad), dificultad));
    }
    articulo.appendChild(cabecera);

    // Lectura o texto que acompaña a la pregunta (si lo trae)
    if (typeof pregunta.texto === "string" && pregunta.texto.trim() !== "") {
      articulo.appendChild(crear("div", "texto-lectura texto-lectura-repaso", pregunta.texto));
    }

    // Gráfica o figura (si la pregunta la necesita para entenderse)
    if (pregunta.visual) {
      articulo.appendChild(crearRecursoVisual(pregunta.visual));
    }

    // Enunciado y tabla (si la pregunta la necesita para entenderse)
    articulo.appendChild(crear("p", "item-pregunta", pregunta.pregunta));
    if (pregunta.tabla) {
      articulo.appendChild(crearTabla(pregunta.tabla));
    }

    // Respuesta del estudiante
    const lineaMala = crear("p", "item-respuesta mala");
    const marcaMala = crear("span", "marca", "✗");
    marcaMala.setAttribute("aria-hidden", "true");
    const textoMala = document.createElement("span");
    textoMala.append(
      crear("strong", "", "Tu respuesta: "),
      document.createTextNode(LETRAS[respuesta.elegida] + ") " + pregunta.opciones[respuesta.elegida])
    );
    lineaMala.append(marcaMala, textoMala);
    articulo.appendChild(lineaMala);

    // Respuesta correcta
    const lineaBuena = crear("p", "item-respuesta buena");
    const marcaBuena = crear("span", "marca", "✓");
    marcaBuena.setAttribute("aria-hidden", "true");
    const textoBuena = document.createElement("span");
    textoBuena.append(
      crear("strong", "", "Respuesta correcta: "),
      document.createTextNode(LETRAS[pregunta.correcta] + ") " + pregunta.opciones[pregunta.correcta])
    );
    lineaBuena.append(marcaBuena, textoBuena);
    articulo.appendChild(lineaBuena);

    // Explicación
    const explicacion = crear("p", "item-explicacion");
    explicacion.append(
      crear("strong", "", "Explicación: "),
      document.createTextNode(pregunta.explicacion)
    );
    articulo.appendChild(explicacion);

    return articulo;
  }

  function mostrarResultado() {
    const ronda = estado.ronda;
    if (!ronda) return;

    const total = ronda.cola.length;
    const falladas = falladasDeRonda(ronda);
    const aciertos = total - falladas.length;
    const porcentaje = Math.round((aciertos / total) * 100);
    const area = nombreArea(estado.areaId);
    const textos = mensajeResultado(porcentaje, ronda.origen, area);
    const esRepaso = ronda.origen === "repaso";

    el.resultadoEtiqueta.textContent = esRepaso ? "Resultado del repaso" : "Resultado de la práctica";
    el.resultadoContexto.textContent = textoContexto();
    el.resultadoPuntaje.textContent = aciertos + "/" + total;
    el.resultadoPorcentaje.textContent = porcentaje + " %";

    el.circuloPuntaje.style.setProperty("--valor", String(porcentaje));
    el.circuloPuntaje.className =
      "circulo-puntaje " + (porcentaje >= 70 ? "nivel-alto" : porcentaje >= 50 ? "nivel-medio" : "nivel-bajo");
    el.circuloPuntaje.setAttribute(
      "aria-label",
      "Puntaje: " + aciertos + " de " + total + " respuestas correctas, " + porcentaje + " por ciento"
    );

    el.resultadoTitulo.textContent = textos.titulo;
    el.resultadoMensaje.textContent = textos.mensaje;
    el.resultadoCorrectas.textContent = String(aciertos);
    el.resultadoPorRepasar.textContent = String(falladas.length);

    // Mejor puntaje: solo cuenta en prácticas completas (no en el repaso).
    // Se guarda por área para "Practicar todo" y por tema para cada tema.
    const esNuevoRecord = esRepaso ? false : guardarMejorPuntaje(aciertos, total, porcentaje);
    el.resultadoRecord.classList.toggle("oculto", !esNuevoRecord);
    mostrarMejorEnResultado();

    // Botón para repasar lo que falló en esta ronda
    el.btnRepasar.classList.toggle("oculto", falladas.length === 0);
    el.btnRepasar.textContent = esRepaso
      ? (falladas.length === 1 ? "Repasar la que sigue fallando" : "Repasar las que siguen fallando")
      : (falladas.length === 1 ? "Repasar la fallada" : "Repasar las falladas");

    const totalDelTemaOArea = indicesDeTema(estado.temaId).length;
    el.btnReiniciar.textContent =
      totalDelTemaOArea === 1
        ? "Intentar de nuevo esta pregunta"
        : "Intentar de nuevo las " + totalDelTemaOArea + " preguntas";

    // Sección de repaso
    el.tituloRepaso.classList.remove("titulo-repaso-bien");
    el.listaRepaso.replaceChildren();

    if (falladas.length === 0) {
      el.tituloRepaso.textContent = esRepaso ? "¡Repaso completado!" : "¡Sin preguntas falladas!";
      el.tituloRepaso.classList.add("titulo-repaso-bien");
      el.listaRepaso.appendChild(
        crear(
          "p",
          "mensaje-vacio",
          esRepaso
            ? "No fallaste ninguna pregunta en este repaso. Ya dominas las que antes se te dificultaban."
            : "No fallaste ninguna pregunta. ¡Sigue así!"
        )
      );
    } else {
      el.tituloRepaso.textContent = esRepaso ? "Preguntas que aún se te dificultan" : "Repaso de las falladas";
      falladas.forEach(function (respuesta) {
        el.listaRepaso.appendChild(crearItemRepaso(respuesta));
      });
    }
    el.seccionRepaso.classList.remove("oculto");

    // Mostrar la pantalla de resultado
    mostrarPantalla("resultado");
    el.resultadoTitulo.focus({ preventScroll: true });
  }

  // ---------- Mejor puntaje guardado en el dispositivo ----------
  // Se guarda un mejor puntaje por área ("practica-mejor:pais/prueba/area")
  // y otro por tema ("practica-mejor:pais/prueba/area/tema").

  function leerMejorPuntaje(clave) {
    try {
      let crudo = window.localStorage.getItem(clave);

      // La versión anterior de la app guardaba el mejor puntaje con otra
      // clave. Si existe, lo pasamos a la clave nueva para no perderlo.
      if (!crudo && clave === CLAVE_MEJOR_DEFECTO) {
        const anterior = window.localStorage.getItem(CLAVE_MEJOR_ANTERIOR);
        if (anterior) {
          crudo = anterior;
          try {
            window.localStorage.setItem(clave, anterior);
          } catch (error) {
            // Si no se puede guardar, al menos lo mostramos en esta visita.
          }
        }
      }

      if (!crudo) return null;
      const dato = JSON.parse(crudo);
      const valido =
        dato &&
        Number.isFinite(dato.aciertos) &&
        Number.isFinite(dato.total) &&
        dato.total > 0 &&
        Number.isFinite(dato.porcentaje);
      return valido ? dato : null;
    } catch (error) {
      return null;
    }
  }

  function claveMejorActual() {
    const base = PREFIJO_MEJOR + claveBanco(estado.paisId, estado.pruebaId, estado.areaId);
    return estado.temaId ? base + "/" + estado.temaId : base;
  }

  function guardarMejorPuntaje(aciertos, total, porcentaje) {
    const clave = claveMejorActual();
    const anterior = leerMejorPuntaje(clave);

    // Si es la primera vez y no acertó nada, no tiene sentido celebrar un récord
    if (!anterior && aciertos === 0) return false;

    const esMejor = !anterior || porcentaje > anterior.porcentaje;
    if (esMejor) {
      try {
        window.localStorage.setItem(
          clave,
          JSON.stringify({ aciertos: aciertos, total: total, porcentaje: porcentaje })
        );
      } catch (error) {
        // Si el navegador no permite guardar, la app sigue funcionando igual.
      }
    }
    return esMejor;
  }

  function mostrarMejorEnResultado() {
    const mejor = leerMejorPuntaje(claveMejorActual());
    if (!mejor) {
      el.resultadoMejor.textContent = "";
      el.resultadoMejor.classList.add("oculto");
      return;
    }
    const donde = estado.temaId ? "en este tema" : "en esta área";
    el.resultadoMejor.textContent =
      "Tu mejor puntaje " + donde + ": " + mejor.aciertos + " de " + mejor.total + " (" + mejor.porcentaje + " %)";
    el.resultadoMejor.classList.remove("oculto");
  }

  // ---------- Botón "Instalar en el celular" (Android / Chrome) ----------

  function prepararInstalacion() {
    const yaInstalada =
      window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;

    window.addEventListener("beforeinstallprompt", function (evento) {
      // Guardamos el aviso del navegador para mostrarlo cuando la persona quiera
      evento.preventDefault();
      eventoInstalacion = evento;
      if (!yaInstalada) el.btnInstalar.classList.remove("oculto");
    });

    el.btnInstalar.addEventListener("click", function () {
      if (!eventoInstalacion) {
        el.btnInstalar.classList.add("oculto");
        return;
      }
      const evento = eventoInstalacion;
      eventoInstalacion = null;
      el.btnInstalar.classList.add("oculto");
      try {
        const resultado = evento.prompt();
        // En algunas versiones de Chrome, prompt() devuelve una promesa que puede rechazarse
        if (resultado && typeof resultado.catch === "function") {
          resultado.catch(function () {});
        }
      } catch (error) {
        // Si el navegador no permite mostrar el aviso en ese momento, no pasa nada.
      }
      // Esperamos la decisión de la persona (instalar o cancelar) sin bloquear nada
      if (evento.userChoice && typeof evento.userChoice.then === "function") {
        evento.userChoice.catch(function () {});
      }
    });

    window.addEventListener("appinstalled", function () {
      eventoInstalacion = null;
      el.btnInstalar.classList.add("oculto");
    });
  }

  // ---------- Modo sin internet (service worker) ----------

  function registrarServiceWorker() {
    if (!("serviceWorker" in navigator)) return;

    const esLocal =
      window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";
    const esHttps = window.location.protocol === "https:";

    // El modo sin internet solo funciona en https o en localhost.
    // Si se abre el archivo con doble clic (file://), la app funciona,
    // pero no se guarda para usar sin conexión.
    if (!esHttps && !esLocal) return;

    window.addEventListener("load", function () {
      navigator.serviceWorker.register("./sw.js").catch(function (error) {
        console.warn("No se pudo activar el modo sin internet:", error);
      });
    });
  }

  // ---------- Ventana de carga e inicio de sesión ----------

  function leerSesion() {
    try {
      const guardado = JSON.parse(window.localStorage.getItem(CLAVE_SESION) || "null");
      if (guardado && typeof guardado.correo === "string" && guardado.correo.trim() !== "") {
        return { correo: guardado.correo.trim() };
      }
    } catch (error) {
      // Si el navegador no permite leer, se pedirá iniciar sesión de nuevo.
    }
    return null;
  }

  function guardarSesion(correo) {
    sesionActual = { correo: correo };
    try {
      window.localStorage.setItem(CLAVE_SESION, JSON.stringify({ correo: correo }));
    } catch (error) {
      // Sin almacenamiento, la sesión dura solo mientras la app está abierta.
    }
  }

  function borrarSesion() {
    sesionActual = null;
    try {
      window.localStorage.removeItem(CLAVE_SESION);
    } catch (error) {
      // Nada que borrar.
    }
  }

  function actualizarSesionPie() {
    const activa = !!sesionActual;
    el.sesionPie.classList.toggle("oculto", !activa);
    el.sesionCorreo.textContent = activa ? sesionActual.correo : "";
  }

  function mostrarErrorLogin(mensaje, campo) {
    el.loginError.textContent = mensaje;
    el.loginError.classList.toggle("oculto", !mensaje);
    el.loginCorreo.classList.toggle("campo-error", campo === "correo");
    el.loginClave.classList.toggle("campo-error", campo === "clave");
    el.loginCorreo.setAttribute("aria-invalid", campo === "correo" ? "true" : "false");
    el.loginClave.setAttribute("aria-invalid", campo === "clave" ? "true" : "false");
  }

  function limpiarErrorLogin() {
    mostrarErrorLogin("", null);
  }

  function credencialesValidas(correo, clave) {
    return (
      correo.trim().toLowerCase() === CREDENCIALES.correo.toLowerCase() &&
      clave.trim() === CREDENCIALES.clave
    );
  }

  function irALogin() {
    limpiarErrorLogin();
    el.loginClave.value = "";
    actualizarSesionPie();
    mostrarPantalla("login");
    enfocar("titulo-login");
  }

  function alEnviarLogin(evento) {
    if (evento) evento.preventDefault();
    const correo = el.loginCorreo.value.trim();
    const clave = el.loginClave.value.trim();

    if (!correo && !clave) {
      mostrarErrorLogin("Escribe tu correo y tu contraseña.", "correo");
      enfocar("login-correo");
      return;
    }
    if (!correo) {
      mostrarErrorLogin("Escribe tu correo.", "correo");
      enfocar("login-correo");
      return;
    }
    if (!clave) {
      mostrarErrorLogin("Escribe tu contraseña.", "clave");
      enfocar("login-clave");
      return;
    }
    if (!credencialesValidas(correo, clave)) {
      mostrarErrorLogin("Correo o contraseña incorrectos. Revisa los datos e inténtalo de nuevo.", "clave");
      el.loginClave.focus();
      el.loginClave.select();
      return;
    }

    guardarSesion(CREDENCIALES.correo);
    limpiarErrorLogin();
    el.loginClave.value = "";
    estado = estadoVacio();
    actualizarSesionPie();
    mostrarPantalla("inicio");
    enfocar("btn-empezar");
  }

  function cerrarSesion() {
    borrarSesion();
    estado = estadoVacio();
    irALogin();
  }

  function conectarEventosSesion() {
    el.formLogin.addEventListener("submit", alEnviarLogin);
    [el.loginCorreo, el.loginClave].forEach(function (campo) {
      campo.addEventListener("input", function () {
        if (!el.loginError.classList.contains("oculto")) limpiarErrorLogin();
      });
    });
    el.btnCerrarSesion.addEventListener("click", cerrarSesion);
  }

  function finalizarCarga() {
    document.body.classList.remove("con-carga");
    el.pantallaCarga.classList.add("carga-saliendo");
    window.setTimeout(function () {
      el.pantallaCarga.classList.add("oculto");
      el.pantallaCarga.classList.remove("carga-saliendo");
      el.pantallaCarga.setAttribute("aria-hidden", "true");
      sesionActual = leerSesion();
      actualizarSesionPie();
      if (sesionActual) {
        estado = estadoVacio();
        mostrarPantalla("inicio");
      } else {
        irALogin();
      }
    }, PREFIERE_MENOS_MOVIMIENTO ? 0 : DURACION_SALIDA_CARGA);
  }

  function iniciarCarga() {
    document.body.classList.add("con-carga");
    el.pantallaCarga.classList.remove("oculto", "carga-saliendo");
    el.pantallaCarga.removeAttribute("aria-hidden");
    window.setTimeout(finalizarCarga, DURACION_CARGA);
  }

  // ---------- Conectar botones y eventos ----------

  function conectarEventos() {
    // Inicio y navegación entre pasos
    el.btnEmpezar.addEventListener("click", irAPaises);
    el.btnAtrasPaises.addEventListener("click", irAInicio);
    el.btnAtrasPruebas.addEventListener("click", irAPaises);
    el.btnAtrasAreas.addEventListener("click", irAPruebas);
    el.btnAtrasTemas.addEventListener("click", irAAreas);
    el.btnAtrasResultado.addEventListener("click", irATemas);
    el.btnInicio.addEventListener("click", irAInicio);

    // Práctica
    el.btnComprobar.addEventListener("click", function () {
      const ronda = estado.ronda;
      if (!ronda) return;
      if (ronda.comprobada) siguientePregunta();
      else comprobarRespuesta();
    });

    el.btnSalir.addEventListener("click", function () {
      const ronda = estado.ronda;
      if (!ronda) {
        irATemas();
        return;
      }

      const respondidas = ronda.respuestas.length;
      const sinTerminar =
        respondidas < ronda.cola.length && (respondidas > 0 || ronda.seleccion !== null);

      if (sinTerminar) {
        const salir = window.confirm(
          "¿Quieres salir de la práctica? Se perderá el avance de esta ronda."
        );
        if (!salir) return;
      }
      irATemas();
    });

    el.btnRepasar.addEventListener("click", function () {
      const ronda = estado.ronda;
      if (!ronda) return;

      const falladas = falladasDeRonda(ronda).map(function (r) {
        return r.indice;
      });

      if (falladas.length === 0) return;
      iniciarRonda(falladas, "repaso");
    });

    el.btnReiniciar.addEventListener("click", function () {
      const cola = indicesDeTema(estado.temaId);
      if (cola.length === 0) return;
      iniciarRonda(cola, "completa");
    });
  }

  // ---------- Arranque de la app ----------

  function iniciar() {
    const problemas = validarTodo();

    if (problemas.length > 0) {
      mostrarAviso("No se puede iniciar la práctica. Revisa estos detalles:", problemas);
    } else if (!hayPreguntasDisponibles()) {
      mostrarAviso("Todavía no hay preguntas disponibles.", [
        "Agrega al menos una pregunta en preguntas.js para que alguna opción se pueda abrir."
      ]);
    } else {
      conectarEventos();
    }

    conectarEventosSesion();
    prepararInstalacion();
    registrarServiceWorker();
    iniciarCarga();
  }

  iniciar();
})();
