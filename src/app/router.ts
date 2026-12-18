import { createBrowserRouter, type RouteObject } from "react-router";
import App from "../App.tsx";
import HomePage from "../features/home/pages/HomePage.tsx";
import SigninPage from "../features/auth/pages/SigninPage.tsx";
import SignupPage from "../features/auth/pages/SignupPage.tsx";
import DashboardPage from "../features/dashboard/pages/DashboardPage.tsx";
import UserDetailPage from "../features/dashboard/pages/UserDetailPage.tsx";
import SettingsPage from "../features/dashboard/pages/SettingsPage.tsx";
import usersLoader from "../features/dashboard/loaders/usersLoader.ts";
import usersAction from "../features/dashboard/actions/usersAction.ts";
import usersShouldRevalidate from "../features/dashboard/loaders/usersShouldRevalidate.ts";
import RootErrorBoundary from "../shared/components/RootErrorBoundy.tsx";
import  {createAuthGuard} from "../features/auth/guards/authGuard.ts";
import {store} from "./store.ts";
import PostPage from "../features/dashboard/pages/postPage.tsx";
import PostDetailPage from "../features/dashboard/pages/PostDetailPage.tsx";


const authGuard = createAuthGuard(store);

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
              const profile = await import('../features/dashboard/pages/ProfilePage.tsx')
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
                  "../features/dashboard/pages/UsersPage.tsx"
                  );

              return {
                Component: module.default,
              };
            },

          },
          { path: "users/:userId", Component: UserDetailPage },
          { path: "settings", Component: SettingsPage },
          {path: "posts", Component: PostPage},
          {path: "posts/:postId", Component: PostDetailPage}
        ],
      },
    ],
  },
];

const router = createBrowserRouter(routes);

export default router;
