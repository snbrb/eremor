import { createBrowserRouter, type RouteObject } from "react-router";
import App from "./App";
import HomePage from "./features/home/pages/HomePage";
import LoginPage from "./features/auth/pages/LoginPage";
import RegistrationPage from "./features/auth/pages/RegistrationPage";
import DashboardPage from "./features/dashboard/pages/DashboardPage";
import ProfilePage from "./features/dashboard/pages/ProfilePage";
import UsersPage from "./features/dashboard/pages/UsersPage";
import UserDetailPage from "./features/dashboard/pages/UserDetailPage";
import SettingsPage from "./features/dashboard/pages/SettingsPage";
import usersLoader from "./features/dashboard/loaders/usersLoader.ts";
import usersAction from "./features/dashboard/actions/usersAction.ts";
import usersShouldRevalidate from "./features/dashboard/loaders/usersShouldRevalidate.ts";
import RouteErrorBoundary from "./shared/components/RouteErrorBoundy.tsx";

const routes: RouteObject[] = [
  {
    path: "/",
    Component: App,
    children: [
      { index: true, Component: HomePage },
      { path: "login", Component: LoginPage },
      { path: "register", Component: RegistrationPage },
      {
        path: "dashboard",
        Component: DashboardPage,
        children: [
          { path: "profile", Component: ProfilePage },
          {
            path: "users",
            Component: UsersPage,
            loader: usersLoader,
            action: usersAction,
            shouldRevalidate: usersShouldRevalidate,
            ErrorBoundary: RouteErrorBoundary,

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
