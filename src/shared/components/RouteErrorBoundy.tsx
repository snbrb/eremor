import {
    isRouteErrorResponse,
    useRouteError,
    Link,
} from "react-router";

function RouteErrorBoundary() {

    // error catching
    const error = useRouteError();

    if (isRouteErrorResponse(error)) {
        return (
            <div>
                <h1>{error.status}</h1>
                <p>{error.statusText}</p>
                <Link to="/">Back to home</Link>
            </div>
        );
    }

    return (
        <div>
            <h1>Something went wrong</h1>
            <Link to="/">Back to home</Link>
        </div>
    );
}

export default RouteErrorBoundary;