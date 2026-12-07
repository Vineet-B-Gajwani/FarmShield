import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Leaf, Stethoscope, Mail, Lock, Phone } from 'lucide-react';

// Dynamic schema based on role
const vetLoginSchema = z.object({
  identifier: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const farmerLoginSchema = z.object({
  identifier: z.string().regex(/^[0-9]{10}$/, "Mobile number must be 10 digits"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const Login = () => {

  const { login } = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState('veterinarian'); // default role
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: zodResolver(role === 'veterinarian' ? vetLoginSchema : farmerLoginSchema),
  });

  // Reset form when role changes so validation doesn't carry over
  const handleRoleChange = (newRole) => {
    setRole(newRole);
    reset();
  };

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await login({ identifier: data.identifier, password: data.password, role });
      toast.success("Successfully logged in!");
      navigate(role === 'veterinarian' ? '/dashboard/vet' : '/dashboard/farmer');
    } catch (error) {
      toast.error(error.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full bg-background">
      {/* Left side - Illustration */}
      <div className="hidden w-1/2 flex-col justify-center items-center bg-primary-900 p-12 lg:flex relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-800 to-primary-900 opacity-90 z-0"></div>
        <div className="z-10 text-white max-w-lg text-center">
          <Leaf className="w-16 h-16 mx-auto mb-6 text-primary-300" />
          <h1 className="text-4xl font-bold mb-4">Farm Shield</h1>
          <p className="text-lg text-primary-100">
            Digital Farm Management & Biosecurity Platform. Manage your farm, track medicines, and monitor disease risks effectively.
          </p>
        </div>
        <div className="z-10 mt-12 w-full max-w-md h-64 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-2xl flex items-center justify-center overflow-hidden">
          <img src="https://images.unsplash.com/photo-1500595046743-cd271d694d30?q=80&w=2074&auto=format&fit=crop" alt="Farm" className="w-full h-full object-cover opacity-90" />
        </div>
      </div>

      {/* Right side - Form */}
      <div className="flex w-full flex-col justify-center px-8 sm:px-16 lg:w-1/2 xl:px-24">
        <div className="mx-auto w-full max-w-sm">
          <div className="mb-8">
            <h2 className="text-3xl font-bold tracking-tight text-textMain">Login</h2>
            <p className="mt-2 text-sm text-textMuted">Welcome back! Please enter your details.</p>
          </div>

          <div className="mb-6 flex gap-4">
            <button
              type="button"
              onClick={() => handleRoleChange('veterinarian')}
              className={`flex-1 flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${
                role === 'veterinarian' ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20' : 'border-borderLight hover:border-primary-200'
              }`}
            >
              <Stethoscope className={`w-6 h-6 mb-2 ${role === 'veterinarian' ? 'text-primary-600' : 'text-textMuted'}`} />
              <span className={`text-sm font-medium ${role === 'veterinarian' ? 'text-primary-700 dark:text-primary-400' : 'text-textMuted'}`}>
                Veterinarian
              </span>
            </button>
            <button
              type="button"
              onClick={() => handleRoleChange('farmer')}
              className={`flex-1 flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${
                role === 'farmer' ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20' : 'border-borderLight hover:border-primary-200'
              }`}
            >
              <Leaf className={`w-6 h-6 mb-2 ${role === 'farmer' ? 'text-primary-600' : 'text-textMuted'}`} />
              <span className={`text-sm font-medium ${role === 'farmer' ? 'text-primary-700 dark:text-primary-400' : 'text-textMuted'}`}>
                Farmer
              </span>
            </button>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-1">
              <label className="text-sm font-medium text-textMain">
                {role === 'farmer' ? 'Mobile Number' : 'Email'}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  {role === 'farmer'
                    ? <Phone className="h-5 w-5 text-textMuted" />
                    : <Mail className="h-5 w-5 text-textMuted" />
                  }
                </div>
                <Input 
                  key={role}
                  {...register('identifier')} 
                  error={errors.identifier} 
                  placeholder={role === 'farmer' ? '9876543210' : 'you@example.com'}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium text-textMain">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-textMuted" />
                </div>
                <Input 
                  {...register('password')} 
                  type="password" 
                  error={errors.password} 
                  placeholder="••••••••" 
                  className="pl-10"
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-textMuted">
                  Remember me
                </label>
              </div>
              <div className="text-sm">
                <a href="#" className="font-medium text-primary-600 hover:text-primary-500">
                  Forgot password?
                </a>
              </div>
            </div>

            <Button type="submit" className="w-full" size="lg" loading={loading}>
              Login
            </Button>
          </form>

          <div className="mt-6 text-center text-sm text-textMuted">
            Don't have an account?{' '}
            <Link to="/signup" className="font-medium text-primary-600 hover:text-primary-500">
              Sign up
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
