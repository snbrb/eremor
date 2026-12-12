import type { ActionFunctionArgs } from "react-router";
import { createUser } from "../services/userService";

export default async function usersAction({
    request,
}: ActionFunctionArgs) {

    const formData = await request.formData();
    const name = String(formData.get("name") ?? "").trim();

    if (!name) {
        return {
            success: false,
            error: "Name is required",
        };
    }

    createUser(name);

    return {
        success: true,
        error: null,
    };
}
