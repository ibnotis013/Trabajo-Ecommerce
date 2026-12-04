import type { Producto } from '../types/producto'
import monitores from './monitores.json'
import ratones from './ratones.json'
import teclados from './teclados.json'
import alfombrillas from './alfombrillas.json'
import cascos from './cascos.json'

export const productos: Producto[] = [
  ...(monitores as unknown as Producto[]),
  ...(ratones as unknown as Producto[]),
  ...(teclados as unknown as Producto[]),
  ...(alfombrillas as unknown as Producto[]),
  ...(cascos as unknown as Producto[]),
]

export function buscarProducto(id: string): Producto | undefined {
  return productos.find((producto) => producto.id === id)
}