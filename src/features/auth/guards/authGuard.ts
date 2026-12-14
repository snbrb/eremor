import type { AppStore } from "../../../app/store.ts";
import {LoaderFunctionArgs, redirect} from "react-router";

export const createAuthGuard =
    (store: AppStore) =>
        ({ request }: LoaderFunctionArgs) => {
            if (!store.getState().auth.isAuthenticated) {
                const url = new URL(request.url);
                throw redirect(
                    `/signin?redirectTo=${encodeURIComponent(url.pathname + url.search)}`
                );
            }
            return null;
        };