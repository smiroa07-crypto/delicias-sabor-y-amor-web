
const express = require("express");
const cors = require("cors");
const db = require("./config/db");

const app = express();
const PORT = process.env.PORT || 3000;

// ==========================================
// 1. MIDDLEWARES
// ==========================================

app.use(cors());
app.use(express.json());

// ==========================================
// 2. RUTAS PRINCIPALES
// ==========================================

// Comprobar que el servidor funciona.
app.get("/", (req, res) => {
  res.send("¡Servidor de Delicias funcionando correctamente!");
});

// Comprobar el estado de la API.
app.get("/api/estado", (req, res) => {
  res.json({
    mensaje: "API de Delicias funcionando correctamente",
    estado: "Conectada",
    proyecto: "Delicias - Sabor y Amor"
  });
});

// ==========================================
// 3. CRUD DE PRODUCTOS
// ==========================================

// READ: consultar todos los productos.
app.get("/api/productos", (req, res) => {
  const consulta = "SELECT * FROM productos";

  db.query(consulta, (error, resultados) => {
    if (error) {
      console.error("Error al consultar productos:", error);
      return res.status(500).json({
        mensaje: "Error al obtener los productos"
      });
    }

    res.json(resultados);
  });
});

// UPDATE: actualizar un producto.
app.put("/api/productos/:id", (req, res) => {
  const { id } = req.params;
  const { nombre, categoria, precio, imagen } = req.body;

  if (
    !nombre ||
    !categoria ||
    precio === undefined ||
    precio === null
  ) {
    return res.status(400).json({
      mensaje: "Nombre, categoría y precio son obligatorios"
    });
  }

  const consulta = `
    UPDATE productos
    SET nombre = ?, categoria = ?, precio = ?, imagen = ?
    WHERE id = ?
  `;

  db.query(
    consulta,
    [nombre, categoria, precio, imagen || null, id],
    (error, resultado) => {
      if (error) {
        console.error("Error al actualizar producto:", error);
        return res.status(500).json({
          mensaje: "No fue posible actualizar el producto"
        });
      }

      if (resultado.affectedRows === 0) {
        return res.status(404).json({
          mensaje: "No se encontró el producto"
        });
      }

      res.json({
        mensaje: "Producto actualizado correctamente",
        id
      });
    }
  );
});

// DELETE: eliminar un producto.
app.delete("/api/productos/:id", (req, res) => {
  const { id } = req.params;

  const consulta = "DELETE FROM productos WHERE id = ?";

  db.query(consulta, [id], (error, resultado) => {
    if (error) {
      console.error("Error al eliminar producto:", error);
      return res.status(500).json({
        mensaje: "No fue posible eliminar el producto"
      });
    }

    if (resultado.affectedRows === 0) {
      return res.status(404).json({
        mensaje: "No se encontró el producto"
      });
    }

    res.json({
      mensaje: "Producto eliminado correctamente",
      id
    });
  });
});

// ==========================================
// 4. CRUD DE CLIENTES
// ==========================================

// READ: consultar todos los clientes.
app.get("/api/clientes", (req, res) => {
  const consulta = "SELECT * FROM clientes";

  db.query(consulta, (error, resultados) => {
    if (error) {
      console.error("Error al consultar clientes:", error);
      return res.status(500).json({
        mensaje: "Error al obtener los clientes"
      });
    }

    res.json(resultados);
  });
});

// CREATE: registrar un cliente.
app.post("/api/clientes", (req, res) => {
  const { nombre, telefono, correo, direccion } = req.body;

  if (!nombre || !telefono || !correo || !direccion) {
    return res.status(400).json({
      mensaje: "Todos los campos son obligatorios"
    });
  }

  const consulta = `
    INSERT INTO clientes (nombre, telefono, correo, direccion)
    VALUES (?, ?, ?, ?)
  `;

  db.query(
    consulta,
    [nombre, telefono, correo, direccion],
    (error, resultado) => {
      if (error) {
        console.error("Error al registrar cliente:", error);
        return res.status(500).json({
          mensaje: "No fue posible registrar el cliente"
        });
      }

      res.status(201).json({
        mensaje: "Cliente registrado correctamente",
        id: resultado.insertId
      });
    }
  );
});

