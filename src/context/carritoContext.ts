import { createContext } from 'react'

export interface LineaCarrito {
  id: string
  cantidad: number
}

export interface CarritoContextoValor {
  lineas: LineaCarrito[]
  totalUnidades: number
  total: number
  anadir: (id: string, cantidad?: number) => void
  cambiarCantidad: (id: string, cantidad: number) => void
  eliminar: (id: string) => void
  vaciar: () => void
}

export const CarritoContext = createContext<CarritoContextoValor | null>(null)