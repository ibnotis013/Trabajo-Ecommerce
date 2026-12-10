# Clutch Gear

Tienda online de periféricos competitivos para Counter-Strike 2: monitores, ratones, teclados, alfombrillas y cascos, con el equipo que usan los jugadores profesionales.

Proyecto de la asignatura Desarrollo Web en Entorno Cliente (DAW, 2º curso), hecho con React y TypeScript.

## Tecnologías

- React 19 y TypeScript
- Vite 7 como herramienta de desarrollo y compilación
- React Router para la navegación entre páginas
- CSS propio (sin librerías de estilos), con variables CSS y diseño responsive
- Datos en archivos JSON dentro del proyecto

## Requisitos previos

- **Node.js 20.19 o superior** (o 22.12 o superior). Se descarga desde https://nodejs.org, versión LTS.
- **npm**, que se instala junto con Node.js.
- **Git**, para clonar el repositorio.

Para comprobar las versiones instaladas:

```bash
node -v
npm -v
git --version
```

## Instalación paso a paso

1. Clona el repositorio:

   ```bash
   git clone https://github.com/ibnotis013/Trabajo-Ecommerce.git
   ```

2. Entra en la carpeta del proyecto:

   ```bash
   cd Trabajo-Ecommerce
   ```

3. Instala las dependencias (puede tardar uno o dos minutos):

   ```bash
   npm install
   ```

4. Arranca el servidor de desarrollo:

   ```bash
   npm run dev
   ```

5. Abre en el navegador la dirección que aparece en la terminal, normalmente http://localhost:5173.

Para detener el servidor, pulsa `Ctrl + C` en la terminal.

### Problemas habituales en Windows

- **`npm` no se reconoce como comando:** Node.js no está instalado o la terminal se abrió antes de instalarlo. Instálalo, cierra la terminal (y VS Code) y abre una nueva.
- **PowerShell dice que la ejecución de scripts está deshabilitada:** ejecuta una sola vez

  ```powershell
  Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
  ```

  o usa el símbolo del sistema (`cmd`) en lugar de PowerShell.
- **Error de versión de Node:** actualiza a la versión LTS más reciente.

## Scripts disponibles

| Comando | Qué hace |
|---|---|
| `npm run dev` | Arranca el servidor de desarrollo con recarga automática |
| `npm run build` | Comprueba los tipos y genera la versión de producción en `dist/` |
| `npm run preview` | Sirve la versión de producción para probarla en local |
| `npm run imagenes` | Regenera las ilustraciones SVG de los productos |

## Funcionalidades

- **Inicio:** descripción de la tienda, 8 productos destacados, tienda física con dirección inventada, horario y mapa, y datos de contacto y redes sociales en el pie de página.
- **Catálogo:** todos los productos en rejilla con paginación (8 por página) y buscador por nombre, marca y descripción. La búsqueda se aplica al pulsar el botón "Buscar" y no distingue mayúsculas ni tildes.
- **Detalle de producto:** imagen, precio (con oferta si la tiene), descripción, tabla de especificaciones según el tipo de producto y botón para añadir al carrito.
- **Carrito:** cambio de cantidades, eliminar un producto y vaciar el carrito (ambos con confirmación), y precio total. El contenido se conserva al recargar la página porque se guarda en `localStorage`. El contador de la cabecera muestra las unidades.
- **Jugadores:** ficha de cada jugador profesional con sus ajustes y su equipo, enlazado a los productos de la tienda, con un botón para añadir todo su setup al carrito.
- **Página 404** para rutas que no existen.
- **Diseño responsive** con menú hamburguesa en móvil y paleta oscura con rojo.

## Estructura del proyecto

```text
Trabajo-Ecommerce/
├── public/
│   └── img/productos/        Imágenes de los productos (SVG)
├── scripts/
│   └── generar-imagenes.mjs  Generador de las ilustraciones
├── src/
│   ├── components/           Cabecera, pie, tarjetas, paginación...
│   ├── context/              Estado del carrito
│   ├── data/                 JSON de productos y jugadores
│   ├── hooks/                Hook useCarrito
│   ├── pages/                Una página por ruta
│   ├── styles/               CSS propio de cada parte
│   ├── types/                Tipos de TypeScript
│   ├── utils/                Formato de precios y textos
│   ├── App.tsx               Rutas de la aplicación
│   └── main.tsx              Punto de entrada
├── index.html
└── package.json
```

## Datos

Los productos están en `src/data/monitores.json`, `ratones.json`, `teclados.json`, `alfombrillas.json` y `cascos.json`, y los jugadores en `jugadores.json`. Cada jugador enlaza sus periféricos por el `id` del producto.

Para añadir un producto, se agrega un objeto al JSON de su categoría con los mismos campos que los demás y, si es necesario, su imagen en `public/img/productos/`.

## Imágenes

Las imágenes son ilustraciones propias en SVG generadas con `scripts/generar-imagenes.mjs`, no fotografías oficiales de los fabricantes. Si falta una imagen, la tienda muestra el nombre de la marca en su lugar.

## Notas

- Los precios, la tienda física y los datos de contacto son ficticios.
- La información de jugadores y periféricos es orientativa: los profesionales cambian de equipo y de material con frecuencia.
- Marcas y modelos pertenecen a sus respectivos propietarios; el proyecto es solo académico.

## Autor

ibnotis013 · DAW, 2º curso