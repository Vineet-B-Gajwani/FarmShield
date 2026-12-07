import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Stethoscope, ArrowRight } from 'lucide-react';

export const Signup = () => {

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-2xl space-y-8">
        <div className="text-center">
          <h2 className="mt-6 text-3xl font-bold tracking-tight text-textMain">Choose your role</h2>
          <p className="mt-2 text-sm text-textMuted">Join Farm Shield as a farmer or a veterinarian to get started.</p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {/* Farmer Card */}
          <Link
            to="/signup/farmer"
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-borderLight bg-surface p-8 shadow-sm transition-all hover:border-primary-500 hover:shadow-md"
          >
            <div>
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary-100 text-primary-600 dark:bg-primary-900/30">
                <Leaf className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-textMain group-hover:text-primary-600">I am a Farmer</h3>
              <p className="mt-2 text-sm text-textMuted">
                Manage your farm, track animals, get disease alerts, and connect with vets.
              </p>
            </div>
            <div className="mt-6 flex items-center text-sm font-semibold text-primary-600">
              Continue as Farmer <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>

          {/* Veterinarian Card */}
          <Link
            to="/signup/veterinarian"
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-borderLight bg-surface p-8 shadow-sm transition-all hover:border-brandBlue-500 hover:shadow-md"
          >
            <div>
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brandBlue-100 text-brandBlue-600 dark:bg-brandBlue-900/30">
                <Stethoscope className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-textMain group-hover:text-brandBlue-600">I am a Veterinarian</h3>
              <p className="mt-2 text-sm text-textMuted">
                Manage your patient farms, monitor health risks, and prescribe medicines.
              </p>
            </div>
            <div className="mt-6 flex items-center text-sm font-semibold text-brandBlue-600">
              Continue as Vet <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        </div>
        
        <div className="text-center text-sm text-textMuted">
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-primary-600 hover:text-primary-500">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
};
