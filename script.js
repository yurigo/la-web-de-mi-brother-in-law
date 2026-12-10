// =========================================================
// Persianas Paco — JavaScript compartido por las 3 páginas
// =========================================================

// CAMBIA ESTO: número real con prefijo de país, sin espacios ni "+"
const TELEFONO = "34600000000";

// Pone el teléfono en todos los enlaces que lo necesitan,
// así solo hay que cambiarlo en un sitio (la línea de arriba).
document.querySelectorAll("[data-tel]").forEach(enlace => {
  enlace.href = "tel:+" + TELEFONO;
});
document.querySelectorAll("[data-whatsapp]").forEach(enlace => {
  enlace.href = "https://wa.me/" + TELEFONO;
});
document.querySelectorAll("[data-tel-texto]").forEach(span => {
  // 34600000000 -> 600 00 00 00
  const n = TELEFONO.replace(/^34/, "");
  span.textContent = n.replace(/(\d{3})(\d{2})(\d{2})(\d{2})/, "$1 $2 $3 $4");
});

// Año del pie
document.querySelectorAll(".anio").forEach(el => {
  el.textContent = new Date().getFullYear();
});

// ---------- Portada: persiana que sube y baja ----------
const persiana = document.getElementById("persiana");
const regulador = document.getElementById("regulador");
if (persiana && regulador) {
  regulador.addEventListener("input", () => {
    persiana.style.height = regulador.value + "%";
  });
}

// ---------- Toldo que se extiende ----------
const botonToldo = document.getElementById("boton-toldo");
const terraza = document.getElementById("terraza");
if (botonToldo && terraza) {
  botonToldo.addEventListener("click", () => {
    const extendido = terraza.classList.toggle("extendido");
    botonToldo.setAttribute("aria-pressed", extendido);
    botonToldo.textContent = extendido ? "Recoger el toldo" : "Extender el toldo";
  });
}

// ---------- Formulario de contacto (issue #11) ----------
const formulario = document.getElementById("formulario");
if (formulario) {
  const nombre = document.getElementById("nombre");
  const servicio = document.getElementById("servicio");
  const mensaje = document.getElementById("mensaje");

  // Si venimos de productos.html?servicio=Toldos, dejamos el servicio elegido
  const elegido = new URLSearchParams(location.search).get("servicio");
  if (elegido) {
    const opcion = [...servicio.options].find(o => o.value === elegido);
    if (opcion) servicio.value = elegido;
  }
  const producto = new URLSearchParams(location.search).get("producto");
  if (producto && !mensaje.value) {
    mensaje.value = "Me interesa: " + producto + ". ";
  }

  // Muestra (o borra) el error debajo de un campo
  function marcarError(campo, texto) {
    const error = document.getElementById(campo.id + "-error");
    error.textContent = texto;
    campo.setAttribute("aria-invalid", texto ? "true" : "false");
  }

  formulario.addEventListener("submit", evento => {
    evento.preventDefault();

    const textoNombre = nombre.value.trim();
    const textoMensaje = mensaje.value.trim();

    marcarError(nombre, textoNombre ? "" : "Escribe tu nombre para que Paco sepa quién eres.");
    marcarError(mensaje, textoMensaje ? "" : "Cuéntanos qué necesitas: qué ventana, qué medida o qué se ha roto.");

    if (!textoNombre) { nombre.focus(); return; }
    if (!textoMensaje) { mensaje.focus(); return; }

    const texto =
      "Hola Paco, soy " + textoNombre + ".\n" +
      "Me interesa: " + servicio.value + ".\n" +
      textoMensaje;

    const url = "https://wa.me/" + TELEFONO + "?text=" + encodeURIComponent(texto);

    // Si el navegador bloquea la pestaña nueva, abrimos WhatsApp en la misma
    const ventana = window.open(url, "_blank");
    if (!ventana) location.href = url;
  });
}

// ---------- Productos: filtro por categoría (issue #12) ----------
const filtros = document.querySelectorAll(".filtros button");
filtros.forEach(boton => {
  boton.addEventListener("click", () => {
    const categoria = boton.dataset.filtro;

    filtros.forEach(b => b.setAttribute("aria-pressed", b === boton));

    document.querySelectorAll(".categoria").forEach(seccion => {
      seccion.hidden = categoria !== "todos" && seccion.id !== categoria;
    });
  });
});
