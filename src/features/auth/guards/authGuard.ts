import {redirect} from "react-router";
import type { LoaderFunctionArgs } from "react-router";
import { isAuthenticated } from "../services/authService.ts";

// check if user is not authenticated, redirect to login
function authGuard({request}: LoaderFunctionArgs) {
    if (!isAuthenticated()) {
        const url = new URL(request.url);

        throw redirect(
            `/signin?redirectTo=${encodeURIComponent(
                url.pathname + url.search
            )}`
        );
    }

    return null;
}

export default authGuard;