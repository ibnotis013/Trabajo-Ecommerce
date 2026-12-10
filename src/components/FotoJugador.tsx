import { useState } from 'react'

interface Props {
  id: string
  nick: string
}

function FotoJugador({ id, nick }: Props) {
  const [fallo, setFallo] = useState(false)

  return (
    <div className="jugador-avatar">
      {fallo ? (
        <span aria-hidden="true">{nick.slice(0, 2).toUpperCase()}</span>
      ) : (
        <img src={`/img/jugadores/${id}.jpg`} alt={`Foto de ${nick}`} onError={() => setFallo(true)} />
      )}
    </div>
  )
}

export default FotoJugador