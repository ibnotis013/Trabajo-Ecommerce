import { Link } from 'react-router-dom'
import '../styles/pie.css'

const redes = [
  { nombre: 'Instagram', url: 'https://www.instagram.com' },
  { nombre: 'X', url: 'https://x.com' },
  { nombre: 'YouTube', url: 'https://www.youtube.com' },
  { nombre: 'Twitch', url: 'https://www.twitch.tv' },
]

function Pie() {
  return (
    <footer className="pie">
      <div className="contenedor pie-columnas">
        <div>
          <p className="pie-logo">
            CLUTCH<span>GEAR</span>
          </p>
          <p>
            Periféricos competitivos para Counter-Strike 2. Lo mismo que usan los profesionales,
            con envío a toda España.
          </p>
        </div>
        <div>
          <h3>Contacto</h3>
          <ul className="pie-lista">
            <li>Calle del Teclado 13, 28013 Madrid</li>
            <li>
              <a href="mailto:contacto@clutchgear.es">contacto@clutchgear.es</a>
            </li>
            <li>
              <a href="tel:+34900123456">+34 900 123 456</a>
            </li>
            <li>Lunes a sábado de 10:00 a 20:00</li>
          </ul>
        </div>
        <div>
          <h3>Síguenos</h3>
          <ul className="pie-lista">
            {redes.map((red) => (
              <li key={red.nombre}>
                <a href={red.url} target="_blank" rel="noopener noreferrer">
                  {red.nombre}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Tienda</h3>
          <ul className="pie-lista">
            <li>
              <Link to="/catalogo">Catálogo</Link>
            </li>
            <li>
              <Link to="/jugadores">Jugadores</Link>
            </li>
            <li>
              <Link to="/carrito">Carrito</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="pie-inferior">
        <div className="contenedor">
          <p>© {new Date().getFullYear()} Clutch Gear. Proyecto académico de DAW.</p>
        </div>
      </div>
    </footer>
  )
}

export default Pie