import type { Producto } from '../types/producto'

export function precioFinal(producto: Producto): number {
  return producto.precioOferta ?? producto.precio
}