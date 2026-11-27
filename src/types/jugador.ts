export interface Setup {
  raton?: string
  monitor?: string
  teclado?: string
  alfombrilla?: string
  cascos?: string
}

export interface Jugador {
  id: string
  nick: string
  nombre: string
  equipo: string
  pais: string
  rol: string
  dpi: number
  sensibilidad: number
  resolucion: string
  setup: Setup
}
