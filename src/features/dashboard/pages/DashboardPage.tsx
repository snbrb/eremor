import { NavLink, Outlet, useNavigation, useNavigate} from "react-router";
import { Typography } from "@material-tailwind/react";
import { navLinkClass } from "../../../shared/utilities/navLinkClass.ts";
import {selectEmail} from "../../auth/state/authSelector.ts";
import {useAppDispatch, useAppSelector} from "../../../app/hooks.ts";
import {logout} from "../../auth/state/authSlice.ts";

export default function DashboardPage() {
    // state and variables
    const navigation  = useNavigation();
    const navigate = useNavigate();
    const email = useAppSelector(state => selectEmail(state.auth));
    const dispatch = useAppDispatch();

    //check if any page is in loading state
    let page;
    if(navigation.state === 'loading'){
        page =  <p>Loading...</p>;
    } else {
        page = <Outlet />;
    }



    // execute logout
    const handleLogout = () => {
        dispatch(logout())
        navigate("/signin", { replace: true });
    };


    //navigation and dynamic page
  return (
    <section className="flex flex-col gap-4">
      <Typography type="h2">Dashboard</Typography>
      <nav className="flex gap-4">
        <NavLink to="/dashboard" end className={navLinkClass}>Overview</NavLink>
        <NavLink to="/dashboard/profile" className={navLinkClass}>Profile</NavLink>
        <NavLink to="/dashboard/users" className={navLinkClass}>Users</NavLink>
        <NavLink to="/dashboard/settings" className={navLinkClass}>Settings</NavLink>
          <button
              type="button"
              onClick={handleLogout}
              className={navLinkClass({ isActive: false })}
          >
              Logout
          </button>
      </nav>

        <h3>{email}</h3>
        { page }
    </section>
  );
}
