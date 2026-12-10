import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { buscarProducto } from '../data/producto'
import { useCarrito } from '../hooks/useCarrito'
import { nombreCategoria } from '../utils/categorias'
import { formatearPrecio } from '../utils/formato'
import FotoJugador from '../components/FotoJugador'
import '../styles/detalle.css'

function DetalleProducto() {
  const { id } = useParams()
  const { anadir } = useCarrito()
  const [imagenRota, setImagenRota] = useState(false)
  const [anadido, setAnadido] = useState(false)
  const producto = id ? buscarProducto(id) : undefined

  if (!producto) {
    return (
      <main className="contenedor detalle">
        <h1>Producto no encontrado</h1>
        <p>El producto que buscas no existe o ya no está disponible.</p>
        <Link to="/catalogo" className="boton">
          Volver al catálogo
        </Link>
      </main>
    )
  }

  const { precio, precioOferta } = producto
  const descuento = precioOferta !== undefined ? Math.round((1 - precioOferta / precio) * 100) : 0

  const anadirAlCarrito = () => {
    anadir(producto.id)
    setAnadido(true)
    window.setTimeout(() => setAnadido(false), 2000)
  }

  return (
    <main className="contenedor detalle">
      <Link to="/catalogo" className="detalle-volver">
        ← Volver al catálogo
      </Link>

      <div className="detalle-principal">
        <div className="detalle-imagen">
          {precioOferta !== undefined && <span className="detalle-oferta">-{descuento}%</span>}
          {imagenRota ? (
            <span className="detalle-sin-imagen">{producto.marca}</span>
          ) : (
            <img src={producto.imagen} alt={producto.nombre} onError={() => setImagenRota(true)} />
          )}
        </div>

        <div className="detalle-info">
          <p className="detalle-marca">
            {producto.marca} · {nombreCategoria[producto.categoria]}
          </p>
          <h1>{producto.nombre}</h1>
          <div className="detalle-precios">
            {precioOferta !== undefined ? (
              <>
                <span className="detalle-precio oferta">{formatearPrecio(precioOferta)}</span>
                <span className="detalle-precio-antiguo">{formatearPrecio(precio)}</span>
              </>
            ) : (
              <span className="detalle-precio">{formatearPrecio(precio)}</span>
            )}
          </div>
          <p className="detalle-descripcion">{producto.descripcion}</p>

          <div className="detalle-acciones">
            <button type="button" className="boton" onClick={anadirAlCarrito}>
              Añadir al carrito
            </button>
            {anadido && (
              <p className="detalle-aviso" role="status">
                Añadido. <Link to="/carrito">Ver carrito</Link>
              </p>
            )}
          </div>
        </div>
      </div>

      <section className="detalle-especificaciones">
        <h2>Especificaciones</h2>
        <table className="detalle-tabla">
          <tbody>
            {Object.entries(producto.especificaciones).map(([nombre, valor]) => (
              <tr key={nombre}>
                <th scope="row">{nombre}</th>
                <td>{valor}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  )
}

export default DetalleProducto