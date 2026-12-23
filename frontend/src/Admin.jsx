import { useEffect, useState } from 'react';
import { api } from './api';

export default function Admin() {
  const [users, setUsers] = useState([]);
  useEffect(() => { api('/api/admin/users').then(setUsers).catch(console.error); }, []);

  return (
    <div>
      <h3>Admin: All Users</h3>
      {users.map(u => <p key={u._id}>{u.name} | {u.email} | {u.role}</p>)}
    </div>
  );
}