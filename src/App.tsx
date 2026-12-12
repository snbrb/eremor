import { NavLink, Outlet } from "react-router";
import { navLinkClass } from "./navLinkClass";
import './App.css'

function App() {
  return (
    <div className="flex flex-col gap-4 p-4">
      <nav className="flex gap-4">
        <NavLink to="/" end className={navLinkClass}>Home</NavLink>
        <NavLink to="/login" className={navLinkClass}>Login</NavLink>
        <NavLink to="/register" className={navLinkClass}>Register</NavLink>
        <NavLink to="/dashboard" className={navLinkClass}>Dashboard</NavLink>
      </nav>
      <main>
        <Outlet />
      </main>
    </div>
  )
}
export default App
