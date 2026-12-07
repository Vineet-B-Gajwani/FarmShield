import React, { useEffect, useState } from 'react';
import { vetService } from '../../services/vetService';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import { Search, Pill, AlertTriangle, Plus, X } from 'lucide-react';

export const MedicineTracker = () => {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newMed, setNewMed] = useState({ name: '', stock: 0, expiryDate: '' });

  const loadMedicines = () => {
    setLoading(true);
    vetService.getMedicines()
      .then(data => {
        setMedicines(data);
        setLoading(false);
      })
      .catch(console.error);
  };

  useEffect(() => {
    loadMedicines();
  }, []);

  const handleAddMedicine = async (e) => {
    e.preventDefault();
    try {
      await vetService.addMedicine(newMed);
      setShowAddForm(false);
      setNewMed({ name: '', stock: 0, expiryDate: '' });
      loadMedicines();
    } catch (err) {
      console.error(err);
      alert('Failed to add medicine');
    }
  };

  // Calculate compliance dummy logic
  const expiredCount = medicines.filter(m => m.status === 'Expired').length;
  const expiringSoon = medicines.filter(m => m.status === 'Low Stock' || m.status === 'Expired').length;
  
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Add Medicine Modal/Form Overlay */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md bg-surface">
            <CardHeader className="flex flex-row justify-between items-center border-b border-borderLight pb-3">
              <CardTitle>Add New Medicine</CardTitle>
              <Button variant="ghost" size="icon" onClick={() => setShowAddForm(false)}><X className="h-4 w-4" /></Button>
            </CardHeader>
            <CardContent className="pt-4">
              <form onSubmit={handleAddMedicine} className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-1 block">Medicine Name</label>
                  <Input required value={newMed.name} onChange={e => setNewMed({...newMed, name: e.target.value})} placeholder="e.g. Amoxicillin" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Stock Quantity</label>
                  <Input required type="number" min="0" value={newMed.stock} onChange={e => setNewMed({...newMed, stock: parseInt(e.target.value)})} />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Expiry Date</label>
                  <Input required type="date" value={newMed.expiryDate} onChange={e => setNewMed({...newMed, expiryDate: e.target.value})} />
                </div>
                <Button type="submit" className="w-full">Add to Inventory</Button>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-textMain">Medicine Tracker</h1>
          <p className="text-textMuted mt-1">Monitor inventory, expiries, and compliance.</p>
        </div>
        <Button variant="primary" onClick={() => setShowAddForm(true)}><Plus className="mr-2 h-4 w-4"/> Add Medicine</Button>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <Card className="bg-brandBlue-50 dark:bg-brandBlue-900/10 border-brandBlue-200 dark:border-brandBlue-800">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-brandBlue-800 dark:text-brandBlue-300">Overall Compliance</h3>
            <div className="mt-4 flex items-end">
              <span className="text-4xl font-extrabold text-brandBlue-600 dark:text-brandBlue-400">84%</span>
              <span className="ml-2 text-sm text-brandBlue-600 dark:text-brandBlue-400 mb-1">this month</span>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-red-50 dark:bg-red-900/10 border-red-200 dark:border-red-800">
          <CardContent className="p-6 flex justify-between items-center h-full">
            <div>
              <h3 className="text-lg font-semibold text-red-800 dark:text-red-300">Expiring Soon</h3>
              <p className="mt-1 text-3xl font-extrabold text-red-600 dark:text-red-400">2 <span className="text-sm font-normal">items</span></p>
            </div>
            <AlertTriangle className="h-10 w-10 text-red-500 opacity-50" />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Inventory List</CardTitle>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-textMuted" />
              <Input placeholder="Search medicines..." className="pl-9 h-9" />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-textMuted uppercase bg-gray-50 dark:bg-gray-800/50">
                <tr>
                  <th className="px-6 py-4 font-medium">Medicine Name</th>
                  <th className="px-6 py-4 font-medium">Stock Level</th>
                  <th className="px-6 py-4 font-medium">Expiry Date</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-8 text-center text-textMuted">Loading medicines...</td>
                  </tr>
                ) : medicines.map((med) => (
                  <tr key={med.id} className="border-b border-borderLight hover:bg-gray-50 dark:hover:bg-gray-800/50">
                    <td className="px-6 py-4 font-semibold text-textMain flex items-center">
                      <Pill className="h-4 w-4 mr-2 text-textMuted" />
                      {med.name}
                    </td>
                    <td className="px-6 py-4 text-textMain">{med.stock} units</td>
                    <td className="px-6 py-4 text-textMain">{med.expiryDate}</td>
                    <td className="px-6 py-4">
                      <Badge variant={med.status === 'In Stock' ? 'success' : 'warning'}>
                        {med.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Button variant="ghost" size="sm">Edit</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
