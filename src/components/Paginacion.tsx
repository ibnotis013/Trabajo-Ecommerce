import '../styles/paginacion.css'

interface Props {
  paginaActual: number
  totalPaginas: number
  onCambiar: (pagina: number) => void
}

function Paginacion({ paginaActual, totalPaginas, onCambiar }: Props) {
  if (totalPaginas <= 1) {
    return null
  }

  const paginas = Array.from({ length: totalPaginas }, (_, indice) => indice + 1)

  return (
    <nav className="paginacion" aria-label="Paginación del catálogo">
      <button
        type="button"
        className="boton boton-secundario"
        disabled={paginaActual === 1}
        onClick={() => onCambiar(paginaActual - 1)}
      >
        Anterior
      </button>
      <ul className="paginacion-lista">
        {paginas.map((numero) => (
          <li key={numero}>
            <button
              type="button"
              className={numero === paginaActual ? 'paginacion-numero activa' : 'paginacion-numero'}
              aria-current={numero === paginaActual ? 'page' : undefined}
              onClick={() => onCambiar(numero)}
            >
              {numero}
            </button>
          </li>
        ))}
      </ul>
      <button
        type="button"
        className="boton boton-secundario"
        disabled={paginaActual === totalPaginas}
        onClick={() => onCambiar(paginaActual + 1)}
      >
        Siguiente
      </button>
    </nav>
  )
}

export default Paginacion