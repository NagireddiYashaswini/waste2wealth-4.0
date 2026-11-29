import React, { useState } from 'react';
import { X, Lock, Mail, User, Building, ShieldCheck, KeyRound } from 'lucide-react';
import { api } from '../services/api';

export default function AuthModal({ isOpen, onClose, onAuthSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('executive@waste2wealth.io');
  const [password, setPassword] = useState('password123');
  const [name, setName] = useState('');
  const [role, setRole] = useState('Sustainability Director');
  const [organization, setOrganization] = useState('Regional Eco-Industrial Alliance');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isLogin) {
        const res = await api.login(email, password);
        onAuthSuccess(res.user);
        onClose();
      } else {
        if (!name.trim()) throw new Error('Please enter your full name');
        const res = await api.signup({ name, email, password, role, organization });
        onAuthSuccess(res.user);
        onClose();
      }
    } catch (err) {
      setError(err.message || 'Authentication error. Please check credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoSelect = (demoEmail, demoRole, demoOrg, demoName) => {
    setIsLogin(true);
    setEmail(demoEmail);
    setPassword('password123');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-[#131F30] border border-white/[0.08] rounded-2xl p-6 shadow-2xl">
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-[#94A3B8] hover:text-[#F1F5F9] p-1.5 rounded-lg hover:bg-[#19263A] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center mb-5">
          <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#10B981]/10 border border-[#10B981]/25 text-[#10B981] mb-2.5">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-[#F1F5F9] tracking-tight">
            {isLogin ? 'Enterprise Portal Access' : 'Register Facility Account'}
          </h3>
          <p className="text-[11px] text-[#94A3B8] font-mono mt-0.5">
            WASTE2WEALTH 4.0 Autonomous Industrial Surveillance
          </p>
        </div>

        {/* Quick Demo Fill Buttons for Reviewers */}
        <div className="mb-4 p-3 rounded-xl bg-[#101827] border border-white/[0.06] text-xs">
          <div className="text-[10px] font-mono font-semibold text-[#94A3B8] uppercase tracking-wider mb-2 flex items-center space-x-1">
            <KeyRound className="w-3 h-3 text-[#06B6D4]" />
            <span>Fast Reviewer Demo Personas:</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleDemoSelect('executive@waste2wealth.io', 'Chief Sustainability Officer', 'Circular Corridor Council', 'Dr. Sarah Jenkins')}
              className="px-2.5 py-1.5 rounded-lg bg-[#131F30] hover:bg-[#19263A] text-[11px] text-[#10B981] font-medium text-left border border-[#10B981]/20 hover:border-[#10B981]/40 transition-colors"
            >
              👩‍💼 Dr. Sarah Jenkins
              <div className="text-[9px] text-[#94A3B8] truncate">Chief Sustainability Officer</div>
            </button>
            <button
              type="button"
              onClick={() => handleDemoSelect('engineer@waste2wealth.io', 'Lead Plant Operations Engineer', 'Steel & Auto Alliance', 'Marcus Vance')}
              className="px-2.5 py-1.5 rounded-lg bg-[#131F30] hover:bg-[#19263A] text-[11px] text-[#06B6D4] font-medium text-left border border-[#06B6D4]/20 hover:border-[#06B6D4]/40 transition-colors"
            >
              👨‍🏭 Marcus Vance
              <div className="text-[9px] text-[#94A3B8] truncate">Plant Operations Lead</div>
            </button>
          </div>
        </div>

        {/* Tab Toggle */}
        <div className="flex border-b border-white/[0.06] mb-4">
          <button
            onClick={() => setIsLogin(true)}
            className={`flex-1 py-2 text-xs font-semibold font-mono border-b-2 transition-colors ${
              isLogin ? 'border-[#10B981] text-[#10B981]' : 'border-transparent text-[#94A3B8] hover:text-[#F1F5F9]'
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => setIsLogin(false)}
            className={`flex-1 py-2 text-xs font-semibold font-mono border-b-2 transition-colors ${
              !isLogin ? 'border-[#10B981] text-[#10B981]' : 'border-transparent text-[#94A3B8] hover:text-[#F1F5F9]'
            }`}
          >
            Register Facility
          </button>
        </div>

        {error && (
          <div className="mb-4 p-2.5 rounded-lg bg-[#EF4444]/10 border border-[#EF4444]/30 text-[#EF4444] text-xs">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3 text-xs">
          {!isLogin && (
            <div>
              <label className="block text-[#94A3B8] font-medium mb-1">Full Legal Name</label>
              <div className="relative">
                <User className="w-4 h-4 text-[#64748B] absolute left-3 top-2.5" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Marcus Vance, PE"
                  className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#101827] border border-white/[0.08] text-[#F1F5F9] placeholder-[#64748B] focus:outline-none focus:border-[#10B981]"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-[#94A3B8] font-medium mb-1">Corporate / Institute Email</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#64748B] absolute left-3 top-2.5" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#101827] border border-white/[0.08] text-[#F1F5F9] placeholder-[#64748B] focus:outline-none focus:border-[#10B981]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[#94A3B8] font-medium mb-1">Access Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#64748B] absolute left-3 top-2.5" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#101827] border border-white/[0.08] text-[#F1F5F9] placeholder-[#64748B] focus:outline-none focus:border-[#10B981]"
              />
            </div>
          </div>

          {!isLogin && (
            <>
              <div>
                <label className="block text-[#94A3B8] font-medium mb-1">Industrial Role</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#101827] border border-white/[0.08] text-[#F1F5F9] focus:outline-none focus:border-[#10B981]"
                >
                  <option value="Chief Sustainability Officer">Chief Sustainability Officer</option>
                  <option value="Plant Operations Manager">Plant Operations Manager</option>
                  <option value="Supply Chain Analyst">Supply Chain Analyst</option>
                  <option value="Environmental Health & Safety (EHS)">Environmental Health & Safety (EHS)</option>
                  <option value="Academic Evaluator / Researcher">Academic Evaluator / Researcher</option>
                </select>
              </div>

              <div>
                <label className="block text-[#94A3B8] font-medium mb-1">Company / Facility Entity</label>
                <div className="relative">
                  <Building className="w-4 h-4 text-[#64748B] absolute left-3 top-2.5" />
                  <input
                    type="text"
                    required
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="e.g., Tata Steel / Bharat Auto Works"
                    className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#101827] border border-white/[0.08] text-[#F1F5F9] placeholder-[#64748B] focus:outline-none focus:border-[#10B981]"
                  />
                </div>
              </div>
            </>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-lg bg-[#10B981] hover:bg-[#059669] text-[#080D18] font-bold text-xs uppercase tracking-wider shadow-lg shadow-[#10B981]/25 transition-all disabled:opacity-50 mt-3"
          >
            {loading ? 'Authenticating...' : isLogin ? 'Sign In to Ecosystem' : 'Complete Registration'}
          </button>
        </form>
      </div>
    </div>
  );
}