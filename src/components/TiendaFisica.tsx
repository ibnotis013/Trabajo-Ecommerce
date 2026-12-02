import '../styles/tienda-fisica.css'

const horario = [
  { dias: 'Lunes a viernes', horas: '10:00 - 20:00' },
  { dias: 'Sábados', horas: '10:00 - 14:00' },
  { dias: 'Domingos y festivos', horas: 'Cerrado' },
]

function TiendaFisica() {
  return (
    <section className="contenedor seccion">
      <div className="seccion-cabecera">
        <h2>Visita nuestra tienda</h2>
        <p>
          Pasa por el local para probar ratones, comparar monitores y llevarte tu pedido sin
          esperas.
        </p>
      </div>
      <div className="tienda-fisica">
        <div className="tienda-datos">
          <h3>Dirección</h3>
          <p>Calle del Teclado 13</p>
          <p>28013 Madrid</p>

          <h3>Horario</h3>
          <table className="tienda-horario">
            <tbody>
              {horario.map((fila) => (
                <tr key={fila.dias}>
                  <td>{fila.dias}</td>
                  <td>{fila.horas}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3>Contacto</h3>
          <p>
            <a href="tel:+34900123456">+34 900 123 456</a>
          </p>
          <p>
            <a href="mailto:contacto@clutchgear.es">contacto@clutchgear.es</a>
          </p>
        </div>
        <div className="tienda-mapa">
          <iframe
            title="Mapa de la tienda Clutch Gear"
            src="https://www.openstreetmap.org/export/embed.html?bbox=-3.7138%2C40.4118%2C-3.6938%2C40.4218&layer=mapnik&marker=40.4168%2C-3.7038"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}

export default TiendaFisica