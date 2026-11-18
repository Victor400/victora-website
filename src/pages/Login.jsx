import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const API_BASE_URL = '/api/auth';

export default function Login() {
  const { setUser } = useAuth();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    setError('');
    setIsSubmitting(true);

    try {
      // Initialise the CSRF cookie and obtain a security token.
      const csrfResponse = await fetch(`${API_BASE_URL}/csrf/`, {
        method: 'GET',
        credentials: 'include',
        headers: {
          Accept: 'application/json',
        },
      });

      if (!csrfResponse.ok) {
        throw new Error('Unable to initialise secure login. Please try again.');
      }

      const csrfData = await csrfResponse.json();

      if (!csrfData.csrfToken) {
        throw new Error('Unable to obtain a security token. Please try again.');
      }

      // Submit credentials with the CSRF token and session cookies.
      const response = await fetch(`${API_BASE_URL}/login/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          'X-CSRFToken': csrfData.csrfToken,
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

      if (!data.success || !data.user) {
        setError('Login response was invalid. Please try again.');
        return;
      }

      setUser(data.user);
      window.location.href = '/crm';
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : 'Unable to connect to the server.',
      );
    } finally {
      setIsSubmitting(false);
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
          autoComplete="username"
          required
          className="mb-4 w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
          placeholder="Username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
        />

        <input
          type="password"
          autoComplete="current-password"
          required
          className="mb-4 w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
          placeholder="Password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />

        {error && (
          <p className="mb-4 text-sm text-red-600" role="alert">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-lg bg-slate-900 p-3 font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? 'Signing in...' : 'Login'}
        </button>
      </form>
    </div>
  );
}
