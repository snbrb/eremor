import { createBrowserRouter, type RouteObject } from "react-router";
import App from "./App";
import HomePage from "./features/home/pages/HomePage";
import SigninPage from "./features/auth/pages/SigninPage.tsx";
import SignupPage from "./features/auth/pages/SignupPage.tsx";
import DashboardPage from "./features/dashboard/pages/DashboardPage";
import UserDetailPage from "./features/dashboard/pages/UserDetailPage";
import SettingsPage from "./features/dashboard/pages/SettingsPage";
import usersLoader from "./features/dashboard/loaders/usersLoader.ts";
import usersAction from "./features/dashboard/actions/usersAction.ts";
import usersShouldRevalidate from "./features/dashboard/loaders/usersShouldRevalidate.ts";
import RootErrorBoundary from "./shared/components/RootErrorBoundy.tsx";
import authGuard from "./features/auth/guards/authGuard.ts";

const routes: RouteObject[] = [
  {
    path: "/",
    Component: App,
    ErrorBoundary: RootErrorBoundary,

    children: [
      { index: true, Component: HomePage },
      { path: "signin", Component: SigninPage },
      { path: "signup", Component: SignupPage },
      {
        path: "dashboard",
        Component: DashboardPage,
        loader: authGuard,
        children: [
          { path: "profile",
            //Component: ProfilePage,

            lazy: async () => {
              const profile = await import('./features/dashboard/pages/ProfilePage')
              return {
                Component: profile.default,
              }
            }
          },
          {
            path: "users",
           // Component: UsersPage, converted to lazy loading
            loader: usersLoader,
            action: usersAction,
            shouldRevalidate: usersShouldRevalidate,
            ErrorBoundary: RootErrorBoundary,

            lazy: async () => {
              const module = await import(
                  "./features/dashboard/pages/UsersPage"
                  );

              return {
                Component: module.default,
              };
            },

          },
          { path: "users/:userId", Component: UserDetailPage },
          { path: "settings", Component: SettingsPage },
        ],
      },
    ],
  },
];

const router = createBrowserRouter(routes);

export default router;
