import { describe, it, expect, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import {
    createMemoryRouter,
    RouterProvider,
} from "react-router";

import {store} from "../../../../src/app/store";
import {createAuthGuard} from "../../../../src/features/auth/guards/authGuard";
import {useAppDispatch} from "../../../../src/app/hooks";
import {login, logout} from "../../../../src/features/auth/state/authSlice";
import {UseDispatch} from "react-redux";

const authGuard = createAuthGuard(store);

function renderAt(path: string) {
    const router = createMemoryRouter(
        [
            {
                path: "/signin",
                Component: () => <h1>Signin Page</h1>,
            },
            {
                path: "/dashboard",
                loader: authGuard,
                // avoids React Router's "no HydrateFallback" warning on first load
                HydrateFallback: () => null,
                children: [
                    { index: true, Component: () => <h1>Dashboard</h1> },
                    { path: "users", Component: () => <h1>Users</h1> },
                ],
            },
        ],
        {
            initialEntries: [path],
        }
    );

    render(<RouterProvider router={router} />);

    return router;
}


// all test
describe("Authentication Guard", () => {


    beforeEach(() => {
        sessionStorage.clear();
    });

    it("should redirect unauthenticated users to signin", async () => {
        const router = renderAt("/dashboard");

        expect(await screen.findByText("Signin Page")).toBeInTheDocument();
        expect(router.state.location.pathname).toBe("/signin");
        expect(screen.queryByText("Dashboard")).not.toBeInTheDocument();
    });

    it("should let authenticated users access the dashboard", async () => {

       store. dispatch(login('email@ll.com'))


        const router = renderAt("/dashboard");

        expect(await screen.findByText("Dashboard")).toBeInTheDocument();
        expect(router.state.location.pathname).toBe("/dashboard");
    });

    it("should preserve the original destination in the redirect URL", async () => {
        store. dispatch(logout())

        const router = renderAt("/dashboard/users?q=gan");

        expect(await screen.findByText("Signin Page")).toBeInTheDocument();

        const params = new URLSearchParams(router.state.location.search);
        expect(params.get("redirectTo")).toBe("/dashboard/users?q=gan");
    });
});
