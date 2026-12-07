import React, { useState, useEffect } from 'react';
import { MdShield, MdAdd, MdSearch, MdDelete, MdExpandMore, MdExpandLess } from 'react-icons/md';
import RiskMeter from '../../components/farm/RiskMeter';
import Modal from '../../components/farm/Modal';
import Pagination from '../../components/farm/Pagination';
import { riskAssessmentService } from '../../services/dashboardService';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';

const defaultForm = {
  farm_name: '', animal_type: 'Poultry', number_of_animals: '',
  location: '', water_quality: 'Yes', feed_protection: 'Yes',
  shed_cleaning: 'Clean & Dry', quarantine_protocol: 'Yes',
  sick_animal_isolation: 'Yes', vaccination_status: 'Yes',
  pest_control: 'Within 1 week',
};

const riskBadge = (level) => {
  if (level === 'Low Risk') return 'badge-green';
  if (level === 'Medium Risk') return 'badge-yellow';
  return 'badge-red';
};

const RadioGroup = ({ label, options, value, onChange, name }) => (
  <div>
    <label className="label">{label}</label>
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => (
        <label key={opt} className={`flex items-center gap-2 px-4 py-2 rounded-xl border-2 cursor-pointer transition-all duration-200 text-sm font-medium ${value === opt ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400' : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-primary-300'}`}>
          <input type="radio" name={name} value={opt} checked={value === opt} onChange={onChange} className="hidden" />
          {opt}
        </label>
      ))}
    </div>
  </div>
);

