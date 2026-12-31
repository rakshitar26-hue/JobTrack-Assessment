import React from 'react';
import { STATUSES } from './ApplicationForm.jsx';

export default function Dashboard({ applications }) {
  return <section className="stats" aria-label="Application summary">
    <div className="stat"><span>Total</span><strong>{applications.length}</strong></div>
    {STATUSES.map(status => <div className="stat" key={status}><span>{status}</span><strong>{applications.filter(item => item.status === status).length}</strong></div>)}
  </section>;
}
