
function Footer() {
  return (
    <footer className="pie-pagina">
      <a className="marca marca-footer" href="#inicio">
        <span className="marca-icono">🧁</span>

        <span>
          <strong>Delicias</strong>
          <small>Sabor y Amor ♥</small>
        </span>
      </a>

      <p>
        Endulzamos tus momentos especiales con amor.
      </p>

      <small>
        © {new Date().getFullYear()} Delicias Sabor y Amor.
      </small>
    </footer>
  );
}

export default Footer;
