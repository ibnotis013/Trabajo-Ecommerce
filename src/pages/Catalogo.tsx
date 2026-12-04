import { useState } from 'react'
import type { FormEvent } from 'react'
import ProductoCard from '../components/ProductCard'
import Paginacion from '../components/Paginacion'
import { productos } from '../data/producto'
import { normalizar } from '../utils/texto'
import '../styles/catalogo.css'

const PRODUCTOS_POR_PAGINA = 8

function Catalogo() {
  const [texto, setTexto] = useState('')
  const [busqueda, setBusqueda] = useState('')
  const [pagina, setPagina] = useState(1)

  const termino = normalizar(busqueda)
  const filtrados =
    termino === ''
      ? productos
      : productos.filter(
          (producto) =>
            normalizar(producto.nombre).includes(termino) ||
            normalizar(producto.marca).includes(termino) ||
            normalizar(producto.descripcion).includes(termino),
        )

  const totalPaginas = Math.ceil(filtrados.length / PRODUCTOS_POR_PAGINA)
  const inicio = (pagina - 1) * PRODUCTOS_POR_PAGINA
  const visibles = filtrados.slice(inicio, inicio + PRODUCTOS_POR_PAGINA)

  const buscar = (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault()
    setBusqueda(texto.trim())
    setPagina(1)
  }

  const limpiar = () => {
    setTexto('')
    setBusqueda('')
    setPagina(1)
  }

  const cambiarPagina = (nueva: number) => {
    setPagina(nueva)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <main className="contenedor catalogo">
      <div className="catalogo-cabecera">
        <h1>Catálogo</h1>
        <p>
          {busqueda === ''
            ? `${productos.length} productos entre monitores, ratones, teclados, alfombrillas y cascos.`
            : `${filtrados.length} resultados para “${busqueda}”.`}
        </p>
      </div>

      <form className="buscador" onSubmit={buscar} role="search">
        <input
          type="search"
          value={texto}
          onChange={(evento) => setTexto(evento.target.value)}
          placeholder="Buscar por nombre o descripción"
          aria-label="Buscar productos"
        />
        <button type="submit" className="boton">
          Buscar
        </button>
        {busqueda !== '' && (
          <button type="button" className="boton boton-secundario" onClick={limpiar}>
            Limpiar
          </button>
        )}
      </form>

      {filtrados.length === 0 ? (
        <p className="catalogo-vacio">No hemos encontrado productos que coincidan con tu búsqueda.</p>
      ) : (
        <div className="rejilla-productos">
          {visibles.map((producto) => (
            <ProductoCard key={producto.id} producto={producto} />
          ))}
        </div>
      )}

      <Paginacion paginaActual={pagina} totalPaginas={totalPaginas} onCambiar={cambiarPagina} />
    </main>
  )
}

export default Catalogo