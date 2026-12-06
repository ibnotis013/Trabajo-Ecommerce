import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { buscarProducto } from '../data/producto'
import { precioFinal } from '../utils/precio'
import { CarritoContext } from './carritoContext'
import type { LineaCarrito } from './carritoContext'

const CLAVE = 'clutchgear-carrito'
const MAXIMO = 99

function leerGuardado(): LineaCarrito[] {
  try {
    const crudo = localStorage.getItem(CLAVE)
    if (!crudo) {
      return []
    }
    const datos: unknown = JSON.parse(crudo)
    if (!Array.isArray(datos)) {
      return []
    }
    return datos.filter(
      (linea): linea is LineaCarrito =>
        typeof linea === 'object' &&
        linea !== null &&
        typeof linea.id === 'string' &&
        Number.isInteger(linea.cantidad) &&
        linea.cantidad > 0 &&
        buscarProducto(linea.id) !== undefined,
    )
  } catch {
    return []
  }
}

function CarritoProvider({ children }: { children: ReactNode }) {
  const [lineas, setLineas] = useState<LineaCarrito[]>(leerGuardado)

  useEffect(() => {
    try {
      localStorage.setItem(CLAVE, JSON.stringify(lineas))
    } catch {
      return
    }
  }, [lineas])

  const anadir = (id: string, cantidad = 1) => {
    setLineas((actuales) => {
      const existente = actuales.find((linea) => linea.id === id)
      if (existente) {
        return actuales.map((linea) =>
          linea.id === id ? { ...linea, cantidad: Math.min(linea.cantidad + cantidad, MAXIMO) } : linea,
        )
      }
      return [...actuales, { id, cantidad: Math.min(cantidad, MAXIMO) }]
    })
  }

  const cambiarCantidad = (id: string, cantidad: number) => {
    if (!Number.isFinite(cantidad)) {
      return
    }
    const limpia = Math.min(Math.max(Math.round(cantidad), 1), MAXIMO)
    setLineas((actuales) =>
      actuales.map((linea) => (linea.id === id ? { ...linea, cantidad: limpia } : linea)),
    )
  }

  const eliminar = (id: string) => {
    setLineas((actuales) => actuales.filter((linea) => linea.id !== id))
  }

  const vaciar = () => {
    setLineas([])
  }

  const totalUnidades = lineas.reduce((suma, linea) => suma + linea.cantidad, 0)

  const total = lineas.reduce((suma, linea) => {
    const producto = buscarProducto(linea.id)
    return producto ? suma + precioFinal(producto) * linea.cantidad : suma
  }, 0)

  return (
    <CarritoContext.Provider
      value={{ lineas, totalUnidades, total, anadir, cambiarCantidad, eliminar, vaciar }}
    >
      {children}
    </CarritoContext.Provider>
  )
}

export default CarritoProvider