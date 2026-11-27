export type Categoria = 'monitores' | 'ratones' | 'teclados' | 'alfombrillas' | 'cascos'

export interface Producto {
  id: string
  nombre: string
  marca: string
  categoria: Categoria
  precio: number
  precioOferta?: number
  destacado: boolean
  descripcion: string
  imagen: string
  especificaciones: Record<string, string>
}