// ==========================================
// 5. REGISTRAR PEDIDOS CON TRANSACCIONES
// ==========================================

app.post("/api/pedidos", (req, res) => {
  const { cliente_id, productos, total } = req.body;

  // Validar los datos recibidos.
  if (
    !cliente_id ||
    !Array.isArray(productos) ||
    productos.length === 0 ||
    total === undefined ||
    !Number.isFinite(Number(total)) ||
    Number(total) < 0
  ) {
    return res.status(400).json({
      mensaje: "Los datos del pedido están incompletos."
    });
  }

  // Validar cada producto.
  const productosValidos = productos.every((producto) =>
    Number.isInteger(Number(producto.producto_id)) &&
    Number(producto.producto_id) > 0 &&
    Number.isInteger(Number(producto.cantidad)) &&
    Number(producto.cantidad) > 0 &&
    Number.isFinite(Number(producto.precio_unitario)) &&
    Number(producto.precio_unitario) >= 0
  );

  if (!productosValidos) {
    return res.status(400).json({
      mensaje: "Hay productos con datos inválidos."
    });
  }

  // Obtener una conexión del pool.
  db.getConnection((error, conexion) => {
    if (error) {
      console.error("Error al obtener conexión:", error);
      return res.status(500).json({
        mensaje: "No se pudo conectar con la base de datos."
      });
    }

    // Iniciar transacción.
    conexion.beginTransaction((error) => {
      if (error) {
        conexion.release();

        console.error("Error al iniciar transacción:", error);

        return res.status(500).json({
          mensaje: "No se pudo iniciar el registro del pedido."
        });
      }

      // Guardar el pedido principal.
      const consultaPedido = `
        INSERT INTO pedidos (cliente_id, total, estado)
        VALUES (?, ?, 'Pendiente')
      `;

      conexion.query(
        consultaPedido,
        [cliente_id, total],
        (error, resultadoPedido) => {
          if (error) {
            return conexion.rollback(() => {
              conexion.release();

              console.error("Error al guardar pedido:", error);

              res.status(500).json({
                mensaje: "No se pudo guardar el pedido."
              });
            });
          }

          const pedidoId = resultadoPedido.insertId;

          // Preparar los detalles del pedido.
          const valoresDetalle = productos.map((producto) => [
            pedidoId,
            producto.producto_id,
            producto.cantidad,
            producto.precio_unitario
          ]);

          const consultaDetalle = `
            INSERT INTO detalle_pedido
            (pedido_id, producto_id, cantidad, precio_unitario)
            VALUES ?
          `;

          conexion.query(
            consultaDetalle,
            [valoresDetalle],
            (error) => {
              if (error) {
                return conexion.rollback(() => {
                  conexion.release();

                  console.error("Error al guardar detalles:", error);

                  res.status(500).json({
                    mensaje: "No se pudieron guardar los productos del pedido."
                  });
                });
              }

              // Confirmar la transacción.
              conexion.commit((error) => {
                if (error) {
                  return conexion.rollback(() => {
                    conexion.release();

                    console.error("Error al confirmar pedido:", error);

                    res.status(500).json({
                      mensaje: "No se pudo confirmar el pedido."
                    });
                  });
                }

                conexion.release();

                res.status(201).json({
                  mensaje: "Pedido registrado correctamente.",
                  pedido_id: pedidoId
                });
              });
            }
          );
        }
      );
    });
  });
});

// ==========================================
// 6. INICIAR EL SERVIDOR
// ==========================================

app.listen(PORT, () => {
  console.log(`Servidor funcionando en el puerto ${PORT}`);
});
