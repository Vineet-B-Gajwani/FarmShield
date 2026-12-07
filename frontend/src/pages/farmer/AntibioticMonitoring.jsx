import React, { useState, useEffect } from 'react';
import {
  MdMedication, MdAdd, MdSearch, MdEdit, MdDelete,
  MdDownload, MdWarning, MdCheckCircle, MdSchedule,
} from 'react-icons/md';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from 'recharts';
import Modal from '../../components/farm/Modal';
import Pagination from '../../components/farm/Pagination';
import { antibioticService } from '../../services/dashboardService';
import toast from 'react-hot-toast';

const statusConfig = {
  Active: { class: 'badge-blue', icon: MdSchedule },
  Completed: { class: 'badge-green', icon: MdCheckCircle },
  Overdue: { class: 'badge-red', icon: MdWarning },
};

const animalTypes = ['Poultry', 'Pig', 'Goat', 'Sheep', 'Cattle', 'Other'];

const defaultForm = {
  medicine_name: '', animal_type: 'Poultry', animal_id: '', disease: '',
  reason: '', dosage: '', frequency: '', start_date: '', end_date: '',
  withdrawal_period: '', veterinarian: '', batch_number: '', notes: '', compliance_status: 'Active',
};

const animalColors = { Poultry: '#16a34a', Cattle: '#0ea5e9', Pig: '#f59e0b', Goat: '#8b5cf6', Sheep: '#ec4899', Other: '#6b7280' };

const FormField = ({ label, type = 'text', placeholder, required, value, onChange }) => (
  <div>
    <label className="label">{label}{required && ' *'}</label>
    <input type={type} className="input" placeholder={placeholder} value={value || ''} onChange={onChange} required={required} />
  </div>
);

