import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Leaf, User, Mail, Phone, MapPin, Lock, ArrowRight } from 'lucide-react';

export default function Register() {
  const [role, setRole] = useState('farmer');
  const navigate = useNavigate();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    // Dummy register logic
    navigate('/dashboard');
  };

  const roles = [
    { id: 'farmer', label: 'Farmer' },
    { id: 'buyer', label: 'Buyer' },
    { id: 'supplier', label: 'Supplier' },
    { id: 'service', label: 'Service Provider' },
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-earth-50">
      <div className="max-w-xl w-full bg-white rounded-2xl shadow-sm border border-earth-100 p-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-earth-100 mb-4">
            <Leaf className="w-6 h-6 text-earth-600" />
          </div>
          <h2 className="text-2xl font-heading font-bold text-earth-900">Create an Account</h2>
          <p className="mt-2 text-sm text-earth-600">Join the B PATIL AGRICONNECT ecosystem</p>
        </div>

        <form className="space-y-6" onSubmit={handleRegister}>
          {/* Role Selection */}
          <div>
            <label className="block text-sm font-medium text-earth-800 mb-3">I am a...</label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {roles.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRole(r.id)}
                  className={`py-2 px-3 text-sm font-medium rounded-xl border transition-colors ${
                    role === r.id
                      ? 'bg-earth-50 border-earth-500 text-earth-700'
                      : 'bg-white border-earth-200 text-earth-600 hover:border-earth-300'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-earth-800 mb-2">Full Name</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-earth-400" />
                </div>
                <input
                  type="text"
                  required
                  className="block w-full pl-10 pr-3 py-2.5 border border-earth-200 rounded-xl focus:ring-2 focus:ring-earth-500 focus:border-earth-500 bg-earth-50/50"
                  placeholder="John Doe"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-earth-800 mb-2">Phone Number</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Phone className="h-5 w-5 text-earth-400" />
                </div>
                <input
                  type="tel"
                  required
                  className="block w-full pl-10 pr-3 py-2.5 border border-earth-200 rounded-xl focus:ring-2 focus:ring-earth-500 focus:border-earth-500 bg-earth-50/50"
                  placeholder="+91 98765 43210"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-earth-800 mb-2">Location</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <MapPin className="h-5 w-5 text-earth-400" />
              </div>
              <input
                type="text"
                required
                className="block w-full pl-10 pr-3 py-2.5 border border-earth-200 rounded-xl focus:ring-2 focus:ring-earth-500 focus:border-earth-500 bg-earth-50/50"
                placeholder="City, State"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-earth-800 mb-2">Email Address (Optional)</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-earth-400" />
              </div>
              <input
                type="email"
                className="block w-full pl-10 pr-3 py-2.5 border border-earth-200 rounded-xl focus:ring-2 focus:ring-earth-500 focus:border-earth-500 bg-earth-50/50"
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-earth-800 mb-2">Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock className="h-5 w-5 text-earth-400" />
              </div>
              <input
                type="password"
                required
                className="block w-full pl-10 pr-3 py-2.5 border border-earth-200 rounded-xl focus:ring-2 focus:ring-earth-500 focus:border-earth-500 bg-earth-50/50"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-earth-600 hover:bg-earth-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-earth-500 transition-colors"
          >
            Create Account <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-sm text-earth-600">
            Already have an account?{' '}
            <Link to="/login" className="font-medium text-earth-600 hover:text-earth-500">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
