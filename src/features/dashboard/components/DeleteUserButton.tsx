import { useFetcher } from "react-router";

export default function DeleteUserButton({ id }: { id: number }) {

    // each button has its own fetcher, so its pending state is independent
    const fetcher = useFetcher();

    const isDeleting = fetcher.state !== "idle";

    return (
        <fetcher.Form method="post" action="/dashboard/users">

            <input type="hidden" name="intent" value="delete" />
            <input type="hidden" name="id" value={id} />

            <button
                type="submit"
                disabled={isDeleting}
                className="rounded border border-gray-300 px-2 text-sm text-red-600 disabled:opacity-50"
            >
                {isDeleting ? "Deleting..." : "Delete"}
            </button>

        </fetcher.Form>
    );
}
