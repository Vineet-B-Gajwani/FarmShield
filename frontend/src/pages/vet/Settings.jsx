import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { vetService } from '../../services/vetService';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';

export const Settings = () => {
  const { user, login } = useAuth(); // Assume login can be used to re-set the user in context if needed, or we just rely on local state
  const { theme, setTheme } = useTheme();
  
  const [name, setName] = useState(user?.name || '');
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await vetService.updateProfile({ full_name: name });
      alert("Profile updated successfully!");
      // Optionally update the context user here if your AuthContext supports it:
      // login(res.user); 
    } catch (err) {
      console.error(err);
      alert("Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-textMain">Settings</h1>
        <p className="text-textMuted mt-1">Manage your account settings and preferences.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Profile Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1">
              <label className="text-sm font-medium">Full Name</label>
              <Input value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium">Email Address</label>
              <Input defaultValue={user?.email} disabled />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium">Role</label>
              <Input defaultValue={user?.role?.toUpperCase()} disabled className="uppercase" />
            </div>
          </div>
          <Button className="mt-6" onClick={handleSave} disabled={saving}>
            {saving ? 'Saving...' : 'Save Changes'}
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Preferences</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-borderLight pb-4">
              <div>
                <h4 className="font-medium text-textMain">Theme</h4>
                <p className="text-sm text-textMuted">Select your preferred color theme.</p>
              </div>
              <select 
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
                className="flex h-10 w-40 rounded-md border border-borderLight bg-surface px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="light">Light Mode</option>
                <option value="dark">Dark Mode</option>
              </select>
            </div>
            

          </div>
        </CardContent>
      </Card>
    </div>
  );
};
