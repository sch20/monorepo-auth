export type AuthResponse = { access_token: string; token_type: 'bearer' };
export type Message = { message: string };


const API = import.meta.env.VITE_API_BASE || 'http://localhost:8000';


async function req<T>(path: string, options: RequestInit = {}): Promise<T> {
const r = await fetch(`${API}${path}`, {
headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
...options,
});
if (!r.ok) throw new Error(await r.text());
return (await r.json()) as T;
}


export const api = {
login: (email: string, password: string) =>
req<AuthResponse>('/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
register: (email: string, password: string) =>
req<Message>('/register', { method: 'POST', body: JSON.stringify({ email, password }) }),
passwordRequest: (email: string) =>
req<Message>('/password/request', { method: 'POST', body: JSON.stringify({ email }) }),
passwordReset: (token: string, password: string) =>
req<Message>('/password/reset', { method: 'POST', body: JSON.stringify({ token, password }) }),
};