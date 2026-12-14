import type { ActionFunctionArgs } from "react-router";
import { createUser, deleteUser } from "../services/userService";

export default async function usersAction({
    request,
}: ActionFunctionArgs) {

    const formData = await request.formData();
    const intent = formData.get("intent");

    switch (intent) {

        case "create": {
            const name = String(formData.get("name") ?? "").trim();

            if (!name) {
                return { success: false, error: "Name is required" };
            }

            createUser(name);

            return { success: true, error: null };
        }

        case "delete": {
            // artificial delay so the pending state is visible
            await new Promise(resolve => setTimeout(resolve, 2000));

            const id = Number(formData.get("id"));
            const deleted = deleteUser(id);

            return {
                success: deleted,
                error: deleted ? null : "User not found",
            };
        }

        default:
            throw new Response("Invalid operation", { status: 400 });
    }
}
