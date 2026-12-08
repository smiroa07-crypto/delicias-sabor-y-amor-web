
// ===================================
// DELICIAS SABOR Y AMOR
// Funciones de la página
// ===================================

// Cambia este número por el WhatsApp real de tu negocio.
const TELEFONO = "573001234567";

// ===================================
// MENÚ DE NAVEGACIÓN
// ===================================

const menuToggle = document.getElementById("menuToggle");
const menu = document.getElementById("menu");

menuToggle.addEventListener("click", () => {
  const abierto = menu.classList.toggle("abierto");

  menuToggle.setAttribute("aria-expanded", abierto);
  menuToggle.textContent = abierto ? "×" : "☰";
});

menu.querySelectorAll("a").forEach(enlace => {
  enlace.addEventListener("click", () => {
    menu.classList.remove("abierto");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";

    menu.querySelectorAll("a").forEach(item => {
      item.classList.remove("activo");
    });

    enlace.classList.add("activo");
  });
});

// ===================================
// MENSAJES FLOTANTES
// ===================================

const mensaje = document.getElementById("mensaje");
let temporizadorMensaje;

function mostrarMensaje(texto) {
  mensaje.textContent = texto;
  mensaje.classList.add("mostrar");

  clearTimeout(temporizadorMensaje);

  temporizadorMensaje = setTimeout(() => {
    mensaje.classList.remove("mostrar");
  }, 2500);
}

// ===================================
// BUSCADOR Y FILTROS DE PRODUCTOS
// ===================================

const busqueda = document.getElementById("busqueda");

const productos = [
  ...document.querySelectorAll(".producto")
];

const filtros = [
  ...document.querySelectorAll(".filtro")
];

let categoriaActual = "Todos";

function filtrarProductos() {
  const texto = busqueda.value
    .trim()
    .toLocaleLowerCase("es");

  let encontrados = 0;

  productos.forEach(producto => {
    const nombre = producto.dataset.nombre
      .toLocaleLowerCase("es");

    const categoria = producto.dataset.categoria;

    const coincideNombre = nombre.includes(texto);

    const coincideCategoria =
      categoriaActual === "Todos" ||
      categoria === categoriaActual;

    const visible = coincideNombre && coincideCategoria;

    producto.hidden = !visible;

    if (visible) {
      encontrados++;
    }
  });

  document.getElementById("sinResultados").hidden =
    encontrados !== 0;
}

busqueda.addEventListener("input", filtrarProductos);

filtros.forEach(filtro => {
  filtro.addEventListener("click", () => {
    categoriaActual = filtro.dataset.filtro;

    filtros.forEach(item => {
      item.classList.toggle("activo", item === filtro);
    });

    filtrarProductos();
  });
});

// ===================================
// CARRITO DE COMPRAS
// ===================================

let carrito = [];

const contador = document.getElementById("contador");

function actualizarCarrito() {
  contador.textContent = carrito.length;
}

function agregarAlCarrito(nombre) {
  carrito.push(nombre);

  actualizarCarrito();

  mostrarMensaje(`¡${nombre} se agregó al carrito!`);
}

document.querySelectorAll(".agregar").forEach(boton => {
  boton.addEventListener("click", () => {
    agregarAlCarrito(boton.dataset.producto);
  });
});

document.getElementById("carritoBtn").addEventListener("click", () => {
  if (carrito.length === 0) {
    mostrarMensaje(
      "Tu carrito está vacío. ¡Elige algo delicioso!"
    );

    return;
  }

  const resumen = carrito
    .map((producto, indice) => `${indice + 1}. ${producto}`)
    .join("\n");

  const texto =
    `Hola, quiero consultar por este pedido:\n${resumen}\n` +
    "¿Me confirman disponibilidad y precio final?";

  const confirmar = window.confirm(
    `Tu carrito contiene ${carrito.length} producto(s):\n\n` +
    `${resumen}\n\n¿Quieres consultar por WhatsApp?`
  );

  if (confirmar) {
    const url =
      `https://wa.me/${TELEFONO}?text=${encodeURIComponent(texto)}`;

    window.open(url, "_blank", "noopener,noreferrer");
  }
});

// ===================================
// DETALLES DE PRODUCTOS
// ===================================

const ventanaDetalles =
  document.getElementById("ventanaDetalles");

const nombreDetalle =
  document.getElementById("nombreDetalle");

const consultarProducto =
  document.getElementById("consultarProducto");

document.querySelectorAll(".detalles").forEach(boton => {
  boton.addEventListener("click", () => {
    const nombre = boton.dataset.producto;

    nombreDetalle.textContent = nombre;

    const texto =
      `Hola, quiero más información sobre ${nombre}.`;

    consultarProducto.href =
      `https://wa.me/${TELEFONO}?text=${encodeURIComponent(texto)}`;

    ventanaDetalles.showModal();
  });
});

document.getElementById("cerrarVentana")
  .addEventListener("click", () => {
    ventanaDetalles.close();
  });

ventanaDetalles.addEventListener("click", evento => {
  if (evento.target === ventanaDetalles) {
    ventanaDetalles.close();
  }
});

// ===================================
// BOTÓN DE BÚSQUEDA DEL ENCABEZADO
// ===================================

