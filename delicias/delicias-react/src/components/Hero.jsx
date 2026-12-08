
function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-contenido">
        <span className="etiqueta">
          HECHO CON AMOR ♡
        </span>

        <h1>
          Tortas y postres
          <span>para cada momento</span>
        </h1>

        <p>
          Creamos tortas y detalles dulces para acompañar
          tus celebraciones y momentos especiales.
        </p>

        <div className="hero-botones">
          <a className="boton" href="#productos">
            Ver productos
          </a>

          <a
            className="boton boton-claro"
            href="#historia"
          >
            Nuestra historia
          </a>
        </div>
      </div>

      <div className="sello-portada">
        <span>Detalles</span>
        <span>que endulzan</span>
        <span>la vida ♡</span>
      </div>
    </section>
  );
}

export default Hero;
