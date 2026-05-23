import React, { useState } from 'react';
import axios from 'axios';

export default function Auth({ onLoginSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    password: '',
    phone: '',
    dl_number: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        // Login Request
        const res = await axios.post('http://localhost:5000/api/auth/login', {
          email: formData.email,
          password: formData.password
        });
        onLoginSuccess(res.data.user);
      } else {
        // Register Request
        await axios.post('http://localhost:5000/api/auth/register', formData);
        // On success, flip to login mode to log in
        setIsLogin(true);
        setError('Registration successful! Please log in.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Authentication failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="fixed inset-0 bg-[#0a0c10] flex items-center justify-center z-50">
      <div className="bg-[#0e131f] border border-slate-800 p-10 rounded-2xl w-full max-w-lg shadow-[0_0_40px_rgba(0,0,0,0.8)] relative overflow-hidden">
        
        {/* Glow Accent */}
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-cyan-600 via-[#00E5FF] to-blue-600 shadow-[0_0_20px_rgba(0,229,255,0.8)]"></div>

        <div className="text-center mb-8">
          <h1 className="text-3xl font-black tracking-wider text-[#00E5FF] mb-2 drop-shadow-md">NEON <span className="text-white">FLEET</span></h1>
          <p className="text-gray-400 text-sm font-medium tracking-widest uppercase">
            {isLogin ? 'Secure Portal Access' : 'Register Commander Profile'}
          </p>
        </div>

        {error && (
          <div className={`p-3 rounded-lg text-sm mb-6 text-center font-bold ${error.includes('successful') ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {!isLogin && (
            <div>
              <label className="text-xs text-gray-400 font-bold tracking-wider uppercase block mb-1.5 focus-within:text-[#00E5FF]">Full Name</label>
              <input type="text" name="full_name" value={formData.full_name} onChange={handleChange} required className="w-full bg-[#151a25] text-white border border-slate-800 rounded-lg p-3 text-sm focus:outline-none focus:border-[#00E5FF] transition-colors" placeholder="e.g. Alex Mercer" />
            </div>
          )}

          <div>
            <label className="text-xs text-gray-400 font-bold tracking-wider uppercase block mb-1.5">Email Address</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} required className="w-full bg-[#151a25] text-white border border-slate-800 rounded-lg p-3 text-sm focus:outline-none focus:border-[#00E5FF] transition-colors" placeholder="admin@neonfleet.com" />
          </div>

          <div>
            <label className="text-xs text-gray-400 font-bold tracking-wider uppercase block mb-1.5">Password</label>
            <input type="password" name="password" value={formData.password} onChange={handleChange} required className="w-full bg-[#151a25] text-white border border-slate-800 rounded-lg p-3 text-sm focus:outline-none focus:border-[#00E5FF] transition-colors" placeholder="••••••••" />
          </div>

          {!isLogin && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-gray-400 font-bold tracking-wider uppercase block mb-1.5">Phone (Opt)</label>
                <input type="text" name="phone" value={formData.phone} onChange={handleChange} className="w-full bg-[#151a25] text-white border border-slate-800 rounded-lg p-3 text-sm focus:outline-none focus:border-[#00E5FF] transition-colors" placeholder="+1 555 0199" />
              </div>
              <div>
                <label className="text-xs text-gray-400 font-bold tracking-wider uppercase block mb-1.5">DL Number (Opt)</label>
                <input type="text" name="dl_number" value={formData.dl_number} onChange={handleChange} className="w-full bg-[#151a25] text-white border border-slate-800 rounded-lg p-3 text-sm focus:outline-none focus:border-[#00E5FF] transition-colors" placeholder="DL-1234567" />
              </div>
            </div>
          )}

          <button type="submit" disabled={loading} className="w-full bg-[#00E5FF] hover:bg-cyan-300 text-black font-black tracking-widest uppercase text-sm py-4 rounded-lg shadow-[0_0_20px_rgba(0,229,255,0.3)] hover:shadow-[0_0_30px_rgba(0,229,255,0.5)] mt-6 transition-all">
            {loading ? 'Processing...' : (isLogin ? 'Initialize Uplink' : 'Create Profile')}
          </button>
        </form>

        <div className="mt-8 text-center border-t border-slate-800 pt-6">
          <p className="text-sm text-gray-400">
            {isLogin ? "Don't have clearance yet?" : "Already have a Commander Profile?"}
            <button 
              onClick={() => { setIsLogin(!isLogin); setError(''); }}
              className="ml-2 text-[#00E5FF] hover:text-white font-bold transition-colors"
            >
              {isLogin ? 'Register Now' : 'Initialize Login'}
            </button>
          </p>
        </div>

      </div>
    </div>
  );
}