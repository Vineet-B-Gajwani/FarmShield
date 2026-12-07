import React, { useEffect, useState } from 'react';
import { vetService } from '../../services/vetService';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { ShieldAlert, MapPin, Map as MapIcon, Bell } from 'lucide-react';
import { Button } from '../../components/ui/Button';

export const DiseaseAlerts = () => {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    vetService.getDiseaseAlerts()
      .then(data => {
        setAlerts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-textMain">Disease Alerts</h1>
        <p className="text-textMuted mt-1">Real-time epidemiological alerts and outbreak mapping.</p>
      </div>

      <div className="space-y-4">
          {alerts.map((alert) => (
            <Card key={alert.id} className={`border-l-4 ${alert.severity === 'high' ? 'border-l-red-500' : 'border-l-amber-500'}`}>
              <CardContent className="p-6">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-full ${alert.severity === 'high' ? 'bg-red-100 text-red-600' : 'bg-amber-100 text-amber-600'}`}>
                      <ShieldAlert className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-textMain">{alert.disease}</h3>
                      <div className="flex items-center text-sm text-textMuted mt-1">
                        <MapPin className="h-4 w-4 mr-1" /> {alert.location}
                      </div>
                    </div>
                  </div>
                  <Badge variant={alert.severity === 'high' ? 'danger' : 'warning'}>
                    {alert.severity.toUpperCase()}
                  </Badge>
                </div>
                <p className="mt-4 text-textMain">{alert.description}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs text-textMuted flex items-center"><Bell className="h-3 w-3 mr-1" /> {alert.time}</span>
                  <Button variant="outline" size="sm">View Recommendations</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
    </div>
  );
};
