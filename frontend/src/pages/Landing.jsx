import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Leaf, Activity, ShieldAlert, Pill, Menu, X, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { useTheme } from '../contexts/ThemeContext';

export const Landing = () => {

  const { theme, toggleTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const stats = [
    { label: 'Active Farms', value: '10K+' },
    { label: 'Veterinarians', value: '500+' },
    { label: 'Animals Tracked', value: '1M+' },
    { label: 'Risk Assessments', value: '50K+' },
  ];

  const features = [
    {
      title: 'Medicine Tracking',
      description: 'Keep track of all medicines administered, check expiry dates, and maintain compliance records.',
      icon: <Pill className="h-6 w-6 text-brandBlue-500" />,
      color: 'bg-brandBlue-50 dark:bg-brandBlue-900/20'
    },
    {
      title: 'Risk Assessment',
      description: 'Evaluate farm biosecurity risks with interactive checklists and generate safety scores.',
      icon: <CheckCircle2 className="h-6 w-6 text-primary-500" />,
      color: 'bg-primary-50 dark:bg-primary-900/20'
    },
    {
      title: 'Disease Alerts',
      description: 'Receive real-time notifications about disease outbreaks in your vicinity.',
      icon: <ShieldAlert className="h-6 w-6 text-red-500" />,
      color: 'bg-red-50 dark:bg-red-900/20'
    },
    {
      title: 'Farm Management',
      description: 'Manage all your livestock data, schedules, and veterinary visits in one place.',
      icon: <Activity className="h-6 w-6 text-amber-500" />,
      color: 'bg-amber-50 dark:bg-amber-900/20'
    }
  ];

  const faqs = [
    { q: 'How do I register my farm?', a: 'Click on the Sign Up button, select Farmer, and fill in your details to get started instantly.' },
    { q: 'Is this platform free for farmers?', a: 'Yes, basic farm management and tracking features are completely free for registered farmers.' },
    { q: 'How do veterinarians use this system?', a: 'Vets can register with their VCI number, manage patient farms, prescribe medicines, and submit risk assessments.' }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 w-full border-b border-borderLight bg-surface/80 backdrop-blur-lg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <Leaf className="h-8 w-8 text-primary-600" />
              <span className="text-xl font-bold text-textMain tracking-tight">Farm Shield</span>
            </div>
            
            <div className="hidden md:block">
              <div className="ml-10 flex items-center space-x-8">
                <a href="#features" className="text-textMuted hover:text-primary-600 font-medium">Features</a>
                <a href="#about" className="text-textMuted hover:text-primary-600 font-medium">About</a>
                <a href="#faq" className="text-textMuted hover:text-primary-600 font-medium">FAQ</a>
                <a href="#contact" className="text-textMuted hover:text-primary-600 font-medium">Contact</a>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-4">
              <button onClick={toggleTheme} className="text-textMuted hover:text-textMain p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800">
                {theme === 'light' ? '🌙' : '☀️'}
              </button>

              <Link to="/login"><Button variant="ghost">Log in</Button></Link>
              <Link to="/signup"><Button>Sign up</Button></Link>
            </div>

            <div className="md:hidden flex items-center">
              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-textMuted p-2">
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-surface border-b border-borderLight p-4">
            <div className="flex flex-col space-y-4">
              <a href="#features" className="text-textMuted font-medium" onClick={() => setIsMobileMenuOpen(false)}>Features</a>
              <a href="#faq" className="text-textMuted font-medium" onClick={() => setIsMobileMenuOpen(false)}>FAQ</a>
              <div className="pt-4 border-t border-borderLight flex flex-col gap-2">
                <Link to="/login" onClick={() => setIsMobileMenuOpen(false)}><Button variant="outline" className="w-full">Log in</Button></Link>
                <Link to="/signup" onClick={() => setIsMobileMenuOpen(false)}><Button className="w-full">Sign up</Button></Link>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-32 lg:pt-32">
        <div className="absolute inset-0 bg-primary-50/50 dark:bg-primary-900/10 -z-10"></div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-4xl md:text-6xl font-extrabold text-textMain tracking-tight leading-tight"
            >
              Digital Farm Management & <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-brandBlue-500">Biosecurity</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-6 text-lg md:text-xl text-textMuted"
            >
              Empowering farmers and veterinarians with modern tools to track medicines, monitor disease risks, and ensure livestock health.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-10 flex flex-col sm:flex-row justify-center gap-4"
            >
              <Link to="/signup">
                <Button size="lg" className="w-full sm:w-auto font-bold px-8">
                  Get Started <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/login">
                <Button variant="outline" size="lg" className="w-full sm:w-auto font-bold px-8">
                  Login to Dashboard
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-borderLight bg-surface py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat, index) => (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                key={index} 
                className="text-center"
              >
                <div className="text-3xl font-extrabold text-primary-600 dark:text-primary-400">{stat.value}</div>
                <div className="mt-1 text-sm font-medium text-textMuted">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-textMain tracking-tight">Everything you need to manage your farm</h2>
            <p className="mt-4 text-lg text-textMuted max-w-2xl mx-auto">
              A comprehensive suite of tools designed specifically for modern livestock management and biosecurity.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                key={index} 
                className="flex flex-col sm:flex-row gap-6 bg-surface p-8 rounded-2xl border border-borderLight shadow-sm hover:shadow-md transition-shadow"
              >
                <div className={`flex-shrink-0 flex items-center justify-center h-14 w-14 rounded-xl ${feature.color}`}>
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-textMain">{feature.title}</h3>
                  <p className="mt-2 text-textMuted leading-relaxed">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 bg-surface border-t border-borderLight">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-textMain mb-12 tracking-tight">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-background rounded-xl p-6 border border-borderLight">
                <h3 className="text-lg font-semibold text-textMain">{faq.q}</h3>
                <p className="mt-2 text-textMuted">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <Leaf className="h-6 w-6 text-primary-500" />
                <span className="text-xl font-bold text-white tracking-tight">Farm Shield</span>
              </div>
              <p className="text-gray-400 max-w-sm">
                Empowering the future of agriculture with digital farm management and advanced biosecurity tools.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#features" className="hover:text-primary-400 transition-colors">Features</a></li>
                <li><a href="#about" className="hover:text-primary-400 transition-colors">About Us</a></li>
                <li><Link to="/login" className="hover:text-primary-400 transition-colors">Login</Link></li>
              </ul>
            </div>
            <div id="contact">
              <h4 className="text-white font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>support@wdps2.com</li>
                <li>+1 (555) 123-4567</li>
                <li>123 Agri Tech Park, Innovation City</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500 text-sm">
            © {new Date().getFullYear()} Farm Shield. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};
