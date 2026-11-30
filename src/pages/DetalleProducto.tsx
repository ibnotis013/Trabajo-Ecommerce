import { useParams } from 'react-router-dom'

function DetalleProducto() {
  const { id } = useParams()

  return (
    <main className="contenedor">
      <h1>Detalle de producto</h1>
      <p>{id}</p>
    </main>
  )
}

export default DetalleProducto