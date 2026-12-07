import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { authService } from '../services/authService';

const vetSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  mobile: z.string().regex(/^[0-9]{10}$/, "Mobile number must be 10 digits"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string(),
  registrationNumber: z.string().min(4, "Registration number is required"),
  hospitalName: z.string().min(2, "Hospital/Clinic name is required"),
  specialization: z.string().min(2, "Specialization is required"),
  experience: z.coerce.number().min(0, "Experience is required"),
  state: z.string().min(2, "State is required"),
  district: z.string().min(2, "District is required"),
  dob: z.string().min(1, "Date of birth is required"),
  gender: z.string().min(1, "Gender is required"),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export const VetSignup = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(vetSchema),
  });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await authService.signupVeterinarian(data);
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
          <h2 className="text-3xl font-bold tracking-tight text-textMain">Veterinarian Registration</h2>
          <p className="mt-2 text-sm text-textMuted">Join our network of veterinary professionals.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1">
              <label className="text-sm font-medium">Full Name *</label>
              <Input {...register('fullName')} error={errors.fullName} placeholder="Dr. John Doe" />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium">Email *</label>
              <Input {...register('email')} error={errors.email} placeholder="doctor@example.com" />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium">Mobile Number *</label>
              <Input {...register('mobile')} error={errors.mobile} placeholder="9876543210" />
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
            <h3 className="text-lg font-medium mb-4">Professional Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <label className="text-sm font-medium">Registration Number *</label>
                <Input {...register('registrationNumber')} error={errors.registrationNumber} placeholder="VCI-12345" />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium">Hospital / Clinic Name *</label>
                <Input {...register('hospitalName')} error={errors.hospitalName} placeholder="City Vet Clinic" />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium">Specialization *</label>
                <Input {...register('specialization')} error={errors.specialization} placeholder="Large Animals" />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium">Years of Experience *</label>
                <Input type="number" {...register('experience')} error={errors.experience} placeholder="5" />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium">State *</label>
                <Input {...register('state')} error={errors.state} />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium">District *</label>
                <Input {...register('district')} error={errors.district} />
              </div>
            </div>
          </div>

          <Button type="submit" className="w-full" size="lg" loading={loading}>Complete Registration</Button>
        </form>

        <div className="mt-6 text-center text-sm text-textMuted">
          Already have an account? <Link to="/login" className="font-medium text-brandBlue-600 hover:text-brandBlue-500">Log in</Link>
        </div>
      </div>
    </div>
  );
};
