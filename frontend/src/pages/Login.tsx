import { useState } from 'react';
import { api } from '../lib/api';
import { isEmail } from '../lib/validators';
import Form from '../components/Form';


export default function Login() {
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const [msg, setMsg] = useState<string | null>(null);


async function onSubmit(e: React.FormEvent) {
e.preventDefault();
if (!isEmail(email) || password.length < 8) {
setMsg('Invalid email or password length.');
return;
}
try {
const res = await api.login(email, password);
localStorage.setItem('token', res.access_token);
setMsg('Logged in!');
}  catch (err: unknown) {
if (err instanceof Error) {
setMsg(err.message);
} else {
setMsg('Login failed');
}
}
}


return (
<Form title="Login">
<form onSubmit={onSubmit}>
<label>Email</label>
<input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required />
<label>Password</label>
<input value={password} onChange={(e) => setPassword(e.target.value)} type="password" required />
<div style={{ marginTop: 12 }}>
<button type="submit">Login</button>
</div>
{msg && <p>{msg}</p>}
<p style={{ marginTop: 12 }}>
<a href="#" onClick={(e) => { e.preventDefault(); localStorage.removeItem('token'); setMsg('Logged out'); }}>Logout</a>
</p>
</form>
</Form>
);
}