document.getElementById("buscarBtn").addEventListener("click", () => {
  document.getElementById("productos").scrollIntoView({
    behavior: "smooth"
  });

  setTimeout(() => busqueda.focus(), 400);
});

// ===================================
// ENLACE DE WHATSAPP
// ===================================

document.getElementById("enlaceWhatsApp").href =
  `https://wa.me/${TELEFONO}`;

// ===================================
// CARRUSEL 3D DE CATEGORÍAS
// ===================================

const escenario3D = document.getElementById("escenario3D");

const anterior3D = document.getElementById("anterior3D");

const siguiente3D = document.getElementById("siguiente3D");

const puntos3D = document.getElementById("puntos3D");

const tarjetas3D = [
  ...escenario3D.querySelectorAll(".tarjeta-3d")
];

let indice3D = 0;

const posiciones3D = [
  "pos-lejana-izquierda",
  "pos-izquierda",
  "pos-centro",
  "pos-derecha",
  "pos-lejana-derecha"
];

// Crear puntos indicadores debajo del carrusel.
function crearPuntos3D() {
  puntos3D.innerHTML = "";

  tarjetas3D.forEach((tarjeta, indice) => {
    const punto = document.createElement("button");

    punto.type = "button";
    punto.className = "punto-3d";

    punto.setAttribute(
      "aria-label",
      `Mostrar categoría ${indice + 1}`
    );

    punto.addEventListener("click", () => {
      indice3D = indice;
      actualizarCarrusel3D();
    });

    puntos3D.appendChild(punto);
  });
}

// Calcular la posición de cada tarjeta.
function actualizarCarrusel3D() {
  const total = tarjetas3D.length;

  tarjetas3D.forEach((tarjeta, indice) => {
    tarjeta.classList.remove(...posiciones3D);

    // Distancia circular respecto a la tarjeta central.
    let distancia = (indice - indice3D + total) % total;

    if (distancia > total / 2) {
      distancia -= total;
    }

    let posicion;

    if (distancia === 0) {
      posicion = "pos-centro";
    } else if (distancia === -1) {
      posicion = "pos-izquierda";
    } else if (distancia === 1) {
      posicion = "pos-derecha";
    } else if (distancia < 0) {
      posicion = "pos-lejana-izquierda";
    } else {
      posicion = "pos-lejana-derecha";
    }

    tarjeta.classList.add(posicion);

    tarjeta.setAttribute(
      "aria-current",
      distancia === 0 ? "true" : "false"
    );
  });

  // Actualizar los puntos indicadores.
  [...puntos3D.children].forEach((punto, indice) => {
    punto.classList.toggle("activo", indice === indice3D);

    if (indice === indice3D) {
      punto.setAttribute("aria-current", "true");
    } else {
      punto.removeAttribute("aria-current");
    }
  });
}

// Avanzar a la siguiente tarjeta.
siguiente3D.addEventListener("click", () => {
  indice3D = (indice3D + 1) % tarjetas3D.length;

  actualizarCarrusel3D();
});

// Retroceder a la tarjeta anterior.
anterior3D.addEventListener("click", () => {
  indice3D =
    (indice3D - 1 + tarjetas3D.length) % tarjetas3D.length;

  actualizarCarrusel3D();
});

// Navegar con las flechas del teclado.
escenario3D.addEventListener("keydown", evento => {
  if (evento.key === "ArrowRight") {
    indice3D = (indice3D + 1) % tarjetas3D.length;

    actualizarCarrusel3D();
  }

  if (evento.key === "ArrowLeft") {
    indice3D =
      (indice3D - 1 + tarjetas3D.length) % tarjetas3D.length;

    actualizarCarrusel3D();
  }
});

// Deslizar el carrusel en celulares.
let inicioX3D = 0;
let inicioY3D = 0;

escenario3D.addEventListener("touchstart", evento => {
  inicioX3D = evento.changedTouches[0].clientX;
  inicioY3D = evento.changedTouches[0].clientY;
}, { passive: true });

escenario3D.addEventListener("touchend", evento => {
  const finalX = evento.changedTouches[0].clientX;
  const finalY = evento.changedTouches[0].clientY;

  const diferenciaX = finalX - inicioX3D;
  const diferenciaY = finalY - inicioY3D;

  // Ignorar movimientos verticales o demasiado cortos.
  if (
    Math.abs(diferenciaX) < 40 ||
    Math.abs(diferenciaX) < Math.abs(diferenciaY)
  ) {
    return;
  }

  if (diferenciaX < 0) {
    indice3D = (indice3D + 1) % tarjetas3D.length;
  } else {
    indice3D =
      (indice3D - 1 + tarjetas3D.length) % tarjetas3D.length;
  }

  actualizarCarrusel3D();
}, { passive: true });

// Al hacer clic en una categoría, mostrar sus productos.
tarjetas3D.forEach(tarjeta => {
  tarjeta.addEventListener("click", () => {
    categoriaActual = tarjeta.dataset.categoria;

    filtros.forEach(filtro => {
      filtro.classList.toggle(
        "activo",
        filtro.dataset.filtro === categoriaActual
      );
    });

    filtrarProductos();
  });
});

// Inicializar la página.
crearPuntos3D();
actualizarCarrusel3D();
actualizarCarrito();

