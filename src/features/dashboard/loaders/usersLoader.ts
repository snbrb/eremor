
import type { LoaderFunctionArgs } from "react-router";
import type {User} from "../types/userType.ts";

async function usersLoader ({request, params, context}: LoaderFunctionArgs) {
    console.log("usersLoader", request, params, context);
    await new Promise(resolve => setTimeout(resolve, 2000));

    //users info
    const users : User[] = [
        { id: 1, name: "Sarah" },
        { id: 2, name: "Jon" },
        { id: 3, name: "Gandalf" },
        { id: 4, name: "Thorin" },
    ];

    return users;
}
export default  usersLoader