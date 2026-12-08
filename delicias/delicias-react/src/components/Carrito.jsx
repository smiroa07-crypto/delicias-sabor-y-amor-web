
function Carrito({
  carrito,
  cantidadTotal,
  precioTotal,
  cambiarCantidad,
  eliminarDelCarrito,
  formatoPrecio,
  pedirPorWhatsApp,
}) {
  return (
    <div
      className="resumen-carrito"
      id="resumen-carrito"
    >
      <div>
        <strong>Tu pedido</strong>

        <p>
          {cantidadTotal}{" "}
          {cantidadTotal === 1
            ? "producto agregado"
            : "productos agregados"}
        </p>

        {carrito.length === 0 ? (
          <p>Tu carrito está vacío.</p>
        ) : (
          <div className="lista-carrito">
            {carrito.map((producto) => (
              <div
                className="item-carrito"
                key={producto.id}
              >
                <div>
                  <strong>{producto.nombre}</strong>

                  <p>
                    {formatoPrecio(
                      producto.precio * producto.cantidad
                    )}
                  </p>

                  <div className="controles-cantidad">
                    <button
                      onClick={() =>
                        cambiarCantidad(producto.id, -1)
                      }
                      aria-label={`Disminuir ${producto.nombre}`}
                    >
                      −
                    </button>

                    <span>{producto.cantidad}</span>

                    <button
                      onClick={() =>
                        cambiarCantidad(producto.id, 1)
                      }
                      aria-label={`Aumentar ${producto.nombre}`}
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  className="boton-eliminar"
                  onClick={() =>
                    eliminarDelCarrito(producto.id)
                  }
                >
                  Eliminar
                </button>
              </div>
            ))}
          </div>
        )}

        <strong>
          Total: {formatoPrecio(precioTotal)}
        </strong>
      </div>

      <button
        className="boton"
        onClick={pedirPorWhatsApp}
      >
        Hacer pedido por WhatsApp
      </button>
    </div>
  );
}

export default Carrito;
