import { useEffect, useState } from 'react';
import { api } from '../../lib/axios';

export default function AdminDashboard() {
  const [data, setData] = useState({ items: [] });
  const [filters, setFilters] = useState({ status: '', department: '', priority: '', q: '' });
  const [email, setEmail] = useState('');
  const [whitelistDept, setWhitelistDept] = useState('');

  const load = async () => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([k,v]) => v && params.append(k,v));
    const res = await api.get(`/complaints?${params.toString()}`);
    setData(res.data.data);
  };

  useEffect(() => { load(); }, []);

  const update = async (id, patch) => {
    await api.patch(`/complaints/${id}`, patch);
    load();
  };

  const addWhitelist = async () => {
    await api.post('/whitelist', { email, department: whitelistDept });
    setEmail(''); setWhitelistDept('');
    alert('Whitelisted');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="mt-1 text-sm text-gray-600">Manage complaints and system settings.</p>
      </div>

      {/* Whitelist Section */}
      <div className="bg-white shadow sm:rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h2 className="text-lg font-medium text-gray-900">Whitelist New Admin</h2>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
            <input 
              className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
              placeholder="email@domain.com" 
              value={email} 
              onChange={e => setEmail(e.target.value)}
            />
            <input 
              className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border" 
              placeholder="Department" 
              value={whitelistDept} 
              onChange={e => setWhitelistDept(e.target.value)}
            />
            <button 
              className="inline-flex justify-center rounded-md border border-transparent bg-indigo-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
              onClick={addWhitelist}
            >
              Add to Whitelist
            </button>
          </div>
          <p className="mt-2 text-sm text-gray-500">Only whitelisted emails can register as admins. Department will be locked to the whitelist department.</p>
        </div>
      </div>

      {/* Filters Section */}
      <div className="bg-white shadow sm:rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h2 className="text-lg font-medium text-gray-900">Filter Complaints</h2>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            <input className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border" placeholder="Department" value={filters.department} onChange={e=>setFilters({...filters,department:e.target.value})}/>
            <select className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border" value={filters.status} onChange={e=>setFilters({...filters,status:e.target.value})}>
              <option value="">All Statuses</option><option>Pending</option><option>InProgress</option><option>Resolved</option>
            </select>
            <select className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border" value={filters.priority} onChange={e=>setFilters({...filters,priority:e.target.value})}>
              <option value="">All Priorities</option><option>Low</option><option>Medium</option><option>High</option>
            </select>
            <input className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border" placeholder="Search subject..." value={filters.q} onChange={e=>setFilters({...filters,q:e.target.value})}/>
          </div>
          <div className="mt-4 flex justify-end">
            <button className="inline-flex justify-center rounded-md border border-transparent bg-indigo-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2" onClick={load}>Apply Filters</button>
          </div>
        </div>
      </div>

      {/* Complaints List */}
      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul className="divide-y divide-gray-200">
          {data.items.length > 0 ? data.items.map(c => (
            <li key={c._id} className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div className="flex-1 min-w-0">
                  <p className="text-lg font-medium text-indigo-600 truncate">{c.subject}</p>
                  <div className="mt-1 flex flex-col sm:flex-row sm:flex-wrap sm:space-x-4 text-sm text-gray-500">
                    <span>Dept: <span className="font-medium text-gray-700">{c.department}</span></span>
                    <span>Priority: <span className="font-medium text-gray-700">{c.priority}</span></span>
                    <span>By: <span className="font-medium text-gray-700">{c.studentId?.fullName || c.studentId?.email}</span></span>
                  </div>
                </div>
                <div className="ml-4 flex-shrink-0">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    c.status === 'Resolved' ? 'bg-green-100 text-green-800' : 
                    c.status === 'InProgress' ? 'bg-blue-100 text-blue-800' : 
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {c.status}
                  </span>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <p className="text-sm text-gray-500">{c.description}</p>
                <div className="flex gap-2 mt-2 flex-shrink-0 ml-4">
                  <button className="px-3 py-1 border border-gray-300 text-sm rounded-md text-gray-700 bg-white hover:bg-gray-50" onClick={()=>update(c._id,{ status:'InProgress' })}>Mark In-Progress</button>
                  <button className="px-3 py-1 border border-transparent text-sm rounded-md text-white bg-green-600 hover:bg-green-700" onClick={()=>update(c._id,{ status:'Resolved' })}>Resolve</button>
                </div>
              </div>
            </li>
          )) : (
            <li className="p-6 text-center text-gray-500">
              No complaints found.
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}
