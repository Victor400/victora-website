import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { setUser } = useAuth();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      const response = await fetch('http://127.0.0.1:8000/api/auth/login/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({
          username,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || 'Login failed.');
        return;
      }

      setUser(data.user);

      window.location.href = '/crm';
    } catch {
      setError('Unable to connect to the server.');
    }
  }

  return (
    <div className="mx-auto mt-20 max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <h1 className="mb-2 text-3xl font-bold text-slate-950">CRM Login</h1>

      <p className="mb-6 text-sm text-slate-600">
        Sign in to access the Victora CRM Dashboard.
      </p>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          className="mb-4 w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
          placeholder="Username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
        />

        <input
          type="password"
          className="mb-4 w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
          placeholder="Password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />

        {error && <p className="mb-4 text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          className="w-full rounded-lg bg-slate-900 p-3 font-semibold text-white transition hover:bg-slate-800"
        >
          Login
        </button>
      </form>
    </div>
  );
}
