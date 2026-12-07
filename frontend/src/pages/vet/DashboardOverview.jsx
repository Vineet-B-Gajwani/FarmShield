import React, { useEffect, useState } from 'react';
import { vetService } from '../../services/vetService';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Users, Building2, HeartPulse, ShieldAlert, Calendar, MapPin, ArrowUpRight } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Link } from 'react-router-dom';
export const DashboardOverview = () => {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    vetService.getDashboard()
      .then(setData)
      .catch(err => {
        console.error(err);
        setError(err.message || "Failed to load dashboard");
      });
  }, []);

  if (error) return (
    <div className="flex h-full items-center justify-center flex-col gap-4">
      <p className="text-red-500 font-medium">Error: {error}</p>
      <p className="text-textMuted text-sm">Make sure the database tables (pets, appointments) are created. Run: <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">mysql -u root -p &lt; db.sql</code></p>
    </div>
  );

  if (!data) return (
    <div className="flex h-full items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-t-2 border-brandBlue-500"></div>
    </div>
  );

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-textMain">Dashboard Overview</h1>
        <p className="text-textMuted mt-1">Here is what's happening with your patients today.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-textMuted">Animals Under Care</p>
                <p className="text-3xl font-bold text-textMain mt-2">{data.animalsUnderCare}</p>
              </div>
              <div className="rounded-xl bg-brandBlue-100 p-3 dark:bg-brandBlue-900/30">
                <HeartPulse className="h-6 w-6 text-brandBlue-600 dark:text-brandBlue-400" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <span className="text-green-500 font-medium flex items-center"><ArrowUpRight className="h-4 w-4 mr-1"/> 12%</span>
              <span className="text-textMuted ml-2">from last month</span>
            </div>
          </CardContent>
        </Card>
        
        <Card className="hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-textMuted">Pending Visits</p>
                <p className="text-3xl font-bold text-textMain mt-2">{data.pendingVisits}</p>
              </div>
              <div className="rounded-xl bg-amber-100 p-3 dark:bg-amber-900/30">
                <Calendar className="h-6 w-6 text-amber-600 dark:text-amber-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-textMuted">Total Farms</p>
                <p className="text-3xl font-bold text-textMain mt-2">{data.totalFarms}</p>
              </div>
              <div className="rounded-xl bg-emerald-100 p-3 dark:bg-emerald-900/30">
                <Building2 className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-textMuted">Risk Assessments</p>
                <p className="text-3xl font-bold text-textMain mt-2">{data.riskAssessments}</p>
              </div>
              <div className="rounded-xl bg-purple-100 p-3 dark:bg-purple-900/30">
                <ShieldAlert className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Chart and Activity */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Case History (Last 6 Months)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data.chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorCases" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}`} />
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#374151" opacity={0.2} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border-light)', borderRadius: '8px' }} 
                    itemStyle={{ color: 'var(--text-main)' }}
                  />
                  <Area type="monotone" dataKey="cases" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorCases)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Upcoming Visits</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {data.upcomingVisits.map(visit => (
                <div key={visit.id} className="flex items-start">
                  <div className="bg-brandBlue-50 dark:bg-brandBlue-900/20 rounded-full p-2 mr-4">
                    <Calendar className="h-5 w-5 text-brandBlue-600 dark:text-brandBlue-400" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-textMain">{visit.farmName}</h4>
                    <p className="text-sm text-textMuted">{visit.farmerName}</p>
                    <div className="flex items-center mt-1 text-xs text-textMuted font-medium">
                      <Calendar className="h-3 w-3 mr-1" /> {new Date(visit.date).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}
                    </div>
                  </div>
                </div>
              ))}
              <Link to="/dashboard/vet/patients">
                <Button variant="outline" className="w-full mt-4">View All Visits</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Recent Alerts */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Alerts</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {data.recentAlerts.map(alert => (
              <div key={alert.id} className="flex items-center justify-between p-4 rounded-xl border border-borderLight bg-gray-50/50 dark:bg-gray-800/20">
                <div className="flex items-center">
                  <div className={`rounded-full p-2 mr-4 ${alert.severity === 'high' ? 'bg-red-100 text-red-600 dark:bg-red-900/30' : 'bg-amber-100 text-amber-600 dark:bg-amber-900/30'}`}>
                    <ShieldAlert className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-textMain">{alert.type} Alert</h4>
                    <p className="text-sm text-textMuted">{alert.message}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <Badge variant={alert.severity === 'high' ? 'danger' : 'warning'}>
                    {alert.severity.toUpperCase()}
                  </Badge>
                  <span className="text-xs text-textMuted mt-2">{alert.date}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
