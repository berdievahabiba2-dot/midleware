import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { api, setToken } from '../api';

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: 'admin@shop.tj', password: '' });

  const login = useMutation({
    mutationFn: () => api('/auth/login', { method: 'POST', body: form }),
    onSuccess: (data) => { setToken(data.token); navigate('/'); },
  });

  const submit = (e) => { e.preventDefault(); login.mutate(); };

  return (
    <div className="login">
      <form className="card" onSubmit={submit}>
        <h2>Вуруд ба админка</h2>
        <label>Email
          <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </label>
        <label>Парол
          <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        </label>
        {login.isError && <p className="error">{login.error.message}</p>}
        <button className="primary" disabled={login.isPending}>Ворид шудан</button>
      </form>
    </div>
  );
}
