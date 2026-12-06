import { useState } from 'react'

interface Props {
  src: string
  alt: string
  texto: string
}

function ImagenProducto({ src, alt, texto }: Props) {
  const [rota, setRota] = useState(false)

  if (rota) {
    return <span className="imagen-vacia">{texto}</span>
  }

  return <img src={src} alt={alt} loading="lazy" onError={() => setRota(true)} />
}

export default ImagenProducto