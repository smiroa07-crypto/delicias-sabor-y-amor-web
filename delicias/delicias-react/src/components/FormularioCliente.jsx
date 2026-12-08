
function FormularioCliente({
  datosCliente,
  actualizarDatosCliente,
  registrarDatosCliente,
  mensajeCliente,
  guardandoCliente,
  datosRegistrados,
}) {
  // Actualiza el dato que el cliente modifica.
  function manejarCambio(e) {
    const { name, value } = e.target;

    actualizarDatosCliente({
      ...datosCliente,
      [name]: value,
    });
  }

  return (
    <section className="seccion" id="datos-cliente">
      <div className="titulo-seccion">
        <span className="etiqueta">
          PREPAREMOS TU PEDIDO
        </span>

        <h2>Datos del cliente</h2>

        <p>
          Cuéntanos quién eres y dónde quieres recibir tu pedido.
        </p>
      </div>

      <form onSubmit={registrarDatosCliente}>
        <div>
          <label htmlFor="nombre">Nombre completo</label>

          <input
            id="nombre"
            name="nombre"
            type="text"
            value={datosCliente.nombre}
            onChange={manejarCambio}
            placeholder="Escribe tu nombre"
            required
            disabled={guardandoCliente}
          />
        </div>

        <div>
          <label htmlFor="telefono">Número de teléfono</label>

          <input
            id="telefono"
            name="telefono"
            type="tel"
            value={datosCliente.telefono}
            onChange={manejarCambio}
            placeholder="Ej. 3001234567"
            required
            disabled={guardandoCliente}
          />
        </div>

        <div>
          <label htmlFor="correo">Correo electrónico</label>

          <input
            id="correo"
            name="correo"
            type="email"
            value={datosCliente.correo}
            onChange={manejarCambio}
            placeholder="Ej. correo@gmail.com"
            required
            disabled={guardandoCliente}
          />
        </div>

        <div>
          <label htmlFor="direccion">Dirección de entrega</label>

          <input
            id="direccion"
            name="direccion"
            type="text"
            value={datosCliente.direccion}
            onChange={manejarCambio}
            placeholder="Escribe tu dirección"
            required
            disabled={guardandoCliente}
          />
        </div>

        <div>
          <label htmlFor="observaciones">
            Observaciones del pedido
          </label>

          <textarea
            id="observaciones"
            name="observaciones"
            value={datosCliente.observaciones}
            onChange={manejarCambio}
            placeholder="¿Tienes alguna indicación especial?"
            rows="4"
            disabled={guardandoCliente}
          />
        </div>

        <button
          className="boton"
          type="submit"
          disabled={guardandoCliente || datosRegistrados}
        >
          {guardandoCliente
            ? "Registrando..."
            : datosRegistrados
              ? "Datos registrados"
              : "Registrar mis datos"}
        </button>

        {mensajeCliente && (
          <p
            role="status"
            style={{
              color: datosRegistrados ? "green" : "inherit",
              marginTop: "12px",
            }}
          >
            {mensajeCliente}
          </p>
        )}
      </form>
    </section>
  );
}

export default FormularioCliente;
