// is authenticated user
export function isAuthenticated(): boolean {
    return sessionStorage.getItem("authenticated") === "true";
}

// Placeholder for login
export function loginApi(): void {
    sessionStorage.setItem("authenticated", "true");
}

// placeholder logout
export function logoutApi(): void {
    sessionStorage.removeItem("authenticated");
}