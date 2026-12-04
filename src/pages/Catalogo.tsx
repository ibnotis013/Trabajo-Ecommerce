import { useState } from 'react'
import ProductoCard from '../components/ProductCard'
import Paginacion from '../components/Paginacion'
import { productos } from '../data/producto'
import '../styles/catalogo.css'

const PRODUCTOS_POR_PAGINA = 8

function Catalogo() {
  const [pagina, setPagina] = useState(1)

  const totalPaginas = Math.ceil(productos.length / PRODUCTOS_POR_PAGINA)
  const inicio = (pagina - 1) * PRODUCTOS_POR_PAGINA
  const visibles = productos.slice(inicio, inicio + PRODUCTOS_POR_PAGINA)

  const cambiarPagina = (nueva: number) => {
    setPagina(nueva)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <main className="contenedor catalogo">
      <div className="catalogo-cabecera">
        <h1>Catálogo</h1>
        <p>{productos.length} productos entre monitores, ratones, teclados, alfombrillas y cascos.</p>
      </div>
      <div className="rejilla-productos">
        {visibles.map((producto) => (
          <ProductoCard key={producto.id} producto={producto} />
        ))}
      </div>
      <Paginacion paginaActual={pagina} totalPaginas={totalPaginas} onCambiar={cambiarPagina} />
    </main>
  )
}

export default Catalogo