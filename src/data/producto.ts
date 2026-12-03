import type { Producto } from '../types/producto'
import monitores from './monitores.json'
import ratones from './ratones.json'
import teclados from './teclados.json'
import alfombrillas from './alfombrillas.json'
import cascos from './cascos.json'

export const productos: Producto[] = [
  ...(monitores as Producto[]),
  ...(ratones as Producto[]),
  ...(teclados as Producto[]),
  ...(alfombrillas as Producto[]),
  ...(cascos as Producto[]),
]

export function buscarProducto(id: string): Producto | undefined {
  return productos.find((producto) => producto.id === id)
}