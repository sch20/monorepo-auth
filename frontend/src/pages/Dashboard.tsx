export default function Dashboard() {
const tok = localStorage.getItem('token');
return (
<div>
<h2>Dashboard</h2>
<p>Stored token (for demo): {tok ? tok.slice(0, 12) + '…' : '(none)'} </p>
</div>
);
}