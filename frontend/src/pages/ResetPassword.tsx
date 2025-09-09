import { useState } from 'react';
import { api } from '../lib/api';
import Form from '../components/Form';


export default function ResetPassword() {
const [token, setToken] = useState('');
const [password, setPassword] = useState('');
const [msg, setMsg] = useState<string | null>(null);


async function onSubmit(e: React.FormEvent) {
e.preventDefault();
if (password.length < 8) { setMsg('Password too short'); return; }
try {
const res = await api.passwordReset(token, password);
setMsg(res.message);
} catch (err: unknown) {
if (err instanceof Error) {
setMsg(err.message);
} else {
setMsg('Reset failed');
}
}
}


return (
<Form title="Reset Password">
<form onSubmit={onSubmit}>
<label>Token</label>
<input value={token} onChange={(e) => setToken(e.target.value)} required />
<label>New password</label>
<input value={password} onChange={(e) => setPassword(e.target.value)} type="password" required />
<div style={{ marginTop: 12 }}>
<button type="submit">Reset</button>
</div>
{msg && <p>{msg}</p>}
</form>
</Form>
);
}