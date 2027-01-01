/* ============================================================
   PreparaT
   sw.js = "memoria sin internet" (service worker).

   La primera vez que se abre la app con internet, este archivo
   guarda una copia de todos los archivos en el dispositivo.
   Después, la app se abre sin conexión usando esa copia.

   IMPORTANTE:
   Cada vez que cambies las preguntas, el catálogo o cualquier
   archivo de la app, sube el número de VERSION (por ejemplo de
   preparat-v13 a preparat-v14). Así los celulares descargan la
   versión nueva.
   ============================================================ */

const VERSION = "preparat-v14";

const ARCHIVOS = [
  "./",
  "./index.html",
  "./estilos.css",
  "./datos.js",
  "./preguntas.js",
  "./videos.js",
  "./app.js",
  "./manifest.json",
  "./logo.svg",
  "./iconos/icon-redondo-192.png",
  "./iconos/icon-redondo-512.png",
  "./iconos/icon-512.png",
  "./iconos/apple-touch-icon.png"
];

// 1. Al instalarse: guardar todos los archivos en la memoria del dispositivo
self.addEventListener("install", function (evento) {
  evento.waitUntil(
    caches
      .open(VERSION)
      .then(function (cache) {
        // cache: "reload" obliga a bajar los archivos frescos del servidor
        // y no reutilizar copias viejas del caché del navegador.
        return cache.addAll(
          ARCHIVOS.map(function (archivo) {
            return new Request(archivo, { cache: "reload" });
          })
        );
      })
      .then(function () {
        return self.skipWaiting();
      })
  );
});

// 2. Al activarse: borrar copias viejas de versiones anteriores
self.addEventListener("activate", function (evento) {
  evento.waitUntil(
    caches
      .keys()
      .then(function (claves) {
        return Promise.all(
          claves
            .filter(function (clave) {
              return clave !== VERSION;
            })
            .map(function (clave) {
              return caches.delete(clave);
            })
        );
      })
      .then(function () {
        // Por si una versión anterior guardó sw.js en la caché, lo quitamos:
        // así el navegador siempre puede descargar el sw.js nuevo.
        return caches.open(VERSION).then(function (cache) {
          return cache.delete(new URL("./sw.js", self.registration.scope).href);
        });
      })
      .then(function () {
        return self.clients.claim();
      })
  );
});

// 3. Cuando la app pide un archivo: entregar la copia guardada
//    y, si no está, buscarlo en internet y guardarlo.
self.addEventListener("fetch", function (evento) {
  if (evento.request.method !== "GET") return;

  const peticion = evento.request;
  const url = new URL(peticion.url);

  // Solo nos encargamos de los archivos de nuestra propia app
  if (url.origin !== self.location.origin) return;

  // El archivo sw.js NUNCA se guarda en la caché: el navegador debe
  // poder descargarlo siempre para revisar si hay una versión nueva.
  if (url.pathname === new URL("./sw.js", self.registration.scope).pathname) return;

  evento.respondWith(
    caches.match(peticion).then(function (guardada) {
      if (guardada) return guardada;

      return fetch(peticion)
        .then(function (respuesta) {
          if (respuesta && respuesta.status === 200 && respuesta.type === "basic") {
            const copia = respuesta.clone();
            caches.open(VERSION).then(function (cache) {
              cache.put(peticion, copia);
            });
          }
          return respuesta;
        })
        .catch(function () {
          // Si no hay internet y se pidió una página, responder con la app
          if (peticion.mode === "navigate") {
            return caches.match("./index.html");
          }
          return Response.error();
        });
    })
  );
});
