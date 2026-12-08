import type { Jugador } from '../types/jugador'
import datos from './jugadores.json'

export const jugadores: Jugador[] = datos as unknown as Jugador[]

export function buscarJugador(id: string): Jugador | undefined {
  return jugadores.find((jugador) => jugador.id === id)
}   