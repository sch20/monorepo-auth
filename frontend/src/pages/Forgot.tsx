import { useState } from 'react';
import { api } from '../lib/api';
import { isEmail } from '../lib/validators';
import Form from '../components/Form';


export default function Forgot() {
const [email, setEmail] = useState('');
const [msg, setMsg] = useState<string | null>(null);


async function onSubmit(e: React.FormEvent) {
e.preventDefault();
if (!isEmail(email)) { setMsg('Invalid email'); return; }
try {
const res = await api.passwordRequest(email);
setMsg(res.message);
} catch {
setMsg('If an account exists, a reset link has been sent.');
}
}


return (
<Form title="Forgot Password">
<form onSubmit={onSubmit}>
<label>Email</label>
<input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required />
<div style={{ marginTop: 12 }}>
<button type="submit">Send reset link</button>
</div>
{msg && <p>{msg}</p>}
</form>
</Form>
);
}