import { useState } from 'react';
import { apiFetch } from '../api/api';

export default function Login({ onLogin }: any) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = async () => {
  const res = await apiFetch('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password })
  });

  console.log('LOGIN RESPONSE:', res);

  // ✅ Correct extraction
  const role = res.role || res.user?.role;

  if (!role) {
    alert('Login failed: role missing from response');
    return;
  }

  localStorage.setItem('token', res.token);
  localStorage.setItem('role', role);

  onLogin(role); // ✅ THIS triggers dashboard render
};


    return (
        <div>
            <h2>Login</h2>
            <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
            <input placeholder="Password" type="password" onChange={e => setPassword(e.target.value)} />
            <button onClick={handleLogin}>Login</button>
        </div>
    );
}