import React, { useState, useEffect } from 'react';
import {
  MdPerson, MdEdit, MdLock, MdPhone, MdLocationOn,
  MdAgriculture, MdEmail, MdSave, MdClose, MdPets,
} from 'react-icons/md';
import Modal from '../../components/farm/Modal';
import { useAuth } from '../../contexts/AuthContext';
import { profileService } from '../../services/dashboardService';
import toast from 'react-hot-toast';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editModal, setEditModal] = useState(false);
  const [pwModal, setPwModal] = useState(false);
  const [form, setForm] = useState({});
  const [pwForm, setPwForm] = useState({ current: '', newPw: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await profileService.getProfile();
        setProfile(data);
      } catch (err) {
        toast.error(err.message || 'Failed to load profile');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const set = (k) => (e) => setForm((p) => ({ ...p, [k]: e.target.value }));
  const setPw = (k) => (e) => setPwForm((p) => ({ ...p, [k]: e.target.value }));

  const handleProfileSave = async (e) => {
    e.preventDefault();
    if (!form.full_name) { toast.error('Name is required'); return; }
    setSaving(true);
    try {
      const result = await profileService.updateProfile(form);
      setProfile(result.profile);
      updateUser({ name: result.profile.full_name, email: result.profile.email, mobile: result.profile.mobile });
      setEditModal(false);
      toast.success('Profile updated successfully!');
    } catch (err) {
      toast.error(err.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!pwForm.current) errs.current = 'Current password is required';
    if (!pwForm.newPw || pwForm.newPw.length < 6) errs.newPw = 'Password must be at least 6 characters';
    if (pwForm.newPw !== pwForm.confirm) errs.confirm = 'Passwords do not match';
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSaving(true);
    try {
      await profileService.changePassword(pwForm.current, pwForm.newPw);
      setPwModal(false);
      setPwForm({ current: '', newPw: '', confirm: '' });
      toast.success('Password changed successfully!');
    } catch (err) {
      toast.error(err.message || 'Failed to change password');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  const p = profile || {};
  const displayName = p.full_name || user?.name || 'Farmer';
  const displayFarm = p.farm_name || 'My Farm';
  const displayEmail = p.email || user?.email || '—';
  const displayMobile = p.mobile || user?.mobile || '—';

  const infoItems = [
    { icon: MdPerson, label: 'Full Name', value: displayName },
    { icon: MdAgriculture, label: 'Farm Name', value: displayFarm },
    { icon: MdEmail, label: 'Email Address', value: displayEmail },
    { icon: MdPhone, label: 'Phone Number', value: displayMobile },
    { icon: MdLocationOn, label: 'Address', value: p.address || 'Not set' },
    { icon: MdLocationOn, label: 'Location', value: [p.village, p.taluka, p.district, p.state].filter(Boolean).join(', ') || 'Not set' },
    { icon: MdPets, label: 'Total Animals', value: p.animal_count ? `${p.animal_count} animals` : 'Not set' },
  ];

  return (
    <div className="max-w-3xl space-y-6">
      {/* Header Card */}
      <div
        className="rounded-2xl p-6 md:p-8 text-white relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #052e16 0%, #166534 60%, #15803d 100%)' }}
      >
        <div className="absolute top-[-40px] right-[-40px] w-48 h-48 rounded-full bg-white/5" />
        <div className="flex items-center gap-5 relative z-10">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-green-300 to-emerald-500 flex items-center justify-center text-3xl font-black text-white shadow-xl">
            {displayName.charAt(0)}
          </div>
          <div>
            <h1 className="text-2xl font-black">{displayName}</h1>
            <p className="text-green-200 text-sm mt-1">{displayFarm}</p>
            <p className="text-green-300 text-xs mt-1">{displayEmail}</p>
            <div className="flex items-center gap-2 mt-2">
              <span className="bg-green-500/30 text-green-200 text-xs px-2.5 py-1 rounded-full font-medium">
                🌿 Farm Administrator
              </span>
              <span className="bg-white/10 text-green-200 text-xs px-2.5 py-1 rounded-full font-medium">
                {[p.district, p.state].filter(Boolean).join(', ') || 'Location not set'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Info */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="section-title">Profile Information</h2>
            <p className="section-subtitle">Your farm and personal details</p>
          </div>
          <button onClick={() => { setForm({ ...p }); setEditModal(true); }} className="btn-primary">
            <MdEdit /> Edit Profile
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {infoItems.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-2xl">
              <div className="w-9 h-9 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center flex-shrink-0">
                <Icon className="text-primary-600 dark:text-primary-400 text-lg" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">{label}</p>
                <p className="text-sm font-semibold text-gray-800 dark:text-gray-100 mt-0.5 break-words">{value || '—'}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Security */}
      <div className="card">
        <h2 className="section-title mb-1">Security</h2>
        <p className="section-subtitle mb-5">Manage your account password</p>
        <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-2xl">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
              <MdLock className="text-primary-600 dark:text-primary-400 text-lg" />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-800 dark:text-gray-100">Password</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Change your account password</p>
            </div>
          </div>
          <button onClick={() => { setPwForm({ current: '', newPw: '', confirm: '' }); setErrors({}); setPwModal(true); }} className="btn-outline text-sm py-2">
            <MdLock /> Change Password
          </button>
        </div>
      </div>

      {/* Farm Summary */}
      <div className="card">
        <h2 className="section-title mb-4">Farm Summary</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Animals', value: p.animal_count || 0, color: 'text-primary-600' },
            { label: 'Animal Type', value: p.animal_type || '—', color: 'text-blue-600' },
            { label: 'Pincode', value: p.pincode || '—', color: 'text-yellow-600' },
            { label: 'Member Since', value: p.created_at ? new Date(p.created_at).getFullYear() : '—', color: 'text-purple-600' },
          ].map(({ label, value, color }) => (
            <div key={label} className="text-center p-4 bg-gray-50 dark:bg-gray-800/50 rounded-2xl">
              <p className={`text-2xl font-black ${color}`}>{value}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Edit Profile Modal */}
      <Modal isOpen={editModal} onClose={() => setEditModal(false)} title="✏️ Edit Profile" size="md">
        <form onSubmit={handleProfileSave} className="space-y-4">
          {[
            { label: 'Full Name *', field: 'full_name', placeholder: 'Your full name' },
            { label: 'Farm Name', field: 'farm_name', placeholder: 'Your farm name' },
            { label: 'Email Address', field: 'email', type: 'email', placeholder: 'your@email.com' },
            { label: 'Phone Number', field: 'mobile', placeholder: '9876543210' },
            { label: 'Address', field: 'address', placeholder: 'Your address' },
            { label: 'Village', field: 'village', placeholder: 'Village name' },
            { label: 'District', field: 'district', placeholder: 'District' },
            { label: 'State', field: 'state', placeholder: 'State' },
            { label: 'Number of Animals', field: 'animal_count', type: 'number', placeholder: 'e.g. 250' },
          ].map(({ label, field, type = 'text', placeholder }) => (
            <div key={field}>
              <label className="label">{label}</label>
              <input type={type} className="input" placeholder={placeholder} value={form[field] || ''} onChange={set(field)} />
            </div>
          ))}
          <div className="flex gap-3 justify-end pt-4 border-t border-gray-100 dark:border-gray-800">
            <button type="button" onClick={() => setEditModal(false)} className="btn-secondary"><MdClose /> Cancel</button>
            <button type="submit" className="btn-primary" disabled={saving}><MdSave /> {saving ? 'Saving...' : 'Save Changes'}</button>
          </div>
        </form>
      </Modal>

      {/* Change Password Modal */}
      <Modal isOpen={pwModal} onClose={() => setPwModal(false)} title="🔒 Change Password" size="sm">
        <form onSubmit={handlePasswordChange} className="space-y-4">
          {[
            { label: 'Current Password', field: 'current', key: 'current' },
            { label: 'New Password', field: 'newPw', key: 'newPw' },
            { label: 'Confirm New Password', field: 'confirm', key: 'confirm' },
          ].map(({ label, field, key }) => (
            <div key={field}>
              <label className="label">{label}</label>
              <input type="password" className={`input ${errors[key] ? 'border-red-400' : ''}`} placeholder="••••••••" value={pwForm[field]} onChange={setPw(field)} />
              {errors[key] && <p className="text-xs text-red-500 mt-1">{errors[key]}</p>}
            </div>
          ))}
          <div className="flex gap-3 justify-end pt-4 border-t border-gray-100 dark:border-gray-800">
            <button type="button" onClick={() => setPwModal(false)} className="btn-secondary">Cancel</button>
            <button type="submit" className="btn-primary" disabled={saving}>{saving ? 'Updating...' : 'Update Password'}</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Profile;
