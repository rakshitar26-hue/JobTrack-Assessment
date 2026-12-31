import React, { useState } from 'react';
export const STATUSES = ['Applied', 'Assessment', 'Interview', 'Selected', 'Rejected'];
export default function ApplicationForm({ initial, onSave, onCancel, busy }) {
  const [form, setForm] = useState(initial || { company: '', role: '', status: 'Applied' });
  function change(e) { setForm({ ...form, [e.target.name]: e.target.value }); }
  return <form className="application-form" onSubmit={e => { e.preventDefault(); onSave(form); }}>
    <label>Company<input name="company" value={form.company} onChange={change} required maxLength={100} /></label>
    <label>Job role<input name="role" value={form.role} onChange={change} required maxLength={100} /></label>
    <label>Status<select name="status" value={form.status} onChange={change}>{STATUSES.map(s => <option key={s}>{s}</option>)}</select></label>
    <div className="actions"><button disabled={busy}>{busy ? 'Saving…' : initial ? 'Update' : 'Add application'}</button>
    {initial && <button type="button" className="secondary" disabled={busy} onClick={onCancel}>Cancel</button>}</div>
  </form>;
}
