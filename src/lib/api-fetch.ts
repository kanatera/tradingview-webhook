// fetch() for session-protected /api routes, for client components.
// On 401 (expired, or replaced by a login elsewhere) it goes to /login and never settles,
// so callers don't process the error body while the page is navigating away.
// Don't use it for /api/webhook or /api/auth/login, where 401 means a wrong secret or password.
export async function apiFetch(input: string, init?: RequestInit): Promise<Response> {
    const res = await fetch(input, init);
    if (res.status === 401) {
        window.location.assign("/login");
        return new Promise<Response>(() => {});
    }
    return res;
}
