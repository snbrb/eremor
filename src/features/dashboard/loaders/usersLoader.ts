
import type { LoaderFunctionArgs } from "react-router";
import { getUsers } from "../services/userService.ts";

async function usersLoader ({request, params, context}: LoaderFunctionArgs) {
    console.log("usersLoader", request, params, context);

    // fires when the router cancels this load, e.g. you navigate elsewhere before it finishes
    request.signal.addEventListener("abort", () => {
        console.log("usersLoader aborted", request.url);
    }, { once: true });

    await new Promise(resolve => setTimeout(resolve, 2000));

    return getUsers();
}
export default  usersLoader