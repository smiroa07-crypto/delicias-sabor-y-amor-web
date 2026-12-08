
function Historia() {
  return (
    <section className="historia" id="historia">
      <div className="historia-imagen">
        <img
          src="https://i-cakes.co.uk/storage/editorImages/824/cake-decorating-1.jpeg"
          alt="Decoración artesanal de una torta"
          loading="lazy"
        />
      </div>

      <div className="historia-contenido">
        <span className="etiqueta">
          UNA HISTORIA DULCE
        </span>

        <h2>Preparado con amor, pensado para ti</h2>

        <p>
          En Delicias Sabor y Amor creemos que los mejores
          recuerdos comienzan con pequeños detalles. Por eso
          elaboramos tortas y postres que acompañan tus
          celebraciones y momentos especiales.
        </p>

        <a className="boton" href="#productos">
          Encuentra tu delicia
        </a>
      </div>
    </section>
  );
}

export default Historia;
