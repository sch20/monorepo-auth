import { Link } from 'react-router-dom';


export default function Nav() {
const s = { marginRight: 12 } as const;
return (
<nav style={{ marginBottom: 24 }}>
<Link to="/login" style={s}>Login</Link>
<Link to="/register" style={s}>Register</Link>
<Link to="/forgot" style={s}>Forgot</Link>
<Link to="/dashboard" style={s}>Dashboard</Link>
</nav>
);
}