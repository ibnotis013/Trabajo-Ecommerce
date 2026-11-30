import { useParams } from 'react-router-dom'

function DetalleJugador() {
  const { id } = useParams()

  return (
    <main className="contenedor">
      <h1>Ficha de jugador</h1>
      <p>{id}</p>
    </main>
  )
}

export default DetalleJugador