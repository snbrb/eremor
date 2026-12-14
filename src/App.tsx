import { NavLink, Outlet } from "react-router";
import { navLinkClass } from "./shared/utilities/navLinkClass.ts";

function App() {
  return (
    <div className="flex flex-col gap-4 p-4">
      <nav className="flex gap-4">
        <NavLink to="/" end className={navLinkClass}>Home</NavLink>
        <NavLink to="/signin" className={navLinkClass}>Signin</NavLink>
        <NavLink to="/signup" className={navLinkClass}>Signup</NavLink>
        <NavLink to="/dashboard" className={navLinkClass}>Dashboard</NavLink>
      </nav>
      <main className="flex flex-col items-center justify-center gap-2">
        <Outlet />
      </main>
    </div>
  )
}
export default App
