import React, { useEffect, useState } from 'react';
import AuthForm from './components/AuthForm.jsx';
import ApplicationForm from './components/ApplicationForm.jsx';
import Dashboard from './components/Dashboard.jsx';
import { api } from './api.js';

export default function App() {
  // Store the token in memory. Refreshing the browser requires logging in again.
  const [session, setSession] = useState(null);
  const [applications, setApplications] = useState([]);
  const [editing, setEditing] = useState(null);
  const [formVersion, setFormVersion] = useState(0);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [busy, setBusy] = useState(false);

  function logout() {
    setSession(null); setApplications([]); setEditing(null); setError('');
  }
  function handleError(err) {
    if (err.status === 401) { logout(); return; }
    setError(err.message);
  }
  useEffect(() => {
    if (!session) return;
    let cancelled = false;
    setLoading(true); setError('');
    api('/jobs', 'GET', undefined, session.token)
      .then(data => { if (!cancelled) setApplications(data); })
      .catch(err => { if (!cancelled) handleError(err); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [session]);

  async function save(form) {
    setBusy(true); setError('');
    try {
      const data = { company: form.company, role: form.role, status: form.status };
      const item = await api(editing ? '/jobs/' + editing._id : '/jobs', editing ? 'PUT' : 'POST', data, session.token);
      setApplications(previous => editing ? previous.map(a => a._id === item._id ? item : a) : [item, ...previous]);
      setEditing(null); setFormVersion(v => v + 1);
    } catch (err) { handleError(err); }
    finally { setBusy(false); }
  }

  async function remove(id) {
    if (!window.confirm('Delete this application?')) return;
    setBusy(true); setError('');
    try {
      await api('/jobs/' + id, 'DELETE', undefined, session.token);
      setApplications(previous => previous.filter(a => a._id !== id));
      if (editing?._id === id) { setEditing(null); setFormVersion(v => v + 1); }
    } catch (err) { handleError(err); }
    finally { setBusy(false); }
  }

  if (!session) return <AuthForm onLogin={setSession} />;
  return <>
    <header><div><h1>JobTrack</h1><p>Welcome, {session.name}</p></div><button className="secondary" onClick={logout} disabled={busy}>Log out</button></header>
    <main>
      {error && <p className="error" role="alert">{error}</p>}
      <h2>Dashboard</h2>
      <Dashboard applications={applications} />
      <section className="card"><h2>{editing ? 'Edit application' : 'Add application'}</h2>
        <ApplicationForm key={editing?._id || formVersion} initial={editing} onSave={save} busy={busy || loading} onCancel={() => setEditing(null)} />
      </section>
      <section className="card"><h2>My applications</h2>
        {loading ? <p>Loading applications…</p> : applications.length === 0 ? <p>No applications yet. Add your first one above.</p> :
          <div className="table-wrap"><table><thead><tr><th>Company</th><th>Role</th><th>Status</th><th>Actions</th></tr></thead><tbody>
          {applications.map(a => <tr key={a._id}><td>{a.company}</td><td>{a.role}</td><td><span className="badge">{a.status}</span></td><td className="actions"><button className="secondary" disabled={busy} onClick={() => setEditing(a)}>Edit</button><button className="danger" disabled={busy} onClick={() => remove(a._id)}>Delete</button></td></tr>)}
          </tbody></table></div>}
      </section>
    </main>
  </>;
}
