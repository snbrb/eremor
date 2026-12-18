import { useRef } from "react";
import { NavLink, Outlet, useNavigation, useNavigate} from "react-router";
import { Typography } from "@material-tailwind/react";
import { navLinkClass } from "../../../shared/utilities/navLinkClass.ts";

import {selectEmail} from "../../auth/state/authSelector.ts";
import {useAppDispatch, useAppSelector} from "../../../app/hooks.ts";
import {logout} from "../../auth/state/authSlice.ts";
import {fetchUsers} from "../state/dashboardThunks.ts";
import {selectError, selectLoading, selectUsers} from "../state/dashboardSelector.ts";

export default function DashboardPage() {
    // state and variables
    const navigation  = useNavigation();
    const navigate = useNavigate();
    const email = useAppSelector(state => selectEmail(state));
    const dispatch = useAppDispatch();
    // TEMPORARY: state for the fetchUsers experiment
    const loading = useAppSelector(state => selectLoading(state.dashboard));
    const error = useAppSelector(state => selectError(state.dashboard));
    const users = useAppSelector(state => selectUsers(state.dashboard));

    // keeps the in-flight fetchUsers promise so Cancel Request can call .abort() on it
    const requestRef = useRef<{ abort: (reason?: string) => void } | null>(null);

    const handleFetch = () => {
        const request = dispatch(fetchUsers());
        // if condition() skipped this dispatch, the existing request must stay in the ref
        requestRef.current ??= request;
        void request.then(() => {
            if (requestRef.current === request) requestRef.current = null;
        });
    };

    const handleCancel = () => {
        requestRef.current?.abort("Cancelled by user");
    };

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
        <NavLink to="/dashboard/posts" className={navLinkClass}>Posts</NavLink>
        <span style={{'width': '300px'}}>

        </span>

          <button
              type="button"
              onClick={handleLogout}
              className={navLinkClass({ isActive: false })}
          >
              Logout
          </button>
      </nav>

        <h3>{email}</h3>

        {/* TEMPORARY: fetchUsers experiment, remove once finished */}
        <div className="flex flex-col gap-2 rounded border border-dashed border-gray-400 p-3">
            <button
                type="button"
                onClick={handleFetch}
                // TEMPORARY: disabled={loading} removed to test condition(); restore afterward
                className="self-start rounded border border-gray-300 px-3 py-1 disabled:opacity-50"
            >
                {loading ? "Fetching..." : "Fetch users"}
            </button>
            <button
                type="button"
                onClick={handleCancel}
                disabled={!loading}
                className="self-start rounded border border-gray-300 px-3 py-1 disabled:opacity-50"
            >
                Cancel Request
            </button>
            <button
                type="button"
                // TEMPORARY: five dispatches in the same tick, no fast clicking needed
                onClick={() => { for (let i = 0; i < 5; i++) dispatch(fetchUsers()); }}
                className="self-start rounded border border-gray-300 px-3 py-1"
            >
                Fire 5 fetches at once
            </button>
            <button
                type="button"
                // TEMPORARY: latest-request-wins demo. The OLDER request is slow (3s), the NEWER one fast (0.5s).
                // Expected list: names tagged [fast]. If a [slow] tag ends up in the list, the older response overwrote the newer one.
                onClick={() => {
                    dispatch(fetchUsers({ demo: { delayMs: 3000, tag: "slow" } }));
                    dispatch(fetchUsers({ demo: { delayMs: 500, tag: "fast" } }));
                }}
                className="self-start rounded border border-gray-300 px-3 py-1"
            >
                Demo: slow then fast
            </button>
            <button
                type="button"
                onClick={async () => {


                    // Without unwrap: no throw, you get an action back
                    const result = await dispatch(fetchUsers({ simulateError: true }));
                    console.log(`result type : ${result.type}`);     // "dashboard/fetchUsers/rejected"
                    console.log(`payload of result : ${result.payload}`);  // "Simulated network error"

// With unwrap: now it throws, so you can use try/catch here too
                    try {
                        const users = await dispatch(fetchUsers({ simulateError: true })).unwrap();
                    } catch (err) {
                        console.log(`catch print is ${err}`);           // "Simulated network error"
                    }


                }}
                disabled={loading}
                className="self-start rounded border border-gray-300 px-3 py-1 text-red-600 disabled:opacity-50"
            >
                Fetch users (simulate error)
            </button>
            {loading && <p>Loading users...</p>}
            {error && <p role="alert" className="text-red-600">{error}</p>}
            <ul>
                {users.map(user => <li key={user.id}>{user.name}</li>)}
            </ul>
        </div>
        { page }
    </section>
  );
}
