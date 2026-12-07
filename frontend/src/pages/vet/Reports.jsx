import React, { useEffect, useState } from 'react';
import { vetService } from '../../services/vetService';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Download, FileText, BarChart2, PieChart } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export const Reports = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    vetService.getReports().then(setData).catch(console.error);
  }, []);

  const handleDownloadPdf = () => {
    window.print();
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-textMain">Reports & Analytics</h1>
        <p className="text-textMuted mt-1">Generate and download comprehensive health reports.</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <Button variant="primary" onClick={handleDownloadPdf}><Download className="mr-2 h-4 w-4"/> Export All Data</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center"><BarChart2 className="mr-2 h-5 w-5 text-brandBlue-500" /> Vaccination Trends</CardTitle>
            <Button variant="outline" size="sm" onClick={handleDownloadPdf}>Download PDF</Button>
          </CardHeader>
          <CardContent>
            <div className="h-64 mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip cursor={{ fill: 'transparent' }} />
                  <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center"><FileText className="mr-2 h-5 w-5 text-emerald-500" /> Standard Reports</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 border border-borderLight rounded-xl flex justify-between items-center hover:border-brandBlue-300 transition-colors cursor-pointer">
              <div>
                <h4 className="font-semibold text-textMain">Monthly Biosecurity Summary</h4>
                <p className="text-sm text-textMuted mt-1">Last generated: Jul 1, 2026</p>
              </div>
              <Button variant="ghost" size="icon" onClick={handleDownloadPdf}><Download className="h-5 w-5 text-textMuted" /></Button>
            </div>
            
            <div className="p-4 border border-borderLight rounded-xl flex justify-between items-center hover:border-brandBlue-300 transition-colors cursor-pointer">
              <div>
                <h4 className="font-semibold text-textMain">Medicine Compliance Report</h4>
                <p className="text-sm text-textMuted mt-1">Last generated: Jun 15, 2026</p>
              </div>
              <Button variant="ghost" size="icon" onClick={handleDownloadPdf}><Download className="h-5 w-5 text-textMuted" /></Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
