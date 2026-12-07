import '../styles/selector-cantidad.css'

interface Props {
  cantidad: number
  onCambiar: (cantidad: number) => void
  maximo?: number
}

function SelectorCantidad({ cantidad, onCambiar, maximo = 99 }: Props) {
  return (
    <div className="selector-cantidad" role="group" aria-label="Cantidad">
      <button
        type="button"
        aria-label="Quitar una unidad"
        disabled={cantidad <= 1}
        onClick={() => onCambiar(cantidad - 1)}
      >
        −
      </button>
      <span aria-live="polite">{cantidad}</span>
      <button
        type="button"
        aria-label="Añadir una unidad"
        disabled={cantidad >= maximo}
        onClick={() => onCambiar(cantidad + 1)}
      >
        +
      </button>
    </div>
  )
}

export default SelectorCantidad