import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import {
  MdPets, MdFavorite, MdSick, MdMedication,
  MdShield, MdSmartToy, MdPlaylistAdd,
} from 'react-icons/md';
import StatCard from '../../components/farm/StatCard';
import { useAuth } from '../../contexts/AuthContext';
import { dashboardService } from '../../services/dashboardService';
import toast from 'react-hot-toast';

const statusColors = {
  Active: 'badge-blue',
  Completed: 'badge-green',
  'Low Risk': 'badge-green',
  Monitoring: 'badge-yellow',
  Overdue: 'badge-red',
  'Medium Risk': 'badge-yellow',
  'High Risk': 'badge-red',
};

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-3 shadow-xl border border-gray-100 dark:border-gray-700 text-sm">
      <p className="font-semibold text-gray-700 dark:text-gray-300 mb-1">{label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.color }} className="font-medium">
          {p.name}: {p.value}
        </p>
      ))}
    </div>
  );
};

const FarmerDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ totalAnimals: 0, healthyAnimals: 0, sickAnimals: 0, antibioticsThisMonth: 0 });
  const [farmName, setFarmName] = useState('My Farm');
  const [riskDistribution, setRiskDistribution] = useState([]);
  const [medicineUsageData, setMedicineUsageData] = useState([]);
  const [healthData, setHealthData] = useState([]);
  const [recentActivities, setRecentActivities] = useState([]);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const data = await dashboardService.getDashboard();
        setStats(data.stats);
        setFarmName(data.farmName);
        setRiskDistribution(data.riskDistribution);
        setMedicineUsageData(data.medicineUsageData);
        setHealthData(data.healthData);
        setRecentActivities(data.recentActivities);
      } catch (err) {
        toast.error(err.message || 'Failed to load dashboard');
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  const quickActions = [
    { label: 'Start Risk Assessment', icon: MdShield, color: 'bg-primary-600 hover:bg-primary-700', path: '/dashboard/farmer/risk' },
    { label: 'Log Antibiotic', icon: MdPlaylistAdd, color: 'bg-blue-600 hover:bg-blue-700', path: '/dashboard/farmer/antibiotics' },
    { label: 'Ask AI Chatbot', icon: MdSmartToy, color: 'bg-purple-600 hover:bg-purple-700', path: '/dashboard/farmer/chatbot' },
    { label: 'View Notifications', icon: MdMedication, color: 'bg-orange-500 hover:bg-orange-600', path: '/dashboard/farmer/notifications' },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div
        className="rounded-2xl p-6 md:p-8 text-white relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #052e16 0%, #166534 60%, #15803d 100%)' }}
      >
        <div className="absolute top-[-40px] right-[-40px] w-48 h-48 rounded-full bg-white/5" />
        <div className="absolute bottom-[-30px] right-24 w-32 h-32 rounded-full bg-green-400/10" />
        <div className="relative z-10">
          <p className="text-green-300 text-sm font-medium mb-1">
            {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
          <h1 className="text-2xl md:text-3xl font-black mb-2">
            Good {new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 17 ? 'Afternoon' : 'Evening'}, {user?.name?.split(' ')[0]}! 👋
          </h1>
          <p className="text-green-100 text-sm md:text-base">
            <strong>{farmName}</strong> · {stats.totalAnimals} animals total
          </p>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6">
        <StatCard title="Total Animals" value={stats.totalAnimals} icon={MdPets} color="green" trend="↑ 5 this month" />
        <StatCard title="Healthy Animals" value={stats.healthyAnimals} icon={MdFavorite} color="blue" subtitle={`${stats.totalAnimals ? Math.round((stats.healthyAnimals / stats.totalAnimals) * 100) : 0}% health rate`} />
        <StatCard title="Sick Animals" value={stats.sickAnimals} icon={MdSick} color="red" trend="Needs attention" />
        <StatCard title="Antibiotics Used" value={stats.antibioticsThisMonth} icon={MdMedication} color="yellow" subtitle="This month" />
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="section-title mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {quickActions.map(({ label, icon: Icon, color, path }) => (
            <button
              key={label}
              onClick={() => navigate(path)}
              className={`${color} text-white rounded-2xl p-4 md:p-5 flex flex-col items-center gap-3 transition-all duration-200 shadow-md hover:shadow-xl hover:-translate-y-1 group`}
            >
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                <Icon className="text-2xl" />
              </div>
              <span className="text-xs md:text-sm font-semibold text-center leading-tight">{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Healthy vs Sick - Pie */}
        <div className="card xl:col-span-2">
          <h3 className="section-title mb-1">Animal Health Status</h3>
          <p className="section-subtitle mb-4">Current health distribution</p>
          {healthData.some(d => d.value > 0) ? (
            <>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={healthData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={4} dataKey="value">
                    {healthData.map((entry, index) => (
                      <Cell key={index} fill={entry.color} stroke="none" />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v, n) => [`${v} animals`, n]} />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex justify-center gap-6 mt-2">
                {healthData.map((d) => (
                  <div key={d.name} className="flex items-center gap-2 text-sm">
                    <div className="w-3 h-3 rounded-full" style={{ background: d.color }} />
                    <span className="text-gray-600 dark:text-gray-400">{d.name}</span>
                    <span className="font-bold text-gray-800 dark:text-gray-200">{d.value}</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-12 text-gray-400">
              <MdPets className="text-5xl mx-auto mb-3 opacity-30" />
              <p className="font-medium">No animal data yet</p>
            </div>
          )}
        </div>

        {/* Risk Distribution */}
        <div className="card">
          <h3 className="section-title mb-1">Risk Level Distribution</h3>
          <p className="section-subtitle mb-4">Across all assessments</p>
          {riskDistribution.some(d => d.value > 0) ? (
            <>
              <ResponsiveContainer width="100%" height={160}>
                <PieChart>
                  <Pie data={riskDistribution} cx="50%" cy="50%" outerRadius={70} paddingAngle={4} dataKey="value">
                    {riskDistribution.map((entry, index) => (
                      <Cell key={index} fill={entry.color} stroke="none" />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v, n) => [`${v} assessments`, n]} />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2 mt-2">
                {riskDistribution.map((d) => (
                  <div key={d.name} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ background: d.color }} />
                      <span className="text-gray-600 dark:text-gray-400">{d.name}</span>
                    </div>
                    <span className="font-bold text-gray-800 dark:text-gray-200">{d.value}</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-12 text-gray-400">
              <MdShield className="text-5xl mx-auto mb-3 opacity-30" />
              <p className="font-medium">No assessments yet</p>
            </div>
          )}
        </div>
      </div>

      {/* Charts Row 2 - Medicine Usage */}
      <div className="card">
        <h3 className="section-title mb-1">Monthly Antibiotic Usage</h3>
        <p className="section-subtitle mb-6">Number of antibiotic treatments per month</p>
        {medicineUsageData.length > 0 ? (
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={medicineUsageData} margin={{ top: 5, right: 10, bottom: 0, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" strokeOpacity={0.5} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="count" name="Treatments" fill="#16a34a" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="text-center py-12 text-gray-400">
            <MdMedication className="text-5xl mx-auto mb-3 opacity-30" />
            <p className="font-medium">No antibiotic data yet</p>
          </div>
        )}
      </div>

      {/* Recent Activities */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="section-title">Recent Activities</h3>
            <p className="section-subtitle">Latest farm events and treatments</p>
          </div>
        </div>
        {recentActivities.length > 0 ? (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Animal</th>
                  <th>Activity</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentActivities.map((row) => (
                  <tr key={row.id}>
                    <td className="text-gray-500 dark:text-gray-400 text-xs">
                      {new Date(row.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}
                    </td>
                    <td className="font-medium">{row.animal}</td>
                    <td>{row.activity}</td>
                    <td>
                      <span className={statusColors[row.status] || 'badge-gray'}>
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-12 text-gray-400">
            <p className="font-medium">No recent activities yet. Start by creating a risk assessment or logging an antibiotic.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FarmerDashboard;
