import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { authService } from '../services/authService';

const farmerSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address").optional().or(z.literal('')),
  mobile: z.string().regex(/^[0-9]{10}$/, "Mobile number must be 10 digits"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string(),
  address: z.string().min(5, "Address is required"),
  village: z.string().min(2, "Village is required"),
  taluka: z.string().min(2, "Taluka is required"),
  district: z.string().min(2, "District is required"),
  state: z.string().min(2, "State is required"),
  pincode: z.string().regex(/^[0-9]{6}$/, "Invalid pincode"),
  dob: z.string().min(1, "Date of birth is required"),
  gender: z.string().min(1, "Gender is required"),
  farmName: z.string().min(2, "Farm name is required"),
  animalType: z.string().min(1, "Animal type is required"),
  animalCount: z.coerce.number().min(1, "Must have at least 1 animal"),
  acceptTerms: z.literal(true, { errorMap: () => ({ message: "You must accept terms" }) }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export const FarmerSignup = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(farmerSchema),
  });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await authService.signupFarmer(data);
      toast.success("Account created successfully!");
      navigate('/login');
    } catch (error) {
      toast.error(error.message || "Signup failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen justify-center items-center bg-background py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-3xl bg-surface p-8 rounded-2xl shadow-sm border border-borderLight">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-textMain">Farmer Registration</h2>
          <p className="mt-2 text-sm text-textMuted">Fill in the details to create your farm profile.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1">
              <label className="text-sm font-medium">Full Name *</label>
              <Input {...register('fullName')} error={errors.fullName} placeholder="John Doe" />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium">Mobile Number *</label>
              <Input {...register('mobile')} error={errors.mobile} placeholder="9876543210" />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium">Email (Optional)</label>
              <Input {...register('email')} error={errors.email} placeholder="you@example.com" />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium">Password *</label>
              <Input type="password" {...register('password')} error={errors.password} placeholder="••••••••" />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium">Confirm Password *</label>
              <Input type="password" {...register('confirmPassword')} error={errors.confirmPassword} placeholder="••••••••" />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium">Date of Birth *</label>
              <Input type="date" {...register('dob')} error={errors.dob} />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium">Gender *</label>
              <select {...register('gender')} className="flex h-10 w-full rounded-md border border-borderLight bg-surface px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500">
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
              {errors.gender && <p className="mt-1 text-xs text-red-500">{errors.gender.message}</p>}
            </div>
          </div>

          <div className="border-t border-borderLight pt-6">
            <h3 className="text-lg font-medium mb-4">Farm Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1 md:col-span-2">
                <label className="text-sm font-medium">Farm Name *</label>
                <Input {...register('farmName')} error={errors.farmName} placeholder="Green Pastures" />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium">Animal Type *</label>
                <select {...register('animalType')} className="flex h-10 w-full rounded-md border border-borderLight bg-surface px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500">
                  <option value="">Select Type</option>
                  <option value="poultry">Poultry</option>
                  <option value="pig">Pig</option>
                  <option value="goat">Goat</option>
                  <option value="cow">Cow</option>
                  <option value="buffalo">Buffalo</option>
                  <option value="others">Others</option>
                </select>
                {errors.animalType && <p className="mt-1 text-xs text-red-500">{errors.animalType.message}</p>}
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium">Number of Animals *</label>
                <Input type="number" {...register('animalCount')} error={errors.animalCount} placeholder="50" />
              </div>
            </div>
          </div>

          <div className="border-t border-borderLight pt-6">
            <h3 className="text-lg font-medium mb-4">Address</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-1 md:col-span-3">
                <label className="text-sm font-medium">Full Address *</label>
                <Input {...register('address')} error={errors.address} placeholder="123 Farm Lane" />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium">Village *</label>
                <Input {...register('village')} error={errors.village} />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium">Taluka *</label>
                <Input {...register('taluka')} error={errors.taluka} />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium">District *</label>
                <Input {...register('district')} error={errors.district} />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium">State *</label>
                <Input {...register('state')} error={errors.state} />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium">Pincode *</label>
                <Input {...register('pincode')} error={errors.pincode} />
              </div>
            </div>
          </div>

          <div className="pt-4 flex items-center">
             <input type="checkbox" {...register('acceptTerms')} className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500" />
             <label className="ml-2 block text-sm text-textMuted">I accept the terms and conditions</label>
          </div>
          {errors.acceptTerms && <p className="mt-1 text-xs text-red-500">{errors.acceptTerms.message}</p>}

          <Button type="submit" className="w-full" size="lg" loading={loading}>Complete Registration</Button>
        </form>
        
        <div className="mt-6 text-center text-sm text-textMuted">
          Already have an account? <Link to="/login" className="font-medium text-primary-600 hover:text-primary-500">Log in</Link>
        </div>
      </div>
    </div>
  );
};
