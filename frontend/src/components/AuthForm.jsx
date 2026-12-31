import React, { useState } from 'react';
import { api } from '../api.js';

export default function AuthForm({ onLogin }) {
  const [register, setRegister] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  function change(e) { setForm({ ...form, [e.target.name]: e.target.value }); }
  async function submit(e) {
    e.preventDefault();
    setBusy(true); setError(''); setMessage('');
    try {
      const result = await api(register ? '/auth/register' : '/auth/login', 'POST', form);
      if (register) {
        setRegister(false); setMessage(result.message); setForm({ ...form, password: '' });
      } else onLogin(result);
    } catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }
  return <section className="auth card">
    <h1>JobTrack</h1><p>Keep your job applications organized.</p>
    <h2>{register ? 'Create account' : 'Log in'}</h2>
    {message && <p role="status" className="success">{message}</p>}
    {error && <p role="alert" className="error">{error}</p>}
    <form onSubmit={submit}>
      {register && <label>Name<input name="name" value={form.name} onChange={change} required maxLength={80} /></label>}
      <label>Email<input type="email" name="email" value={form.email} onChange={change} required /></label>
      <label>Password<input type="password" name="password" value={form.password} onChange={change} required minLength={8} /></label>
      <button disabled={busy}>{busy ? 'Please wait…' : register ? 'Register' : 'Log in'}</button>
    </form>
    <button className="link" onClick={() => { setRegister(!register); setMessage(''); setError(''); }} disabled={busy}>{register ? 'Already registered? Log in' : 'New here? Register'}</button>
  </section>;
}
