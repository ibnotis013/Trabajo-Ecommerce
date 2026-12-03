import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { Producto } from '../types/producto'
import { formatearPrecio } from '../utils/formato'
import '../styles/producto-card.css'

interface Props {
  producto: Producto
}

function ProductoCard({ producto }: Props) {
  const [imagenRota, setImagenRota] = useState(false)
  const { precio, precioOferta } = producto
  const descuento = precioOferta !== undefined ? Math.round((1 - precioOferta / precio) * 100) : 0

  return (
    <article className="producto-card">
      <Link to={`/producto/${producto.id}`} className="producto-card-imagen">
        {precioOferta !== undefined && <span className="producto-card-oferta">-{descuento}%</span>}
        {imagenRota ? (
          <span className="producto-card-sin-imagen">{producto.marca}</span>
        ) : (
          <img
            src={producto.imagen}
            alt={producto.nombre}
            loading="lazy"
            onError={() => setImagenRota(true)}
          />
        )}
      </Link>
      <div className="producto-card-cuerpo">
        <p className="producto-card-marca">{producto.marca}</p>
        <h3>
          <Link to={`/producto/${producto.id}`}>{producto.nombre}</Link>
        </h3>
        <div className="producto-card-precios">
          {precioOferta !== undefined ? (
            <>
              <span className="producto-card-precio oferta">{formatearPrecio(precioOferta)}</span>
              <span className="producto-card-precio-antiguo">{formatearPrecio(precio)}</span>
            </>
          ) : (
            <span className="producto-card-precio">{formatearPrecio(precio)}</span>
          )}
        </div>
        <Link to={`/producto/${producto.id}`} className="boton boton-secundario">
          Ver detalle
        </Link>
      </div>
    </article>
  )
}

export default ProductoCard