import React, { useEffect, useState } from 'react';
import { vetService } from '../../services/vetService';
import { Card, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import { Search, Filter, MoreHorizontal, FileText, Pill, X } from 'lucide-react';

export const Patients = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newPatient, setNewPatient] = useState({ name: '', species: '', breed: '', age: '', owner_id: 1 }); // Default owner_id to 1 for hackathon

  const loadPatients = () => {
    setLoading(true);
    vetService.getPatients()
      .then(data => {
        setPatients(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadPatients();
  }, []);

  const handleAddPatient = async (e) => {
    e.preventDefault();
    try {
      // Basic validation
      if (!newPatient.name || !newPatient.species || !newPatient.breed || !newPatient.age) {
        alert("Please fill all fields");
        return;
      }
      // Ensure age is integer
      const payload = { ...newPatient, age: parseInt(newPatient.age), medical_history: 'No history yet' };
      
      await vetService.addPatient(payload);
      setShowAddForm(false);
      setNewPatient({ name: '', species: '', breed: '', age: '', owner_id: 1 });
      loadPatients();
    } catch (err) {
      console.error(err);
      alert('Failed to add patient. Is the database updated?');
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Add Patient Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md bg-surface">
            <div className="flex flex-row justify-between items-center border-b border-borderLight p-4">
              <h2 className="text-lg font-bold">Add New Patient</h2>
              <Button variant="ghost" size="icon" onClick={() => setShowAddForm(false)}><X className="h-4 w-4" /></Button>
            </div>
            <CardContent className="pt-4">
              <form onSubmit={handleAddPatient} className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-1 block">Patient Name (Tag)</label>
                  <Input required value={newPatient.name} onChange={e => setNewPatient({...newPatient, name: e.target.value})} placeholder="e.g. Bessie" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Species / Animal Type</label>
                  <Input required value={newPatient.species} onChange={e => setNewPatient({...newPatient, species: e.target.value})} placeholder="e.g. Cow" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Breed</label>
                  <Input required value={newPatient.breed} onChange={e => setNewPatient({...newPatient, breed: e.target.value})} placeholder="e.g. Holstein" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Age (Years)</label>
                  <Input required type="number" min="0" value={newPatient.age} onChange={e => setNewPatient({...newPatient, age: e.target.value})} />
                </div>
                <Button type="submit" className="w-full">Register Patient</Button>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-textMain">Patients Directory</h1>
          <p className="text-textMuted mt-1">Manage all animals under your care.</p>
        </div>
        <Button variant="primary" onClick={() => setShowAddForm(true)}>Add New Patient</Button>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="p-4 border-b border-borderLight flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-textMuted" />
              <Input placeholder="Search by tag, owner, or type..." className="pl-10 max-w-md" />
            </div>
            <Button variant="outline" className="w-full sm:w-auto"><Filter className="mr-2 h-4 w-4" /> Filter</Button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-textMuted uppercase bg-gray-50 dark:bg-gray-800/50">
                <tr>
                  <th className="px-6 py-4 font-medium">Tag ID</th>
                  <th className="px-6 py-4 font-medium">Animal Type</th>
                  <th className="px-6 py-4 font-medium">Owner</th>
                  <th className="px-6 py-4 font-medium">Age</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-textMuted">Loading patients...</td>
                  </tr>
                ) : patients.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-textMuted">No patients found.</td>
                  </tr>
                ) : patients.map((patient) => (
                  <tr key={patient.id} className="border-b border-borderLight hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                    <td className="px-6 py-4 font-semibold text-textMain">{patient.tag}</td>
                    <td className="px-6 py-4 text-textMain">{patient.type}</td>
                    <td className="px-6 py-4 text-textMain">{patient.owner}</td>
                    <td className="px-6 py-4 text-textMuted">{patient.age}</td>
                    <td className="px-6 py-4">
                      <Badge variant={patient.status === 'Healthy' ? 'success' : 'danger'}>
                        {patient.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <Button variant="ghost" size="icon"><FileText className="h-4 w-4" /></Button>
                      <Button variant="ghost" size="icon"><Pill className="h-4 w-4" /></Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="p-4 border-t border-borderLight flex items-center justify-between">
            <span className="text-sm text-textMuted">Showing {patients.length} results</span>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" disabled>Previous</Button>
              <Button variant="outline" size="sm">Next</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
