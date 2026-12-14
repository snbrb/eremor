// is authenticated user
export function isAuthenticated(): boolean {
    return sessionStorage.getItem("authenticated") === "true";
}

// Placeholder for login
export function login(): void {
    sessionStorage.setItem("authenticated", "true");
}

// placeholder logout
export function logout(): void {
    sessionStorage.removeItem("authenticated");
}