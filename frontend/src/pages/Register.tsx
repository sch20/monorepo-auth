import { useState } from 'react';
import { api } from '../lib/api';
import { isEmail } from '../lib/validators';
import Form from '../components/Form';


export default function Register() {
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
const res = await api.register(email, password);
setMsg(res.message);
} catch (err: unknown) {
if (err instanceof Error) {
setMsg(err.message);
} else {
setMsg('Registration failed');
}
}
}


return (
<Form title="Register">
<form onSubmit={onSubmit}>
<label>Email</label>
<input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required />
<label>Password</label>
<input value={password} onChange={(e) => setPassword(e.target.value)} type="password" required />
<div style={{ marginTop: 12 }}>
<button type="submit">Create Account</button>
</div>
{msg && <p>{msg}</p>}
</form>
</Form>
);
}