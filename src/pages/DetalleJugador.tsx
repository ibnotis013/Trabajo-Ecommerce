import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ProductoCard from '../components/ProductCard'
import { buscarJugador } from '../data/jugadores'
import { buscarProducto } from '../data/producto'
import { useCarrito } from '../hooks/useCarrito'
import type { Producto } from '../types/producto'
import { formatearPrecio } from '../utils/formato'
import FotoJugador from '../components/FotoJugador'
import { precioFinal } from '../utils/precio'
import '../styles/jugadores.css'

const ORDEN = ['monitor', 'raton', 'teclado', 'alfombrilla', 'cascos'] as const

function DetalleJugador() {
  const { id } = useParams()
  const { anadir } = useCarrito()
  const [anadido, setAnadido] = useState(false)
  const jugador = id ? buscarJugador(id) : undefined

  if (!jugador) {
    return (
      <main className="contenedor jugador">
        <h1>Jugador no encontrado</h1>
        <p>El jugador que buscas no existe.</p>
        <Link to="/jugadores" className="boton">
          Volver a jugadores
        </Link>
      </main>
    )
  }

  const piezas: Producto[] = []
  for (const clave of ORDEN) {
    const idPieza = jugador.setup[clave]
    const pieza = idPieza ? buscarProducto(idPieza) : undefined
    if (pieza) {
      piezas.push(pieza)
    }
  }

  const totalSetup = piezas.reduce((suma, pieza) => suma + precioFinal(pieza), 0)

  const anadirSetup = () => {
    piezas.forEach((pieza) => anadir(pieza.id))
    setAnadido(true)
    window.setTimeout(() => setAnadido(false), 2500)
  }

  return (
    <main className="contenedor jugador">
      <Link to="/jugadores" className="jugador-volver">
        ← Volver a jugadores
      </Link>

      <header className="jugador-cabecera">
        <div className="jugador-avatar" aria-hidden="true">
          {jugador.nick.slice(0, 2).toUpperCase()}
        </div>
        <div>
          <p className="jugador-equipo">{jugador.equipo}</p>
          <h1>{jugador.nick}</h1>
          <p className="jugador-subtitulo">
            {jugador.nombre} · {jugador.pais} · {jugador.rol}
          </p>
        </div>
      </header>

      <section>
        <h2>Ajustes en el juego</h2>
        <dl className="jugador-ajustes">
          <div>
            <dt>DPI</dt>
            <dd>{jugador.dpi}</dd>
          </div>
          <div>
            <dt>Sensibilidad</dt>
            <dd>{jugador.sensibilidad}</dd>
          </div>
          <div>
            <dt>eDPI</dt>
            <dd>{Math.round(jugador.dpi * jugador.sensibilidad)}</dd>
          </div>
          <div>
            <dt>Resolución</dt>
            <dd>{jugador.resolucion}</dd>
          </div>
        </dl>
      </section>

      <section className="jugador-setup">
        <div className="jugador-setup-cabecera">
          <div>
            <h2>Su setup</h2>
            <p>
              {piezas.length} productos · {formatearPrecio(totalSetup)} en total
            </p>
          </div>
          <div>
            <button type="button" className="boton" onClick={anadirSetup}>
              Añadir todo el setup al carrito
            </button>
            {anadido && (
              <p className="jugador-aviso" role="status">
                Añadido. <Link to="/carrito">Ver carrito</Link>
              </p>
            )}
          </div>
        </div>
        <div className="rejilla-productos">
          {piezas.map((pieza) => (
            <ProductoCard key={pieza.id} producto={pieza} />
          ))}
        </div>
      </section>
    </main>
  )
}

export default DetalleJugador