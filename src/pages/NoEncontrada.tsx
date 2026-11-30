import { Link } from 'react-router-dom'
import '../styles/no-encontrada.css'

function NoEncontrada() {
  return (
    <main className="contenedor no-encontrada">
      <p className="no-encontrada-codigo">404</p>
      <h1>Esta página no existe</h1>
      <p>La dirección que has escrito no corresponde a ninguna página de la tienda.</p>
      <Link to="/" className="boton">
        Volver al inicio
      </Link>
    </main>
  )
}

export default NoEncontrada