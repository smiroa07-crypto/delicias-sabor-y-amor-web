
import { useState, useEffect } from "react";
import "./App.css";

// ==========================================
// 1. IMPORTAR COMPONENTES
// ==========================================

import Header from "./components/Header";
import Hero from "./components/Hero";
import Categorias from "./components/Categorias";
import Beneficios from "./components/Beneficios";
import ProductosAPI from "./components/ProductosAPI";
import Carrito from "./components/Carrito";
import FormularioCliente from "./components/FormularioCliente";
import Historia from "./components/Historia";
import Footer from "./components/Footer";

// ==========================================
// 2. CONFIGURACIÓN DEL BACKEND
// ==========================================

// Desarrollo local: http://localhost:3000
// Producción: servidor publicado en Render

const API_BASE_URL = (
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV
    ? "http://localhost:3000"
    : "https://delicias-sabor-y-amor-api.onrender.com")
).replace(/\/+$/, "");

// ==========================================
// 3. DATOS DE LAS CATEGORÍAS
// ==========================================

const categorias = [
  {
    nombre: "Tortas",
    imagen:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85",
  },
  {
    nombre: "Postres",
    imagen:
      "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=900&q=85",
  },
  {
    nombre: "Cupcakes",
    imagen:
      "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=900&q=85",
  },
  {
    nombre: "Galletas",
    imagen:
      "https://www.harvardsweetboutique.com/cdn/shop/products/CustomCookies_HeartDouble.jpg?v=1601404298",
  },
  {
    nombre: "Especiales",
    imagen:
      "https://www.hanphotostudiodubai.com/images/home/bb1.webp",
  },
];

// ==========================================
// 4. FORMATEAR PRECIOS
// ==========================================

