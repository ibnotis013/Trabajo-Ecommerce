import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Inicio from './pages/Inicio'
import Catalogo from './pages/Catalogo'
import DetalleProducto from './pages/DetalleProducto'
import Carrito from './pages/Carrito'
import Jugadores from './pages/Jugadores'
import DetalleJugador from './pages/DetalleJugador'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/catalogo" element={<Catalogo />} />
        <Route path="/producto/:id" element={<DetalleProducto />} />
        <Route path="/carrito" element={<Carrito />} />
        <Route path="/jugadores" element={<Jugadores />} />
        <Route path="/jugadores/:id" element={<DetalleJugador />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App