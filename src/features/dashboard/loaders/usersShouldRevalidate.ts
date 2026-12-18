import type { ShouldRevalidateFunctionArgs } from "react-router";

// user should revalidate
export default function usersShouldRevalidate({
    currentUrl,
    nextUrl,
    formMethod,
    defaultShouldRevalidate,
}: ShouldRevalidateFunctionArgs) {

    // if not form method and url are same and search has not change
    if (
        !formMethod &&
        currentUrl.pathname === nextUrl.pathname &&
        currentUrl.search !== nextUrl.search
    ) {
        return false;
    }

    return defaultShouldRevalidate;
}