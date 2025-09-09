import React from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import App from './App';
import Login from './pages/Login';
import Register from './pages/Register';
import Forgot from './pages/Forgot';
import ResetPassword from './pages/ResetPassword';
import Dashboard from './pages/Dashboard';


const router = createBrowserRouter([
{
path: '/',
element: <App />,
children: [
{ path: '/', element: <Login /> },
{ path: '/login', element: <Login /> },
{ path: '/register', element: <Register /> },
{ path: '/forgot', element: <Forgot /> },
{ path: '/reset-password', element: <ResetPassword /> },
{ path: '/dashboard', element: <Dashboard /> },
],
},
]);


createRoot(document.getElementById('root')!).render(
<React.StrictMode>
<RouterProvider router={router} />
</React.StrictMode>
);