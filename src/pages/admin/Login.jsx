import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import toast from 'react-hot-toast';
import { HiShieldCheck } from 'react-icons/hi2';
import { useSettings } from '../../context/SettingsContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const { settings } = useSettings();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) { toast.error('Please enter email and password'); return; }
    setLoading(true);
    try {
      await login(email, password);
      toast.success('Login successful!');
      navigate('/admin');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mx-auto mb-4 min-h-[56px]">
            {settings.logo ? (
              <img src={settings.logo} alt={settings.companyName || 'Admin Login'} className="h-16 w-auto object-contain rounded" />
            ) : (
              <div className="w-14 h-14 bg-secondary/10 rounded-2xl flex items-center justify-center mx-auto">
                <HiShieldCheck className="w-8 h-8 text-secondary" />
              </div>
            )}
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Admin Login</h1>
          <p className="text-sm text-gray-500 mt-1">{settings.companyName || 'SecureTech Solutions'} Dashboard</p>
        </div>
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
          <Input label="Email Address" id="login-email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="admin@securetech.com" required />
          <Input label="Password" id="login-password" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" className="mt-4" required />
          <Button type="submit" loading={loading} className="w-full mt-6" size="lg">Sign In</Button>
        </form>
      </div>
    </div>
  );
}
