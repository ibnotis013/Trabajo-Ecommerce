import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..')
const categorias = ['monitores', 'ratones', 'teclados', 'alfombrillas', 'cascos']

const ROJO = '#e10600'
const CLARO = '#ececf1'
const GRIS = '#9a9aa5'
const SUPERFICIE = '#17171b'
const OSCURO = '#2a2a30'

function escapar(texto) {
  return texto
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

const iconos = {
  monitores: () => `
    <rect x="70" y="50" width="260" height="160" rx="10" fill="${SUPERFICIE}" stroke="${CLARO}" stroke-width="5"/>
    <rect x="84" y="64" width="232" height="132" rx="4" fill="#0d0d0f"/>
    <circle cx="200" cy="130" r="26" fill="none" stroke="${ROJO}" stroke-width="4"/>
    <path d="M200 90v24M200 146v24M160 130h24M216 130h24" stroke="${ROJO}" stroke-width="4" stroke-linecap="round"/>
    <rect x="188" y="210" width="24" height="34" fill="${GRIS}"/>
    <rect x="140" y="242" width="120" height="12" rx="6" fill="${GRIS}"/>`,

  ratones: () => `
    <path d="M200 50C150 50 135 90 135 140C135 200 155 245 200 245C245 245 265 200 265 140C265 90 250 50 200 50Z" fill="${SUPERFICIE}" stroke="${CLARO}" stroke-width="5"/>
    <path d="M200 50V118M137 118H263" stroke="${CLARO}" stroke-width="4" fill="none"/>
    <rect x="191" y="72" width="18" height="34" rx="9" fill="${ROJO}"/>`,

  teclados: () => {
    let teclas = ''
    for (let fila = 0; fila < 3; fila += 1) {
      for (let col = 0; col < 10; col += 1) {
        const resaltada = fila === 1 && col === 2
        teclas += `<rect x="${78 + col * 25}" y="${110 + fila * 26}" width="21" height="21" rx="4" fill="${resaltada ? ROJO : OSCURO}"/>`
      }
    }
    return `
    <rect x="60" y="95" width="280" height="118" rx="12" fill="${SUPERFICIE}" stroke="${CLARO}" stroke-width="5"/>
    ${teclas}
    <rect x="110" y="190" width="180" height="14" rx="6" fill="${OSCURO}"/>`
  },

  alfombrillas: () => `
    <rect x="55" y="70" width="290" height="170" rx="20" fill="${SUPERFICIE}" stroke="${CLARO}" stroke-width="5"/>
    <ellipse cx="200" cy="148" rx="52" ry="32" fill="none" stroke="${OSCURO}" stroke-width="6"/>
    <rect x="75" y="214" width="250" height="8" rx="4" fill="${ROJO}"/>`,

  cascos: () => `
    <path d="M110 170V140C110 85 150 55 200 55C250 55 290 85 290 140V170" fill="none" stroke="${CLARO}" stroke-width="10" stroke-linecap="round"/>
    <rect x="88" y="150" width="46" height="80" rx="16" fill="${SUPERFICIE}" stroke="${CLARO}" stroke-width="4"/>
    <rect x="266" y="150" width="46" height="80" rx="16" fill="${SUPERFICIE}" stroke="${CLARO}" stroke-width="4"/>
    <rect x="98" y="172" width="10" height="36" rx="5" fill="${ROJO}"/>
    <rect x="292" y="172" width="10" height="36" rx="5" fill="${ROJO}"/>
    <path d="M100 230C100 258 135 262 165 252" fill="none" stroke="${GRIS}" stroke-width="5" stroke-linecap="round"/>`,
}

function crearSvg(producto) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" role="img" aria-label="${escapar(producto.nombre)}">
  <g transform="translate(40 -8) scale(0.8)">${iconos[producto.categoria]()}</g>
  <text x="200" y="240" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="700" letter-spacing="3" fill="${ROJO}">${escapar(producto.marca.toUpperCase())}</text>
  <text x="200" y="268" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="19" font-weight="700" fill="${CLARO}">${escapar(producto.nombre)}</text>
</svg>
`
}

let total = 0

for (const categoria of categorias) {
  const ruta = join(raiz, 'src', 'data', `${categoria}.json`)
  const productos = JSON.parse(readFileSync(ruta, 'utf8'))

  for (const producto of productos) {
    const destino = join(raiz, 'public', producto.imagen)
    mkdirSync(dirname(destino), { recursive: true })
    writeFileSync(destino, crearSvg(producto), 'utf8')
    total += 1
  }
}

console.log(`${total} imágenes generadas en public/img/productos`)