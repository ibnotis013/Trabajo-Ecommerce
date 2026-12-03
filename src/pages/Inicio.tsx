import { Link } from 'react-router-dom'
import '../styles/inicio.css'
import TiendaFisica from '../components/TiendaFisica'
import ProductosDestacados from '../components/ProductosDestacados'

const ventajas = [
  {
    titulo: 'Lo que usan los pros',
    texto:
      'Monitores ZOWIE y ASUS ROG, ratones, teclados, alfombrillas y cascos que se ven en los escenarios de Counter-Strike 2.',
  },
  {
    titulo: 'Setups de jugadores',
    texto:
      'Consulta qué periféricos usa cada jugador profesional y compra el mismo equipo desde su ficha.',
  },
  {
    titulo: 'Envío y garantía',
    texto:
      'Envío a toda España en 24 o 48 horas, dos años de garantía y 30 días para devolver tu compra.',
  },
]

function Inicio() {
  return (
    <main>
      <section className="portada">
        <div className="contenedor portada-interior">
          <p className="portada-etiqueta">Periféricos para CS2</p>
          <h1>
            El equipo que usan los <span>profesionales</span>
          </h1>
          <p className="portada-texto">
            Clutch Gear es una tienda especializada en periféricos competitivos para
            Counter-Strike 2. Reunimos los monitores, ratones y teclados más usados en el circuito
            profesional, desde los ZOWIE de siempre hasta los nuevos ASUS OLED del Major.
          </p>
          <div className="portada-botones">
            <Link to="/catalogo" className="boton">
              Ver catálogo
            </Link>
            <Link to="/jugadores" className="boton boton-secundario">
              Ver setups de pros
            </Link>
          </div>
        </div>
      </section>

<ProductosDestacados />

      <section className="contenedor seccion">
        <div className="seccion-cabecera">

          <h2>Sobre la tienda</h2>
          <p>
            Nacimos de una idea sencilla: que cualquier jugador pueda conseguir el mismo material
            que sus ídolos, con información clara y sin perderse entre cientos de modelos.
          </p>
        </div>
        <div className="ventajas">
          {ventajas.map((ventaja) => (
            <article key={ventaja.titulo} className="ventaja">
              <h3>{ventaja.titulo}</h3>
              <p>{ventaja.texto}</p>
            </article>
          ))}
        </div>
      </section>
           
      <TiendaFisica />
    
    </main>
  )
}

export default Inicio