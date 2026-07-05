const AUTH_KEY = "dclaw_auth";

export function isAuthenticated() {
    try {
        const raw = localStorage.getItem(AUTH_KEY);
        if (!raw) return false;

        const data = JSON.parse(raw);
        return Boolean(data?.employeeId && data?.singleId);
    } catch {
        return false;
    }
}

export function getAuthData() {
    try {
        return JSON.parse(localStorage.getItem(AUTH_KEY));
    } catch {
        return null;
    }
}

export function logout() {
    localStorage.removeItem(AUTH_KEY);
}