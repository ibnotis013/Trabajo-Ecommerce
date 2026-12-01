import { Link, NavLink } from 'react-router-dom'
import '../styles/cabecera.css'

function Cabecera() {
  return (
    <header className="cabecera">
      <div className="contenedor cabecera-interior">
        <Link to="/" className="cabecera-logo">
          CLUTCH<span>GEAR</span>
        </Link>
        <nav className="cabecera-nav">
          <NavLink to="/" end>
            Inicio
          </NavLink>
          <NavLink to="/catalogo">Catálogo</NavLink>
          <NavLink to="/jugadores">Jugadores</NavLink>
          <NavLink to="/carrito">Carrito</NavLink>
        </nav>
      </div>
    </header>
  )
}

export default Cabecera