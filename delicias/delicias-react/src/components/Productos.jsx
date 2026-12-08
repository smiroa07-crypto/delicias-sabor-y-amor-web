
function Productos({
  productosFiltrados,
  busqueda,
  setBusqueda,
  formatoPrecio,
  agregarAlCarrito,
}) {
  return (
    <section
      className="seccion productos-seccion"
      id="productos"
    >
      <div className="titulo-seccion">
        <span className="etiqueta">
          HECHOS PARA DISFRUTAR
        </span>

        <h2>Nuestras delicias favoritas</h2>

        <p>
          Elige tus productos favoritos y prepara tu pedido.
        </p>
      </div>

      <div className="buscador-productos">
        <input
          type="text"
          placeholder="Buscar un producto..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          aria-label="Buscar productos"
        />
      </div>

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
                ♡ Artesanal
              </span>

              <h3>{producto.nombre}</h3>

              <p className="precio">
                {formatoPrecio(producto.precio)}
              </p>

              <button
                className="boton boton-completo"
                onClick={() => agregarAlCarrito(producto)}
              >
                Agregar al pedido +
              </button>
            </div>
          </article>
        ))}
      </div>

      {productosFiltrados.length === 0 && (
        <p className="mensaje-vacio">
          {busqueda.trim()
            ? "No encontramos productos que coincidan con tu búsqueda en esta categoría."
            : "Próximamente tendremos productos en esta categoría."}
        </p>
      )}
    </section>
  );
}

export default Productos;
