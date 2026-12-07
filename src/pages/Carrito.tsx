import { Link } from 'react-router-dom'
import ImagenProducto from '../components/ImagenProducto'
import SelectorCantidad from '../components/SelectorCantidad'
import { buscarProducto } from '../data/producto'
import { useCarrito } from '../hooks/useCarrito'
import { formatearPrecio } from '../utils/formato'
import { precioFinal } from '../utils/precio'
import '../styles/carrito.css'

function Carrito() {
  const { lineas, total, totalUnidades, cambiarCantidad, eliminar, vaciar } = useCarrito()

  const confirmarEliminar = (id: string, nombre: string) => {
    if (window.confirm(`¿Quieres eliminar “${nombre}” del carrito?`)) {
      eliminar(id)
    }
  }

  const confirmarVaciar = () => {
    if (window.confirm('¿Seguro que quieres vaciar todo el carrito?')) {
      vaciar()
    }
  }

  if (lineas.length === 0) {
    return (
      <main className="contenedor carrito">
        <h1>Carrito</h1>
        <div className="carrito-vacio">
          <p>Tu carrito está vacío.</p>
          <Link to="/catalogo" className="boton">
            Ir al catálogo
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="contenedor carrito">
      <div className="carrito-cabecera">
        <h1>Carrito</h1>
        <button type="button" className="boton boton-peligro" onClick={confirmarVaciar}>
          Vaciar carrito
        </button>
      </div>

      <div className="carrito-contenido">
        <ul className="carrito-lista">
          {lineas.map((linea) => {
            const producto = buscarProducto(linea.id)
            if (!producto) {
              return null
            }
            const unitario = precioFinal(producto)

            return (
              <li key={linea.id} className="carrito-linea">
                <Link to={`/producto/${producto.id}`} className="carrito-imagen">
                  <ImagenProducto src={producto.imagen} alt={producto.nombre} texto={producto.marca} />
                </Link>
                <div className="carrito-datos">
                  <p className="carrito-marca">{producto.marca}</p>
                  <h3>
                    <Link to={`/producto/${producto.id}`}>{producto.nombre}</Link>
                  </h3>
                  <p className="carrito-unitario">{formatearPrecio(unitario)} / unidad</p>
                </div>
                <SelectorCantidad
                  cantidad={linea.cantidad}
                  onCambiar={(cantidad) => cambiarCantidad(linea.id, cantidad)}
                />
                <div className="carrito-fin">
                  <p className="carrito-subtotal">{formatearPrecio(unitario * linea.cantidad)}</p>
                  <button
                    type="button"
                    className="carrito-eliminar"
                    onClick={() => confirmarEliminar(producto.id, producto.nombre)}
                  >
                    Eliminar
                  </button>
                </div>
              </li>
            )
          })}
        </ul>

        <aside className="carrito-resumen">
          <h2>Resumen</h2>
          <p className="carrito-resumen-fila">
            <span>Productos</span>
            <span>{totalUnidades}</span>
          </p>
          <p className="carrito-resumen-fila total">
            <span>Total</span>
            <span>{formatearPrecio(total)}</span>
          </p>
        </aside>
      </div>
    </main>
  )
}

export default Carrito