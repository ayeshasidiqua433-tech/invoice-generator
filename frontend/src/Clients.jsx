import { useEffect, useState } from 'react';
import { api } from './api';

const empty = { name: '', email: '', phone: '', address: '' };

export default function Clients() {
  const [clients, setClients] = useState([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [msg, setMsg] = useState('');

  const load = () => api('/api/clients').then(setClients).catch(e => setMsg(e.message));
  useEffect(() => { load(); }, []);

  async function save(e) {
    e.preventDefault();
    try {
      await api(editId ? `/api/clients/${editId}` : '/api/clients',
        editId ? 'PUT' : 'POST', form);
      setForm(empty);
      setEditId(null);
      setMsg('Save ho gaya');
      load();
    } catch (err) { setMsg(err.message); }
  }

  function edit(c) {
    setEditId(c._id);
    setForm({ name: c.name, email: c.email || '', phone: c.phone || '', address: c.address || '' });
  }

  async function remove(id) {
    if (!window.confirm('Delete karna hai?')) return;
    try { await api(`/api/clients/${id}`, 'DELETE'); load(); }
    catch (err) { setMsg(err.message); }
  }

  return (
    <div>
      <h3>Clients</h3>
      <form onSubmit={save}>
        {Object.keys(empty).map(key => (
          <input key={key} placeholder={key} value={form[key]} required={key === 'name'}
            onChange={e => setForm({ ...form, [key]: e.target.value })} />
        ))}
        <button>{editId ? 'Update Client' : 'Add Client'}</button>
      </form>
      <p>{msg}</p>
      {clients.map(c => (
        <div key={c._id}>
          <b>{c.name}</b> {c.phone} {c.email}
          <button onClick={() => edit(c)}>Edit</button>
          <button onClick={() => remove(c._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}