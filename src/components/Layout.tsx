import { Outlet } from 'react-router-dom'
import Cabecera from './Cabecera'

function Layout() {
  return (
    <>
      <Cabecera />
      <Outlet />
    </>
  )
}

export default Layout