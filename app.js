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

  // ---------- Partes de la página que vamos a usar ----------

  const pantallas = {
    inicio: $("pantalla-inicio"),
    paises: $("pantalla-paises"),
    pruebas: $("pantalla-pruebas"),
    areas: $("pantalla-areas"),
    temas: $("pantalla-temas"),
    practica: $("pantalla-practica"),
    resultado: $("pantalla-resultado")
  };

  const el = {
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
    etiquetaTema: $("etiqueta-tema"),
    etiquetaDificultad: $("etiqueta-dificultad"),
    contenedorTexto: $("contenedor-texto"),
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
      el.ayudaTemas.textContent = "Elige un tema para responder solo sus preguntas, o «Practicar todo» para responder todas las preguntas del área.";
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

      el.listaTemas.appendChild(
        crearTarjetaOpcion({
          id: tema.id,
          sigla: String(i + 1),
          nombre: tema.nombre || tema.id,
          detalle: detalle,
          disponible: disponible,
          alElegir: function () { elegirTema(tema.id); }
        })
      );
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

    prepararInstalacion();
    registrarServiceWorker();
  }

  iniciar();
})();
