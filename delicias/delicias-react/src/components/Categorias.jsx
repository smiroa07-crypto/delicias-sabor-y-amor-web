
function Categorias({
  categorias,
  categoriaActiva,
  cambiarCategoria,
  setCategoriaActiva,
}) {
  return (
    <section
      className="seccion categorias-seccion"
      id="categorias"
    >
      <div className="titulo-seccion">
        <span className="etiqueta">
          NUESTRO MUNDO DULCE
        </span>

        <h2>Descubre nuestras categorías</h2>

        <p>
          Encuentra el detalle perfecto para cada celebración.
        </p>
      </div>

      <div className="carrusel">
        <button
          className="flecha"
          onClick={() => cambiarCategoria(-1)}
          aria-label="Categoría anterior"
        >
          ‹
        </button>

        <div className="carrusel-escena">
          {categorias.map((categoria, indice) => {
            let diferencia =
              (indice - categoriaActiva + categorias.length) %
              categorias.length;

            if (
              diferencia >
              Math.floor(categorias.length / 2)
            ) {
              diferencia -= categorias.length;
            }

            return (
              <button
                key={categoria.nombre}
                className={`tarjeta-categoria ${
                  diferencia === 0
                    ? "distancia-0"
                    : `distancia-${diferencia}`
                }`}
                onClick={() => setCategoriaActiva(indice)}
                aria-label={`Ver categoría ${categoria.nombre}`}
                aria-pressed={indice === categoriaActiva}
              >
                <img
                  src={categoria.imagen}
                  alt={categoria.nombre}
                />

                <span>{categoria.nombre}</span>
              </button>
            );
          })}
        </div>

        <button
          className="flecha"
          onClick={() => cambiarCategoria(1)}
          aria-label="Categoría siguiente"
        >
          ›
        </button>
      </div>

      <p className="categoria-seleccionada">
        Explorando:{" "}
        <strong>
          {categorias[categoriaActiva].nombre}
        </strong>
      </p>
    </section>
  );
}

export default Categorias;
