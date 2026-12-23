import Admin from './Admin';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './Login';
import Clients from './Clients';
import Invoices from './Invoices';

function Dashboard() {
  if (!localStorage.getItem('token')) return <Navigate to="/login" />;

  const logout = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  return (
    <div>
      <h2>Invoice Generator Dashboard</h2>
      <button onClick={logout}>Logout</button>
      <Clients />
      <Invoices />
      {localStorage.getItem('role') === 'admin' && <Admin />}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}