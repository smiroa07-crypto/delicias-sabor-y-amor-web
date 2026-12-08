
function Header({ cantidadTotal }) {
  return (
    <header className="encabezado">
      <a className="marca" href="#inicio">
        <span className="marca-icono">🧁</span>

        <span>
          <strong>Delicias</strong>
          <small>Sabor y Amor ♥</small>
        </span>
      </a>

      <nav className="navegacion">
        <a href="#inicio">Inicio</a>
        <a href="#categorias">Categorías</a>
        <a href="#productos">Productos</a>
        <a href="#historia">Nosotros</a>
      </nav>

      <div className="acciones-encabezado">
        <a
          className="icono-carrito"
          href="#resumen-carrito"
          aria-label={`Ver carrito, ${cantidadTotal} productos`}
        >
          <span>🛒</span>

          <span className="contador-carrito">
            {cantidadTotal}
          </span>
        </a>

        <a className="boton boton-pequeno" href="#productos">
          Ver productos
        </a>
      </div>
    </header>
  );
}

export default Header;
