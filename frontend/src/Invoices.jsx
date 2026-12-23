import { useEffect, useState } from 'react';
import { api } from './api';

const newItem = () => ({ description: '', quantity: 1, price: 0 });
const empty = () => ({ clientId: '', items: [newItem()], tax: 0, discount: 0, dueDate: '' });

export default function Invoices() {
  const [clients, setClients] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [form, setForm] = useState(empty());
  const [editId, setEditId] = useState(null);
  const [view, setView] = useState(null);
  const [msg, setMsg] = useState('');

  const fail = e => setMsg(e.message);
  const load = () => api('/api/invoices').then(setInvoices).catch(fail);
  useEffect(() => {
    api('/api/clients').then(setClients).catch(fail);
    load();
  }, []);

  const changeItem = (index, key, value) => setForm({
    ...form,
    items: form.items.map((it, i) => i === index ? { ...it, [key]: value } : it)
  });

  async function save(e) {
    e.preventDefault();
    try {
      await api(editId ? `/api/invoices/${editId}` : '/api/invoices',
        editId ? 'PUT' : 'POST', form);
      setForm(empty());
      setEditId(null);
      setMsg('Invoice save ho gayi');
      load();
    } catch (err) { fail(err); }
  }

  function edit(inv) {
    setEditId(inv._id);
    setForm({
      clientId: inv.clientId?._id || '', items: inv.items,
      tax: inv.tax, discount: inv.discount, dueDate: inv.dueDate?.slice(0, 10) || ''
    });
  }

  async function change(id, method, body) {
    if (method === 'DELETE' && !window.confirm('Delete karna hai?')) return;
    try {
      await api(`/api/invoices/${id}`, method, body);
      setView(null);
      load();
    } catch (err) { fail(err); }
  }

  const sum = list => list.reduce((s, i) => s + i.total, 0);

  return (
    <div>
      <p><b>Invoices:</b> {invoices.length} | <b>Paid:</b> Rs {sum(invoices.filter(i => i.status === 'Paid'))} | <b>Unpaid:</b> Rs {sum(invoices.filter(i => i.status !== 'Paid'))}</p>

      <h3>{editId ? 'Edit Invoice' : 'New Invoice'}</h3>
      <form onSubmit={save}>
        <select required value={form.clientId}
          onChange={e => setForm({ ...form, clientId: e.target.value })}>
          <option value="">Client chunein</option>
          {clients.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
        </select>
        {form.items.map((it, i) => (
          <div key={i} className="row">
            <input required placeholder="Description" value={it.description}
              onChange={e => changeItem(i, 'description', e.target.value)} />
            <input type="number" min="1" title="Quantity" value={it.quantity}
              onChange={e => changeItem(i, 'quantity', e.target.value)} />
            <input type="number" min="0" title="Price" value={it.price}
              onChange={e => changeItem(i, 'price', e.target.value)} />
          </div>
        ))}
        <button type="button"
          onClick={() => setForm({ ...form, items: [...form.items, newItem()] })}>+ Item</button>
        <label>Tax %<input type="number" min="0" value={form.tax}
          onChange={e => setForm({ ...form, tax: e.target.value })} /></label>
        <label>Discount (Rs)<input type="number" min="0" value={form.discount}
          onChange={e => setForm({ ...form, discount: e.target.value })} /></label>
        <label>Due date<input type="date" value={form.dueDate}
          onChange={e => setForm({ ...form, dueDate: e.target.value })} /></label>
        <button>{editId ? 'Update Invoice' : 'Create Invoice'}</button>
      </form>
      <p>{msg}</p>

      {invoices.map(inv => (
        <div key={inv._id}>
          <b>{inv.invoiceNumber}</b> {inv.clientId?.name} Rs {inv.total}
          <select value={inv.status}
            onChange={e => change(inv._id, 'PUT', { status: e.target.value })}>
            <option>Draft</option><option>Sent</option><option>Paid</option>
          </select>
          <button onClick={() => setView(inv)}>Preview</button>
          <button onClick={() => edit(inv)}>Edit</button>
          <button onClick={() => change(inv._id, 'DELETE')}>Delete</button>
        </div>
      ))}

      {view && (
        <div className="print-area">
          <h2>INVOICE {view.invoiceNumber}</h2>
          <p>Client: {view.clientId?.name}<br />{view.clientId?.address}</p>
          <p>Due: {view.dueDate?.slice(0, 10)} | Status: {view.status}</p>
          <table width="100%">
            <thead><tr><th align="left">Item</th><th>Qty</th><th>Price</th><th>Amount</th></tr></thead>
            <tbody>
              {view.items.map((it, i) => (
                <tr key={i}><td>{it.description}</td><td align="center">{it.quantity}</td>
                  <td align="center">{it.price}</td><td align="center">{it.quantity * it.price}</td></tr>
              ))}
            </tbody>
          </table>
          <p>Tax: {view.tax}% | Discount: Rs {view.discount}</p>
          <h3>Total: Rs {view.total}</h3>
          <button className="no-print" onClick={() => window.print()}>Download PDF</button>
        </div>
      )}
    </div>
  );
}