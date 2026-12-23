import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from './api';

export default function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [msg, setMsg] = useState('');
  const navigate = useNavigate();

  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    try {
      if (isRegister) {
        await api('/api/auth/register', 'POST', form);
        setIsRegister(false);
        setMsg('Account ban gaya, ab login karein');
      } else {
        const data = await api('/api/auth/login', 'POST', form);
        localStorage.setItem('token', data.token);
        localStorage.setItem('role', data.role);
        navigate('/');
      }
    } catch (err) {
      setMsg(err.message);
    }
  }

  return (
    <form onSubmit={submit}>
      <h2>{isRegister ? 'Register' : 'Login'}</h2>
      {isRegister && <input name="name" placeholder="Name" onChange={change} />}
      <input name="email" type="email" placeholder="Email" onChange={change} />
      <input name="password" type="password" placeholder="Password" onChange={change} />
      <button>{isRegister ? 'Register' : 'Login'}</button>
      <button type="button" onClick={() => setIsRegister(!isRegister)}>
        {isRegister ? 'Login par jayein' : 'Naya account banayein'}
      </button>
      <p>{msg}</p>
    </form>
  );
}
