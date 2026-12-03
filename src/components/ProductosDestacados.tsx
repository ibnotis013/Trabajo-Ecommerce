import { Link } from 'react-router-dom'
import ProductoCard from './ProductoCard'
import { productos } from '../data/productos'
import '../styles/destacados.css'

const destacados = productos.filter((producto) => producto.destacado)

function ProductosDestacados() {
  return (
    <section className="contenedor destacados">
      <div className="destacados-cabecera">
        <div>
          <h2>Productos destacados</h2>
          <p>Lo más buscado por quienes juegan a Counter-Strike 2 en serio.</p>
        </div>
        <Link to="/catalogo" className="boton boton-secundario">
          Ver todo el catálogo
        </Link>
      </div>
      <div className="rejilla-productos">
        {destacados.map((producto) => (
          <ProductoCard key={producto.id} producto={producto} />
        ))}
      </div>
    </section>
  )
}

export default ProductosDestacados