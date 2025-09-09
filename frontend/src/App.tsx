import { Outlet } from 'react-router-dom';
import Nav from './components/Nav';


export default function App() {
return (
<div style={{ maxWidth: 480, margin: '40px auto', padding: 16 }}>
<Nav />
<Outlet />
</div>
);
}