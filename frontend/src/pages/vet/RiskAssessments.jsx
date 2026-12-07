import React, { useEffect, useState } from 'react';
import { vetService } from '../../services/vetService';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { CheckSquare, ArrowRight, ShieldCheck } from 'lucide-react';

export const RiskAssessments = () => {
  const [assessments, setAssessments] = useState([]);
  const [averageScore, setAverageScore] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    vetService.getRiskAssessments().then(data => {
      setAssessments(data.assessments || []);
      setAverageScore(data.averageScore || 0);
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setLoading(false);
    });
  }, []);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-textMain">Risk Assessments</h1>
          <p className="text-textMuted mt-1">Evaluate and manage biosecurity risks across farms.</p>
        </div>
        <Button variant="primary"><CheckSquare className="mr-2 h-4 w-4"/> New Assessment</Button>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Card className="bg-primary-50 dark:bg-primary-900/10 border-primary-200 dark:border-primary-800">
           <CardContent className="p-6 flex flex-col justify-center h-full">
             <div className="flex items-center mb-4">
               <ShieldCheck className="h-8 w-8 text-primary-600 mr-3" />
               <h3 className="text-lg font-bold text-primary-900 dark:text-primary-100">Average Safety Score</h3>
             </div>
             <p className="text-4xl font-extrabold text-primary-700 dark:text-primary-400">{averageScore} / 100</p>
             <p className="mt-2 text-sm text-primary-600 dark:text-primary-300">Across all registered patient farms</p>
           </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Assessments</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-borderLight">
              {loading ? (
                <div className="p-6 text-center text-textMuted">Loading...</div>
              ) : assessments.map((assessment) => (
                <div key={assessment.id} className="p-4 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-textMain">{assessment.farmName}</h4>
                    <p className="text-sm text-textMuted mt-1">{assessment.date}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <Badge variant={assessment.score >= 80 ? 'success' : (assessment.score >= 50 ? 'warning' : 'danger')}>
                      Score: {assessment.score}
                    </Badge>
                    <Button variant="ghost" size="sm" className="h-6 text-xs px-2">View <ArrowRight className="h-3 w-3 ml-1" /></Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
