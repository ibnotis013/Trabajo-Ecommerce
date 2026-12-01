import { Outlet } from 'react-router-dom'
import Cabecera from './Cabecera'
import Pie from './Pie'
import '../styles/layout.css'

function Layout() {
  return (
    <div className="layout">
      <Cabecera />
      <Outlet />
      <Pie />
    </div>
  )
}

export default Layout