const RiskAssessment = () => {
  const { user } = useAuth();
  const [assessments, setAssessments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [resultModal, setResultModal] = useState(false);
  const [result, setResult] = useState(null);
  const [form, setForm] = useState({ ...defaultForm });
  const [search, setSearch] = useState('');
  const [filterLevel, setFilterLevel] = useState('All');
  const [page, setPage] = useState(1);
  const [expandedId, setExpandedId] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const PER_PAGE = 5;

  useEffect(() => {
    const fetchAssessments = async () => {
      try {
        const data = await riskAssessmentService.getAll();
        setAssessments(data);
      } catch (err) {
        toast.error(err.message || 'Failed to load assessments');
      } finally {
        setLoading(false);
      }
    };
    fetchAssessments();
  }, []);

  const set = (k) => (e) => setForm((prev) => ({ ...prev, [k]: e.target.value }));

  const openNewAssessment = () => {
    setForm({ ...defaultForm, farm_name: user?.farm_name || '', location: user?.farm_location || '' });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.number_of_animals || !form.animal_type) { toast.error('Please fill required fields'); return; }
    setSubmitting(true);
    try {
      const newAssessment = await riskAssessmentService.create(form);
      setAssessments((prev) => [newAssessment, ...prev]);
      setResult(newAssessment);
      setModalOpen(false);
      setResultModal(true);
      toast.success('Assessment completed!');
    } catch (err) {
      toast.error(err.message || 'Failed to create assessment');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await riskAssessmentService.remove(id);
      setAssessments((prev) => prev.filter((a) => a.id !== id));
      toast.success('Assessment deleted');
    } catch (err) {
      toast.error(err.message || 'Failed to delete assessment');
    }
  };

  const filtered = assessments.filter((a) => {
    const matchSearch = (a.animal_type || '').toLowerCase().includes(search.toLowerCase()) ||
      (a.farm_name || '').toLowerCase().includes(search.toLowerCase()) ||
      (a.risk_level || '').toLowerCase().includes(search.toLowerCase());
    const matchFilter = filterLevel === 'All' || a.risk_level === filterLevel;
    return matchSearch && matchFilter;
  });

  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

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
          <h1 className="section-title flex items-center gap-2">
            <MdShield className="text-primary-600" /> Risk Assessment
          </h1>
          <p className="section-subtitle">Evaluate your farm's biosecurity level</p>
        </div>
        <button onClick={openNewAssessment} className="btn-primary">
          <MdAdd /> New Assessment
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Assessments', value: assessments.length, color: 'text-gray-800 dark:text-gray-100' },
          { label: 'Low Risk', value: assessments.filter((a) => a.risk_level === 'Low Risk').length, color: 'text-green-600' },
          { label: 'High Risk', value: assessments.filter((a) => a.risk_level === 'High Risk').length, color: 'text-red-600' },
        ].map(({ label, value, color }) => (
          <div key={label} className="card text-center">
            <p className={`text-3xl font-black ${color}`}>{value}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-medium">{label}</p>
          </div>
        ))}
      </div>

      {/* Assessments Table */}
      <div className="card">
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input className="input pl-9" placeholder="Search assessments..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
          </div>
          <select className="select w-full sm:w-44" value={filterLevel} onChange={(e) => { setFilterLevel(e.target.value); setPage(1); }}>
            <option value="All">All Levels</option>
            <option value="Low Risk">Low Risk</option>
            <option value="Medium Risk">Medium Risk</option>
            <option value="High Risk">High Risk</option>
          </select>
        </div>

        <div className="space-y-3">
          {paginated.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              <MdShield className="text-5xl mx-auto mb-3 opacity-30" />
              <p className="font-medium">No assessments found</p>
            </div>
          ) : paginated.map((a) => (
            <div key={a.id} className="border border-gray-100 dark:border-gray-800 rounded-2xl overflow-hidden hover:border-primary-200 dark:hover:border-primary-800 transition-colors">
              <div
                className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50"
                onClick={() => setExpandedId(expandedId === a.id ? null : a.id)}
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg font-black flex-shrink-0 ${a.risk_level === 'Low Risk' ? 'bg-green-100 text-green-700 dark:bg-green-900/30' : a.risk_level === 'Medium Risk' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30' : 'bg-red-100 text-red-700 dark:bg-red-900/30'}`}>
                    {a.risk_score}
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-gray-800 dark:text-gray-100 truncate">{a.animal_type} — {a.farm_name}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{a.date} · {a.number_of_animals} animals · {a.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0 ml-3">
                  <span className={riskBadge(a.risk_level)}>{a.risk_level}</span>
                  <button onClick={(e) => { e.stopPropagation(); handleDelete(a.id); }} className="p-1.5 rounded-lg text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                    <MdDelete />
                  </button>
                  {expandedId === a.id ? <MdExpandLess className="text-gray-400" /> : <MdExpandMore className="text-gray-400" />}
                </div>
              </div>

              {expandedId === a.id && (
                <div className="px-4 pb-4 border-t border-gray-100 dark:border-gray-800 animate-fade-in">
                  <div className="mt-4">
                    <RiskMeter score={a.risk_score} level={a.risk_level} />
                    <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
                      <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">Recommendations</p>
                      <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-line">{a.recommendation}</p>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4 text-xs">
                      {[
                        ['Water Quality', a.water_quality], ['Feed Protection', a.feed_protection],
                        ['Shed Cleaning', a.shed_cleaning], ['Quarantine', a.quarantine_protocol],
                        ['Sick Isolation', a.sick_animal_isolation], ['Vaccination', a.vaccination_status],
                        ['Pest Control', a.pest_control],
                      ].map(([k, v]) => (
                        <div key={k} className="bg-white dark:bg-gray-900 rounded-xl p-3 border border-gray-100 dark:border-gray-800">
                          <p className="text-gray-400 mb-1">{k}</p>
                          <p className={`font-semibold ${v === 'Yes' || v === 'Clean & Dry' || v === 'Within 1 week' ? 'text-green-600 dark:text-green-400' : v === 'No' || v === 'Heavily Soiled' || v === 'Over a month ago' ? 'text-red-600 dark:text-red-400' : 'text-yellow-600 dark:text-yellow-400'}`}>{v}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <Pagination currentPage={page} totalPages={Math.ceil(filtered.length / PER_PAGE)} onPageChange={setPage} />
      </div>

      {/* Assessment Form Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="🛡️ New Biosecurity Assessment" size="lg">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <h4 className="font-bold text-gray-700 dark:text-gray-300 mb-4 pb-2 border-b border-gray-100 dark:border-gray-800">Farm Information</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><label className="label">Farm Name</label><input className="input" value={form.farm_name} onChange={set('farm_name')} /></div>
              <div>
                <label className="label">Animal Type *</label>
                <select className="select" value={form.animal_type} onChange={set('animal_type')}>
                  {['Poultry', 'Pig', 'Goat', 'Sheep', 'Cattle', 'Other'].map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div><label className="label">Number of Animals *</label><input type="number" min="1" className="input" value={form.number_of_animals} onChange={set('number_of_animals')} placeholder="e.g. 120" /></div>
              <div><label className="label">Farm Location</label><input className="input" value={form.location} onChange={set('location')} /></div>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-gray-700 dark:text-gray-300 mb-4 pb-2 border-b border-gray-100 dark:border-gray-800">Biosecurity Checklist</h4>
            <div className="space-y-5">
              <RadioGroup label="💧 Water Quality — Has livestock water been treated/chlorinated today?" name="water_quality" value={form.water_quality} onChange={set('water_quality')} options={['Yes', 'No']} />
              <RadioGroup label="🌾 Feed Protection — Is feed storage completely sealed against rodents/wild birds?" name="feed_protection" value={form.feed_protection} onChange={set('feed_protection')} options={['Yes', 'No']} />
              <RadioGroup label="🧹 Shed Cleaning — Rate the cleanliness of barn floors and bedding." name="shed_cleaning" value={form.shed_cleaning} onChange={set('shed_cleaning')} options={['Clean & Dry', 'Damp', 'Heavily Soiled']} />
              <RadioGroup label="🚧 Quarantine Protocol — Are newly purchased animals in isolation?" name="quarantine_protocol" value={form.quarantine_protocol} onChange={set('quarantine_protocol')} options={['Yes', 'No', 'No new animals brought in']} />
              <RadioGroup label="🏥 Sick Animal Isolation — Are sick animals moved to isolation pen?" name="sick_animal_isolation" value={form.sick_animal_isolation} onChange={set('sick_animal_isolation')} options={['Yes', 'No']} />
              <RadioGroup label="💉 Vaccination Status — Are all animals up to date on seasonal vaccines?" name="vaccination_status" value={form.vaccination_status} onChange={set('vaccination_status')} options={['Yes', 'No', 'Pending']} />
              <div>
                <label className="label">🦟 Pest Control — Last insecticide spray?</label>
                <select className="select" value={form.pest_control} onChange={set('pest_control')}>
                  <option>Within 1 week</option>
                  <option>Within 2 weeks</option>
                  <option>Over a month ago</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex gap-3 justify-end pt-4 border-t border-gray-100 dark:border-gray-800">
            <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary">Cancel</button>
            <button type="submit" className="btn-primary" disabled={submitting}>{submitting ? 'Calculating...' : 'Calculate Risk Score'}</button>
          </div>
        </form>
      </Modal>

      {/* Result Modal */}
      <Modal isOpen={resultModal} onClose={() => setResultModal(false)} title="Assessment Results" size="md">
        {result && (
          <div className="space-y-4 animate-fade-in">
            <RiskMeter score={result.risk_score} level={result.risk_level} />
            <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
              <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">📋 Recommendations</p>
              <div className="space-y-2">
                {result.recommendation.split('\n').filter(Boolean).map((r, i) => (
                  <p key={i} className="text-sm text-gray-700 dark:text-gray-300">{r}</p>
                ))}
              </div>
            </div>
            <button onClick={() => setResultModal(false)} className="btn-primary w-full justify-center">Done</button>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default RiskAssessment;
