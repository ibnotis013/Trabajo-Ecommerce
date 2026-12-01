import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import '../styles/cabecera.css'

function Cabecera() {
  const [abierto, setAbierto] = useState(false)

  const cerrar = () => setAbierto(false)

  return (
    <header className="cabecera">
      <div className="contenedor cabecera-interior">
        <Link to="/" className="cabecera-logo" onClick={cerrar}>
          CLUTCH<span>GEAR</span>
        </Link>
        <button
          type="button"
          className={abierto ? 'cabecera-boton abierto' : 'cabecera-boton'}
          aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={abierto}
          onClick={() => setAbierto(!abierto)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav className={abierto ? 'cabecera-nav abierto' : 'cabecera-nav'}>
          <NavLink to="/" end onClick={cerrar}>
            Inicio
          </NavLink>
          <NavLink to="/catalogo" onClick={cerrar}>
            Catálogo
          </NavLink>
          <NavLink to="/jugadores" onClick={cerrar}>
            Jugadores
          </NavLink>
          <NavLink to="/carrito" onClick={cerrar}>
            Carrito
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

export default Cabecera