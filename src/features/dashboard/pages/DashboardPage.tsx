import { NavLink, Outlet } from "react-router";
import { Typography } from "@material-tailwind/react";
import { navLinkClass } from "../../../navLinkClass";

export default function DashboardPage() {
  return (
    <section className="flex flex-col gap-4">
      <Typography type="h2">Dashboard</Typography>
      <nav className="flex gap-4">
        <NavLink to="/dashboard" end className={navLinkClass}>Overview</NavLink>
        <NavLink to="/dashboard/profile" className={navLinkClass}>Profile</NavLink>
        <NavLink to="/dashboard/users" className={navLinkClass}>Users</NavLink>
        <NavLink to="/dashboard/settings" className={navLinkClass}>Settings</NavLink>
      </nav>
      <Outlet />
    </section>
  );
}
