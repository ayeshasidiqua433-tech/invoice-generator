const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export async function api(path, method = 'GET', body) {
  const res = await fetch(API + path, {
    method,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${localStorage.getItem('token')}`
    },
    body: body && JSON.stringify(body)
  });
  const data = await res.json();
    if (res.status === 401) {
    localStorage.removeItem('token');
    window.location.href = '/login';
  }
  if (!res.ok) throw new Error(data.message);
  return data;
}