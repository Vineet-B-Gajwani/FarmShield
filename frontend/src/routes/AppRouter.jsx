import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute';
import { GuestRoute } from './GuestRoute';

import { Landing } from '../pages/Landing';
import { Login } from '../pages/Login';
import { Signup } from '../pages/Signup';
import { FarmerSignup } from '../pages/FarmerSignup';
import { VetSignup } from '../pages/VetSignup';

// Vet Dashboard Layout and Pages
import { DashboardLayout } from '../layouts/DashboardLayout';
import { DashboardOverview } from '../pages/vet/DashboardOverview';
import { Patients } from '../pages/vet/Patients';
import { MedicineTracker } from '../pages/vet/MedicineTracker';
import { DiseaseAlerts } from '../pages/vet/DiseaseAlerts';
import { RiskAssessments } from '../pages/vet/RiskAssessments';
import { Reports } from '../pages/vet/Reports';
import { Settings } from '../pages/vet/Settings';

// Farmer Dashboard Layout and Pages
import FarmerDashboardLayout from '../layouts/FarmerDashboardLayout';
import FarmerDashboard from '../pages/farmer/Dashboard';
import RiskAssessment from '../pages/farmer/RiskAssessment';
import AntibioticMonitoring from '../pages/farmer/AntibioticMonitoring';
import Chatbot from '../pages/farmer/Chatbot';
import FarmerNotifications from '../pages/farmer/Notifications';
import FarmerProfile from '../pages/farmer/Profile';

const NotFound = () => <div className="p-10 text-center text-2xl font-bold">404 - Not Found</div>;

const router = createBrowserRouter([
  {
    path: '/',
    element: <Landing />,
  },
  {
    element: <GuestRoute />,
    children: [
      { path: '/login', element: <Login /> },
      { path: '/signup', element: <Signup /> },
      { path: '/signup/farmer', element: <FarmerSignup /> },
      { path: '/signup/veterinarian', element: <VetSignup /> },
    ]
  },
  {
    element: <ProtectedRoute allowedRoles={['farmer']} />,
    children: [
      { 
        path: '/dashboard/farmer', 
        element: <FarmerDashboardLayout />,
        children: [
          { index: true, element: <FarmerDashboard /> },
          { path: 'risk', element: <RiskAssessment /> },
          { path: 'antibiotics', element: <AntibioticMonitoring /> },
          { path: 'chatbot', element: <Chatbot /> },
          { path: 'notifications', element: <FarmerNotifications /> },
          { path: 'profile', element: <FarmerProfile /> },
        ]
      },
    ]
  },
  {
    element: <ProtectedRoute allowedRoles={['veterinarian']} />,
    children: [
      { 
        path: '/dashboard/vet', 
        element: <DashboardLayout />,
        children: [
          { index: true, element: <DashboardOverview /> },
          { path: 'patients', element: <Patients /> },
          { path: 'medicine', element: <MedicineTracker /> },
          { path: 'alerts', element: <DiseaseAlerts /> },
          { path: 'risk', element: <RiskAssessments /> },
          { path: 'reports', element: <Reports /> },
          { path: 'settings', element: <Settings /> },
        ]
      },
    ]
  },
  {
    path: '*',
    element: <NotFound />
  }
]);

export const AppRouter = () => {
  return <RouterProvider router={router} />;
};
