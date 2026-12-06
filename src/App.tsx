import { BrowserRouter, Route, Routes } from 'react-router-dom'
import CarritoProvider from './context/CarritoProvider'
import Layout from './components/Layout'
import Inicio from './pages/Inicio'
import Catalogo from './pages/Catalogo'
import DetalleProducto from './pages/DetalleProducto'
import Carrito from './pages/Carrito'
import Jugadores from './pages/Jugadores'
import DetalleJugador from './pages/DetalleJugador'
import NoEncontrada from './pages/NoEncontrada'

function App() {
  return (
    <BrowserRouter>
      <CarritoProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Inicio />} />
            <Route path="/catalogo" element={<Catalogo />} />
            <Route path="/producto/:id" element={<DetalleProducto />} />
            <Route path="/carrito" element={<Carrito />} />
            <Route path="/jugadores" element={<Jugadores />} />
            <Route path="/jugadores/:id" element={<DetalleJugador />} />
            <Route path="*" element={<NoEncontrada />} />
          </Route>
        </Routes>
      </CarritoProvider>
    </BrowserRouter>
  )
}

export default App