const AntibioticMonitoring = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState(defaultForm);
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [page, setPage] = useState(1);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const PER_PAGE = 5;

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const data = await antibioticService.getAll();
        setLogs(data);
      } catch (err) {
        toast.error(err.message || 'Failed to load antibiotic logs');
      } finally {
        setLoading(false);
      }
    };
    fetchLogs();
  }, []);

  const set = (k) => (e) => setForm((p) => ({ ...p, [k]: e.target.value }));

  const openAdd = () => { setForm(defaultForm); setEditItem(null); setModalOpen(true); };
  const openEdit = (item) => { setForm({ ...item }); setEditItem(item); setModalOpen(true); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.medicine_name || !form.disease || !form.dosage || !form.start_date || !form.end_date) {
      toast.error('Please fill all required fields'); return;
    }
    setSubmitting(true);
    try {
      if (editItem) {
        const updated = await antibioticService.update(editItem.id, form);
        setLogs((prev) => prev.map((l) => l.id === editItem.id ? { ...l, ...form, id: editItem.id } : l));
        toast.success('Treatment updated!');
      } else {
        const newLog = await antibioticService.create(form);
        setLogs((prev) => [newLog, ...prev]);
        toast.success('Treatment logged!');
      }
      setModalOpen(false);
    } catch (err) {
      toast.error(err.message || 'Failed to save treatment');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await antibioticService.remove(id);
      setLogs((prev) => prev.filter((l) => l.id !== id));
      setDeleteConfirm(null);
      toast.success('Treatment deleted');
    } catch (err) {
      toast.error(err.message || 'Failed to delete treatment');
    }
  };

  const exportCSV = () => {
    const headers = ['Medicine', 'Animal Type', 'Animal ID', 'Disease', 'Dosage', 'Frequency', 'Start Date', 'End Date', 'Withdrawal (Days)', 'Veterinarian', 'Status'];
    const rows = logs.map((l) => [l.medicine_name, l.animal_type, l.animal_id, l.disease, l.dosage, l.frequency, l.start_date, l.end_date, l.withdrawal_period, l.veterinarian, l.compliance_status]);
    const csv = [headers, ...rows].map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'antibiotic_logs.csv'; a.click();
    URL.revokeObjectURL(url);
    toast.success('CSV exported!');
  };

  const filtered = logs.filter((l) => {
    const s = search.toLowerCase();
    const matchSearch = (l.medicine_name || '').toLowerCase().includes(s) || (l.disease || '').toLowerCase().includes(s) || (l.animal_id || '').toLowerCase().includes(s);
    const matchType = filterType === 'All' || l.animal_type === filterType;
    const matchStatus = filterStatus === 'All' || l.compliance_status === filterStatus;
    return matchSearch && matchType && matchStatus;
  });
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const stats = {
    total: logs.length,
    active: logs.filter((l) => l.compliance_status === 'Active').length,
    completed: logs.filter((l) => l.compliance_status === 'Completed').length,
    compliance: logs.length ? Math.round((logs.filter((l) => l.compliance_status === 'Completed').length / logs.length) * 100) : 0,
  };

  const animalData = animalTypes.map((t) => ({ name: t, value: logs.filter((l) => l.animal_type === t).length })).filter((d) => d.value > 0);

  // Build monthly usage from logs (client-side aggregation for the chart)
  const monthlyUsage = (() => {
    const months = {};
    logs.forEach(l => {
      if (l.start_date) {
        const d = new Date(l.start_date);
        const key = d.toLocaleString('default', { month: 'short' });
        months[key] = (months[key] || 0) + 1;
      }
    });
    return Object.entries(months).map(([month, count]) => ({ month, count }));
  })();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="section-title flex items-center gap-2"><MdMedication className="text-blue-600" /> Antibiotic Monitoring</h1>
          <p className="section-subtitle">Track medicine usage and compliance</p>
        </div>
        <div className="flex gap-2">
          <button onClick={exportCSV} className="btn-secondary"><MdDownload /> Export CSV</button>
          <button onClick={openAdd} className="btn-primary"><MdAdd /> Add Medicine</button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Treatments', value: stats.total, color: 'text-gray-800 dark:text-gray-100', bg: 'bg-gray-50 dark:bg-gray-800' },
          { label: 'Active Treatments', value: stats.active, color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-50 dark:bg-blue-900/20' },
          { label: 'Completed', value: stats.completed, color: 'text-green-600 dark:text-green-400', bg: 'bg-green-50 dark:bg-green-900/20' },
          { label: 'Compliance Rate', value: `${stats.compliance}%`, color: stats.compliance >= 80 ? 'text-green-600 dark:text-green-400' : 'text-yellow-600', bg: 'bg-yellow-50 dark:bg-yellow-900/20' },
        ].map(({ label, value, color, bg }) => (
          <div key={label} className={`card text-center ${bg}`}>
            <p className={`text-2xl md:text-3xl font-black ${color}`}>{value}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-medium">{label}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="section-title mb-1">Monthly Usage</h3>
          <p className="section-subtitle mb-4">Treatments logged per month</p>
          {monthlyUsage.length > 0 ? (
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={monthlyUsage} margin={{ top: 5, right: 5, bottom: 0, left: -25 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" strokeOpacity={0.5} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Bar dataKey="count" name="Treatments" fill="#0ea5e9" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="text-center py-12 text-gray-400">
              <MdMedication className="text-5xl mx-auto mb-3 opacity-30" />
              <p className="font-medium">No data yet</p>
            </div>
          )}
        </div>
        <div className="card">
          <h3 className="section-title mb-1">By Animal Type</h3>
          <p className="section-subtitle mb-4">Treatment distribution</p>
          {animalData.length > 0 ? (
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={animalData} cx="40%" cy="50%" outerRadius={70} paddingAngle={4} dataKey="value">
                  {animalData.map((entry) => <Cell key={entry.name} fill={animalColors[entry.name] || '#6b7280'} stroke="none" />)}
                </Pie>
                <Tooltip />
                <Legend layout="vertical" align="right" verticalAlign="middle" wrapperStyle={{ fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="text-center py-12 text-gray-400">
              <MdMedication className="text-5xl mx-auto mb-3 opacity-30" />
              <p className="font-medium">No data yet</p>
            </div>
          )}
        </div>
      </div>

      {/* Logs Table */}
      <div className="card">
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input className="input pl-9" placeholder="Search medicine, disease, animal ID..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
          </div>
          <select className="select w-full sm:w-40" value={filterType} onChange={(e) => { setFilterType(e.target.value); setPage(1); }}>
            <option value="All">All Animals</option>
            {animalTypes.map((t) => <option key={t}>{t}</option>)}
          </select>
          <select className="select w-full sm:w-36" value={filterStatus} onChange={(e) => { setFilterStatus(e.target.value); setPage(1); }}>
            <option value="All">All Status</option>
            <option>Active</option><option>Completed</option><option>Overdue</option>
          </select>
        </div>

        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Medicine</th><th>Animal</th><th>Disease</th>
                <th>Start Date</th><th>End Date</th><th>Withdrawal</th><th>Vet</th><th>Status</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr><td colSpan={9} className="text-center py-10 text-gray-400">No treatments found</td></tr>
              ) : paginated.map((l) => {
                const sc = statusConfig[l.compliance_status] || statusConfig.Active;
                return (
                  <tr key={l.id}>
                    <td>
                      <p className="font-semibold text-gray-800 dark:text-gray-100">{l.medicine_name}</p>
                      <p className="text-xs text-gray-400">{l.dosage}</p>
                    </td>
                    <td>
                      <p className="font-medium">{l.animal_type}</p>
                      <p className="text-xs text-gray-400">{l.animal_id}</p>
                    </td>
                    <td className="max-w-[140px] truncate">{l.disease}</td>
                    <td>{l.start_date}</td>
                    <td>{l.end_date}</td>
                    <td>{l.withdrawal_period ? `${l.withdrawal_period} days` : '—'}</td>
                    <td className="max-w-[120px] truncate text-xs">{l.veterinarian || '—'}</td>
                    <td><span className={sc.class}>{l.compliance_status}</span></td>
                    <td>
                      <div className="flex items-center gap-1">
                        <button onClick={() => openEdit(l)} className="p-1.5 rounded-lg text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"><MdEdit /></button>
                        <button onClick={() => setDeleteConfirm(l.id)} className="p-1.5 rounded-lg text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"><MdDelete /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <Pagination currentPage={page} totalPages={Math.ceil(filtered.length / PER_PAGE)} onPageChange={setPage} />
      </div>

      {/* Add/Edit Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editItem ? '✏️ Edit Treatment' : '💊 Log New Treatment'} size="lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField label="Medicine Name" value={form.medicine_name} onChange={set('medicine_name')} placeholder="e.g. Amoxicillin" required />
            <div>
              <label className="label">Animal Type *</label>
              <select className="select" value={form.animal_type} onChange={set('animal_type')}>
                {animalTypes.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <FormField label="Animal ID" value={form.animal_id} onChange={set('animal_id')} placeholder="e.g. PTR-042" />
            <FormField label="Disease / Condition" value={form.disease} onChange={set('disease')} placeholder="e.g. Respiratory Infection" required />
            <FormField label="Dosage" value={form.dosage} onChange={set('dosage')} placeholder="e.g. 10mg/kg body weight" required />
            <FormField label="Frequency" value={form.frequency} onChange={set('frequency')} placeholder="e.g. Twice daily" required />
            <FormField label="Start Date" value={form.start_date} onChange={set('start_date')} type="date" required />
            <FormField label="End Date" value={form.end_date} onChange={set('end_date')} type="date" required />
            <FormField label="Withdrawal Period (Days)" value={form.withdrawal_period} onChange={set('withdrawal_period')} type="number" placeholder="e.g. 5" />
            <FormField label="Veterinarian Name" value={form.veterinarian} onChange={set('veterinarian')} placeholder="Dr. Ramesh Kumar" />
            <FormField label="Batch Number" value={form.batch_number} onChange={set('batch_number')} placeholder="e.g. AMX-2024-001" />
            <div>
              <label className="label">Status</label>
              <select className="select" value={form.compliance_status} onChange={set('compliance_status')}>
                <option>Active</option><option>Completed</option><option>Overdue</option>
              </select>
            </div>
          </div>
          <div>
            <label className="label">Notes</label>
            <textarea className="input min-h-[80px] resize-y" value={form.notes || ''} onChange={set('notes')} placeholder="Any additional notes..." />
          </div>
          <div className="flex gap-3 justify-end pt-4 border-t border-gray-100 dark:border-gray-800">
            <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary">Cancel</button>
            <button type="submit" className="btn-primary" disabled={submitting}>{submitting ? 'Saving...' : editItem ? 'Update Treatment' : 'Log Treatment'}</button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirm */}
      <Modal isOpen={!!deleteConfirm} onClose={() => setDeleteConfirm(null)} title="Confirm Delete" size="sm">
        <div className="text-center space-y-4">
          <div className="w-14 h-14 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto">
            <MdWarning className="text-3xl text-red-500" />
          </div>
          <p className="text-gray-600 dark:text-gray-400">Are you sure you want to delete this treatment record? This cannot be undone.</p>
          <div className="flex gap-3 justify-center">
            <button onClick={() => setDeleteConfirm(null)} className="btn-secondary">Cancel</button>
            <button onClick={() => handleDelete(deleteConfirm)} className="btn-danger">Delete</button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default AntibioticMonitoring;