function formatoPrecio(precio) {
  return Number(precio).toLocaleString("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  });
}

// ==========================================
// 5. COMPONENTE PRINCIPAL
// ==========================================

function App() {

  // ==========================================
  // 5.1. ESTADOS DE REACT
  // ==========================================

  const [categoriaActiva, setCategoriaActiva] = useState(0);
  const [carrito, setCarrito] = useState([]);

  // Productos provenientes de MySQL.

  const [productosAPI, setProductosAPI] = useState([]);
  const [cargandoAPI, setCargandoAPI] = useState(true);
  const [errorAPI, setErrorAPI] = useState("");

  // Datos que se escriben en el formulario.

  const [datosCliente, setDatosCliente] = useState({
    nombre: "",
    telefono: "",
    correo: "",
    direccion: "",
    observaciones: "",
  });

  // Copia de los datos del cliente registrado.

  const [datosClienteRegistrados, setDatosClienteRegistrados] =
    useState(null);

  const [datosRegistrados, setDatosRegistrados] = useState(false);
  const [clienteId, setClienteId] = useState(null);
  const [mensajeCliente, setMensajeCliente] = useState("");
  const [guardandoCliente, setGuardandoCliente] = useState(false);

  // ==========================================
  // 5.2. CARGAR PRODUCTOS DESDE MYSQL
  // ==========================================

  useEffect(() => {
    async function cargarProductos() {
      try {
        setCargandoAPI(true);
        setErrorAPI("");

        const respuesta = await fetch(
          `${API_BASE_URL}/api/productos`
        );

        if (!respuesta.ok) {
          throw new Error("No se pudieron obtener los productos");
        }

        const datos = await respuesta.json();

        setProductosAPI(datos);

        console.log("Productos recibidos desde MySQL:", datos);

      } catch (error) {
        console.error("Error al cargar productos:", error);
        setErrorAPI(error.message);

      } finally {
        setCargandoAPI(false);
      }
    }

    cargarProductos();
  }, []);

  // ==========================================
  // 5.3. NAVEGACIÓN DE CATEGORÍAS
  // ==========================================

  function cambiarCategoria(direccion) {
    setCategoriaActiva((actual) => {
      return (
        (actual + direccion + categorias.length) %
        categorias.length
      );
    });
  }

  // ==========================================
  // 5.4. FUNCIONES DEL CARRITO
  // ==========================================

  function agregarAlCarrito(producto) {
    setCarrito((actual) => {
      const existe = actual.find(
        (item) => item.id === producto.id
      );

      if (existe) {
        return actual.map((item) =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        );
      }

      return [...actual, { ...producto, cantidad: 1 }];
    });
  }

  function cambiarCantidad(id, cambio) {
    setCarrito((actual) =>
      actual
        .map((producto) =>
          producto.id === id
            ? {
                ...producto,
                cantidad: producto.cantidad + cambio,
              }
            : producto
        )
        .filter((producto) => producto.cantidad > 0)
    );
  }

  function eliminarDelCarrito(id) {
    setCarrito((actual) =>
      actual.filter((producto) => producto.id !== id)
    );
  }

  // ==========================================
  // 5.5. REGISTRO DE CLIENTES
  // ==========================================

  function actualizarDatosCliente(nuevosDatos) {
    setDatosCliente(nuevosDatos);
    setDatosClienteRegistrados(null);
    setDatosRegistrados(false);
    setClienteId(null);
    setMensajeCliente("");
  }

  async function registrarDatosCliente(e) {
    e.preventDefault();

    // Conservamos una copia de los datos antes de limpiar el formulario.

    const clienteARegistrar = { ...datosCliente };

    try {
      setGuardandoCliente(true);
      setDatosRegistrados(false);
      setClienteId(null);
      setMensajeCliente("Registrando cliente...");

      const respuesta = await fetch(
        `${API_BASE_URL}/api/clientes`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            nombre: clienteARegistrar.nombre,
            telefono: clienteARegistrar.telefono,
            correo: clienteARegistrar.correo,
            direccion: clienteARegistrar.direccion,
          }),
        }
      );

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(
          resultado.mensaje || "No se pudo registrar el cliente"
        );
      }

      // Guardamos los datos registrados para utilizarlos en el pedido.

      setDatosClienteRegistrados(clienteARegistrar);
      setDatosRegistrados(true);
      setClienteId(resultado.id);

      // Limpiamos visualmente los campos del formulario.

      setDatosCliente({
        nombre: "",
        telefono: "",
        correo: "",
        direccion: "",
        observaciones: "",
      });

      setMensajeCliente("¡Cliente registrado correctamente!");

      console.log("Cliente guardado en MySQL:", resultado);

    } catch (error) {
      setDatosRegistrados(false);
      setDatosClienteRegistrados(null);
      setClienteId(null);
      setMensajeCliente(error.message);

      console.error("Error al registrar cliente:", error);

    } finally {
      setGuardandoCliente(false);
    }
  }

  // ==========================================
  // 5.6. CÁLCULOS DEL CARRITO
  // ==========================================

  const cantidadTotal = carrito.reduce(
    (total, producto) => total + producto.cantidad,
    0
  );

  const precioTotal = carrito.reduce(
    (total, producto) =>
      total + Number(producto.precio) * producto.cantidad,
    0
  );

  // ==========================================
  // 5.7. PREPARAR PEDIDO PARA WHATSAPP
  // ==========================================

  async function pedirPorWhatsApp() {
    if (carrito.length === 0) {
      alert("Agrega al menos un producto antes de hacer tu pedido.");
      return;
    }

    if (
      !datosRegistrados ||
      !clienteId ||
      !datosClienteRegistrados
    ) {
      alert("Primero completa y registra tus datos antes de hacer el pedido.");
      return;
    }

    try {
      const respuesta = await fetch(
        `${API_BASE_URL}/api/pedidos`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            cliente_id: clienteId,
            total: precioTotal,
            productos: carrito.map((producto) => ({
              producto_id: producto.id,
              cantidad: producto.cantidad,
              precio_unitario: Number(producto.precio),
            })),
          }),
        }
      );

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(
          resultado.mensaje || "No se pudo registrar el pedido."
        );
      }

      const detalle = carrito
        .map(
          (producto) =>
            `- ${producto.nombre} | Cantidad: ${
              producto.cantidad
            } | Subtotal: ${formatoPrecio(
              producto.precio * producto.cantidad
            )}`
        )
        .join("\n");

      const cliente = datosClienteRegistrados;

      const mensaje = `Hola, Delicias Sabor y Amor. Quiero realizar este pedido:

PEDIDO N.º ${resultado.pedido_id}

DATOS DEL CLIENTE
Nombre: ${cliente.nombre}
Teléfono: ${cliente.telefono}
Correo: ${cliente.correo}
Dirección: ${cliente.direccion}
Observaciones: ${cliente.observaciones || "Ninguna"}

PRODUCTOS
${detalle}

TOTAL: ${formatoPrecio(precioTotal)}`;

      const numeroWhatsApp = "573028173356";

      window.open(
        `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`,
        "_blank",
        "noopener,noreferrer"
      );

    } catch (error) {
      console.error("Error al registrar el pedido:", error);
      alert(error.message);
    }
  }

  // ==========================================
  // 6. ESTRUCTURA VISUAL DE LA PÁGINA
  // ==========================================

  return (
    <div className="sitio">

      {/* 6.1. ENCABEZADO */}

      <Header cantidadTotal={cantidadTotal} />

      <main>

        {/* 6.2. PORTADA */}

        <Hero />

        {/* 6.3. CATEGORÍAS */}

        <Categorias
          categorias={categorias}
          categoriaActiva={categoriaActiva}
          cambiarCategoria={cambiarCategoria}
          setCategoriaActiva={setCategoriaActiva}
        />

        {/* 6.4. BENEFICIOS */}

        <Beneficios />

        {/* 6.5. CATÁLOGO DESDE MYSQL */}

        <ProductosAPI
          productos={productosAPI}
          cargando={cargandoAPI}
          error={errorAPI}
          categoriaActiva={categorias[categoriaActiva].nombre}
          agregarAlCarrito={agregarAlCarrito}
        />

        {/* 6.6. CARRITO DE COMPRAS */}

        <Carrito
          carrito={carrito}
          cantidadTotal={cantidadTotal}
          precioTotal={precioTotal}
          cambiarCantidad={cambiarCantidad}
          eliminarDelCarrito={eliminarDelCarrito}
          formatoPrecio={formatoPrecio}
          pedirPorWhatsApp={pedirPorWhatsApp}
        />

        {/* 6.7. FORMULARIO DEL CLIENTE */}

        <FormularioCliente
          datosCliente={datosCliente}
          actualizarDatosCliente={actualizarDatosCliente}
          registrarDatosCliente={registrarDatosCliente}
          mensajeCliente={mensajeCliente}
          guardandoCliente={guardandoCliente}
          datosRegistrados={datosRegistrados}
        />

        {/* 6.8. HISTORIA */}

        <Historia />

      </main>

      {/* 6.9. PIE DE PÁGINA */}

      <Footer />

    </div>
  );
}

export default App;
