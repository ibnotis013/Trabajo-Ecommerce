import { Link } from 'react-router-dom'
import { jugadores } from '../data/jugadores'
import { buscarProducto } from '../data/producto'
import '../styles/jugadores.css'

function Jugadores() {
  return (
    <main className="contenedor jugadores">
      <div className="jugadores-cabecera">
        <h1>Jugadores</h1>
        <p>
          Los periféricos que usan los profesionales de Counter-Strike 2. Entra en la ficha de cada
          uno para ver su setup completo y comprar el mismo equipo.
        </p>
      </div>

      <div className="jugadores-rejilla">
        {jugadores.map((jugador) => {
          const monitor = jugador.setup.monitor ? buscarProducto(jugador.setup.monitor) : undefined
          const raton = jugador.setup.raton ? buscarProducto(jugador.setup.raton) : undefined

          return (
            <article key={jugador.id} className="jugador-card">
              <div className="jugador-avatar" aria-hidden="true">
                {jugador.nick.slice(0, 2).toUpperCase()}
              </div>
              <p className="jugador-equipo">{jugador.equipo}</p>
              <h2>
                <Link to={`/jugadores/${jugador.id}`}>{jugador.nick}</Link>
              </h2>
              <p className="jugador-subtitulo">
                {jugador.nombre} · {jugador.pais} · {jugador.rol}
              </p>
              <ul className="jugador-card-lista">
                {monitor && (
                  <li>
                    <span>Monitor</span>
                    <strong>
                      {monitor.marca} {monitor.nombre}
                    </strong>
                  </li>
                )}
                {raton && (
                  <li>
                    <span>Ratón</span>
                    <strong>
                      {raton.marca} {raton.nombre}
                    </strong>
                  </li>
                )}
              </ul>
              <Link to={`/jugadores/${jugador.id}`} className="boton boton-secundario">
                Ver setup completo
              </Link>
            </article>
          )
        })}
      </div>
    </main>
  )
}

export default Jugadores 