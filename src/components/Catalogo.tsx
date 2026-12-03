import ProductoCard from '../components/ProductCard'
import { productos } from '../data/producto'
import '../styles/catalogo.css'

function Catalogo() {
  return (
    <main className="contenedor catalogo">
      <div className="catalogo-cabecera">
        <h1>Catálogo</h1>
        <p>{productos.length} productos entre monitores, ratones, teclados, alfombrillas y cascos.</p>
      </div>
      <div className="rejilla-productos">
        {productos.map((producto) => (
          <ProductoCard key={producto.id} producto={producto} />
        ))}
      </div>
    </main>
  )
}

export default Catalogo