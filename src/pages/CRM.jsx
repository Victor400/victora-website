import { useEffect, useState } from 'react';

export default function CRM() {
  const [data, setData] = useState(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/crm/dashboard/')
      .then((res) => res.json())
      .then(setData);
  }, []);

  if (!data) return <p>Loading CRM...</p>;

  const leads = data.leads;

  const filteredLeads =
    filter === 'all' ? leads : leads.filter((l) => l.status === filter);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">CRM Dashboard</h1>

      {/* KPI Cards */}
      <div className="grid grid-cols-5 gap-4 mb-6">
        <button onClick={() => setFilter('all')}>
          Total: {data.total_leads}
        </button>
        <button onClick={() => setFilter('new')}>New: {data.new_leads}</button>
        <button onClick={() => setFilter('qualified')}>
          Qualified: {data.qualified_leads}
        </button>
        <button onClick={() => setFilter('won')}>Won: {data.won_leads}</button>
        <button onClick={() => setFilter('lost')}>
          Lost: {data.lost_leads}
        </button>
      </div>

      {/* Table */}
      <table className="w-full border">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Company</th>
            <th>Status</th>
            <th>Score</th>
          </tr>
        </thead>

        <tbody>
          {filteredLeads.map((lead) => (
            <tr key={lead.id}>
              <td>{lead.name}</td>
              <td>{lead.email}</td>
              <td>{lead.company}</td>
              <td>{lead.status}</td>
              <td>{lead.lead_score}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
