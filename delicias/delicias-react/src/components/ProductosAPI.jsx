
function ProductosAPI({
  productos,
  cargando,
  error,
  categoriaActiva,
  agregarAlCarrito,
}) {
  const productosFiltrados = productos.filter((producto) => {
    return (
      producto.categoria.toLowerCase() ===
      categoriaActiva.toLowerCase()
    );
  });

  return (
    <section className="seccion productos-seccion" id="productos">
      <div className="titulo-seccion">
        <span className="etiqueta">
          CONEXIÓN CON BACKEND
        </span>

        <h2>{categoriaActiva}</h2>

        <p>
          Estos productos se obtienen directamente desde nuestro
          servidor utilizando Node.js y Express.
        </p>
      </div>

      {cargando && (
        <p className="mensaje-vacio">
          Cargando productos...
        </p>
      )}

      {error && (
        <p className="mensaje-vacio">
          No fue posible cargar los productos: {error}
        </p>
      )}

      {!cargando && !error && productosFiltrados.length === 0 && (
        <p className="mensaje-vacio">
          Todavía no tenemos productos disponibles en esta categoría.
        </p>
      )}

      {!cargando && !error && productosFiltrados.length > 0 && (
        <div className="rejilla-productos">
          {productosFiltrados.map((producto) => (
            <article
              className="tarjeta-producto"
              key={producto.id}
            >
              <div className="producto-imagen">
                <img
                  src={producto.imagen}
                  alt={producto.nombre}
                  loading="lazy"
                />
              </div>

              <div className="producto-info">
                <span className="producto-etiqueta">
                  {producto.categoria}
                </span>

                <h3>{producto.nombre}</h3>

                <p className="precio">
                  {Number(producto.precio).toLocaleString("es-CO", {
                    style: "currency",
                    currency: "COP",
                    maximumFractionDigits: 0,
                  })}
                </p>

                <button
                  className="boton"
                  onClick={() => agregarAlCarrito(producto)}
                >
                  Agregar al carrito
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default ProductosAPI;

