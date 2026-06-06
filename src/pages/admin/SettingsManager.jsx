import { useState, useEffect, useRef } from 'react';
import api from '../../services/api';
import { useSettings } from '../../context/SettingsContext';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import toast from 'react-hot-toast';
import { HiUpload, HiX, HiPhotograph, HiLockClosed, HiEye, HiEyeOff, HiPlus, HiTrash } from 'react-icons/hi';

export default function SettingsManager() {
  const { refreshSettings } = useSettings();
  const [form, setForm] = useState({
    companyName: '', phone: '', email: '', address: '', whatsapp: '',
    socialMedia: { facebook: '', instagram: '', twitter: '', youtube: '' },
    aboutText: '', mapEmbedUrl: '', logo: '', lightLogo: '',
    aboutUsImage: '', whoWeAreText: '', experts: []
  });
  const [loading, setLoading] = useState(false);

  // Logo upload
  const [logoUploading, setLogoUploading] = useState(false);
  const logoInputRef = useRef(null);

  const [lightLogoUploading, setLightLogoUploading] = useState(false);
  const lightLogoInputRef = useRef(null);

  const [aboutImageUploading, setAboutImageUploading] = useState(false);
  const aboutImageInputRef = useRef(null);

  // Password change
  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [pwLoading, setPwLoading] = useState(false);
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);

  useEffect(() => {
    api.get('/settings').then(r => {
      const s = r.data;
      setForm({
        companyName: s.companyName || '', phone: s.phone || '', email: s.email || '', address: s.address || '', whatsapp: s.whatsapp || '',
        socialMedia: s.socialMedia || { facebook: '', instagram: '', twitter: '', youtube: '' },
        aboutText: s.aboutText || '', mapEmbedUrl: s.mapEmbedUrl || '', logo: s.logo || '', lightLogo: s.lightLogo || '',
        aboutUsImage: s.aboutUsImage || '', whoWeAreText: s.whoWeAreText || '', experts: s.experts || []
      });
    }).catch(() => {});
  }, []);

  // Handle logo upload
  const handleLogoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      toast.error('Logo must be less than 5MB');
      return;
    }

    setLogoUploading(true);
    try {
      const formData = new FormData();
      formData.append('image', file);
      formData.append('folder', 'securetech/logo');
      const { data } = await api.post('/upload/single', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      const newLogoUrl = data.url;
      setForm(prev => ({ ...prev, logo: newLogoUrl }));
      
      // Auto-save settings when logo is uploaded
      await api.put('/settings', { ...form, logo: newLogoUrl });
      refreshSettings();

      toast.success('Logo uploaded and saved!');
    } catch {
      toast.error('Failed to upload logo');
    } finally {
      setLogoUploading(false);
      if (logoInputRef.current) logoInputRef.current.value = '';
    }
  };

  const removeLogo = async () => {
    setForm(prev => ({ ...prev, logo: '' }));
    try {
      await api.put('/settings', { ...form, logo: '' });
      refreshSettings();
      toast.success('Logo removed!');
    } catch {
      toast.error('Failed to remove logo');
    }
  };

  const handleLightLogoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { toast.error('Logo must be less than 5MB'); return; }

    setLightLogoUploading(true);
    try {
      const formData = new FormData();
      formData.append('image', file);
      formData.append('folder', 'securetech/logo');
      const { data } = await api.post('/upload/single', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      const newLogoUrl = data.url;
      setForm(prev => ({ ...prev, lightLogo: newLogoUrl }));
      await api.put('/settings', { ...form, lightLogo: newLogoUrl });
      refreshSettings();
      toast.success('Light Logo uploaded and saved!');
    } catch {
      toast.error('Failed to upload light logo');
    } finally {
      setLightLogoUploading(false);
      if (lightLogoInputRef.current) lightLogoInputRef.current.value = '';
    }
  };

  const removeLightLogo = async () => {
    setForm(prev => ({ ...prev, lightLogo: '' }));
    try {
      await api.put('/settings', { ...form, lightLogo: '' });
      refreshSettings();
      toast.success('Light Logo removed!');
    } catch {
      toast.error('Failed to remove light logo');
    }
  };

  const handleAboutImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { toast.error('Image must be less than 5MB'); return; }

    setAboutImageUploading(true);
    try {
      const formData = new FormData();
      formData.append('image', file);
      formData.append('folder', 'securetech/about');
      const { data } = await api.post('/upload/single', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      const newUrl = data.url;
      setForm(prev => ({ ...prev, aboutUsImage: newUrl }));
      await api.put('/settings', { ...form, aboutUsImage: newUrl });
      refreshSettings();
      toast.success('About Image uploaded and saved!');
    } catch {
      toast.error('Failed to upload image');
    } finally {
      setAboutImageUploading(false);
      if (aboutImageInputRef.current) aboutImageInputRef.current.value = '';
    }
  };

  const removeAboutImage = async () => {
    setForm(prev => ({ ...prev, aboutUsImage: '' }));
    try {
      await api.put('/settings', { ...form, aboutUsImage: '' });
      refreshSettings();
      toast.success('About Image removed!');
    } catch {
      toast.error('Failed to remove image');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); setLoading(true);
    try {
      await api.put('/settings', form);
      toast.success('Settings updated!');
      refreshSettings();
    }
    catch { toast.error('Error updating settings'); }
    finally { setLoading(false); }
  };

  // Password change handler
  const handlePasswordChange = async (e) => {
    e.preventDefault();

    if (!pwForm.currentPassword || !pwForm.newPassword || !pwForm.confirmPassword) {
      toast.error('Please fill in all password fields');
      return;
    }
    if (pwForm.newPassword.length < 6) {
      toast.error('New password must be at least 6 characters');
      return;
    }
    if (pwForm.newPassword !== pwForm.confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }

    setPwLoading(true);
    try {
      await api.put('/auth/change-password', {
        currentPassword: pwForm.currentPassword,
        newPassword: pwForm.newPassword,
      });
      toast.success('Password changed successfully!');
      setPwForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to change password');
    } finally {
      setPwLoading(false);
    }
  };

  const set = (f) => (e) => setForm({ ...form, [f]: e.target.value });
  const setSocial = (f) => (e) => setForm({ ...form, socialMedia: { ...form.socialMedia, [f]: e.target.value } });

  const handleAddExpert = () => setForm({ ...form, experts: [...form.experts, { name: '', role: '', initial: '' }] });
  const handleUpdateExpert = (index, field, value) => {
    const updated = [...form.experts];
    updated[index][field] = value;
    if (field === 'name') {
      const names = value.split(' ').filter(n => n);
      let init = '';
      if (names.length >= 2) init = (names[0][0] + names[1][0]).toUpperCase();
      else if (names.length === 1) init = names[0].substring(0, 2).toUpperCase();
      updated[index].initial = init;
    }
    setForm({ ...form, experts: updated });
  };
  const handleRemoveExpert = (index) => {
    const updated = form.experts.filter((_, i) => i !== index);
    setForm({ ...form, experts: updated });
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Settings</h1>

      {/* Company Logos Section */}
      <div className="bg-white rounded-xl border border-gray-100 p-6 max-w-3xl mb-6">
        <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <HiPhotograph className="w-5 h-5 text-secondary" />
          Company Logos
        </h3>
        
        <div className="grid md:grid-cols-2 gap-8">
          {/* Primary Logo */}
          <div className="flex flex-col gap-4">
            <div>
              <h4 className="font-medium text-gray-900">Primary Logo</h4>
              <p className="text-xs text-gray-500 mt-1">Used on light backgrounds (e.g. while scrolling).</p>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="relative group shrink-0">
                {form.logo ? (
                  <div className="relative">
                    <img src={form.logo} alt="Primary Logo" className="w-24 h-24 object-contain border-2 border-gray-200 rounded-xl p-2 bg-gray-50" />
                    <button type="button" onClick={removeLogo} className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md hover:bg-red-600">
                      <HiX className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <div className="w-24 h-24 border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center text-gray-400 bg-gray-50">
                    <HiPhotograph className="w-6 h-6 mb-1" />
                    <span className="text-[10px]">No Logo</span>
                  </div>
                )}
              </div>
              <div>
                <input ref={logoInputRef} type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" id="logo-upload" />
                <Button type="button" variant="outline" size="sm" onClick={() => logoInputRef.current?.click()} loading={logoUploading}>
                  <HiUpload className="w-4 h-4" /> {logoUploading ? 'Uploading...' : 'Upload'}
                </Button>
              </div>
            </div>
          </div>

          {/* Light Logo */}
          <div className="flex flex-col gap-4">
            <div>
              <h4 className="font-medium text-gray-900">Light Logo</h4>
              <p className="text-xs text-gray-500 mt-1">Used on dark backgrounds (e.g. top of home page, footer).</p>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="relative group shrink-0">
                {form.lightLogo ? (
                  <div className="relative">
                    <img src={form.lightLogo} alt="Light Logo" className="w-24 h-24 object-contain border-2 border-gray-700 rounded-xl p-2 bg-gray-800" />
                    <button type="button" onClick={removeLightLogo} className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md hover:bg-red-600">
                      <HiX className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <div className="w-24 h-24 border-2 border-dashed border-gray-600 rounded-xl flex flex-col items-center justify-center text-gray-400 bg-gray-800">
                    <HiPhotograph className="w-6 h-6 mb-1" />
                    <span className="text-[10px]">No Logo</span>
                  </div>
                )}
              </div>
              <div>
                <input ref={lightLogoInputRef} type="file" accept="image/*" onChange={handleLightLogoUpload} className="hidden" />
                <Button type="button" variant="outline" size="sm" onClick={() => lightLogoInputRef.current?.click()} loading={lightLogoUploading}>
                  <HiUpload className="w-4 h-4" /> {lightLogoUploading ? 'Uploading...' : 'Upload'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Company Details Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-100 p-6 max-w-3xl mb-6">
        <h3 className="font-semibold text-gray-900 mb-4">Company Details</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <Input label="Company Name" id="set-name" value={form.companyName} onChange={set('companyName')} />
          <Input label="Phone" id="set-phone" value={form.phone} onChange={set('phone')} />
          <Input label="Email" id="set-email" value={form.email} onChange={set('email')} />
          <Input label="WhatsApp" id="set-whatsapp" value={form.whatsapp} onChange={set('whatsapp')} />
        </div>
        <Input label="Address" id="set-address" value={form.address} onChange={set('address')} className="mt-4" />
        <Input label="About Text" id="set-about" type="textarea" value={form.aboutText} onChange={set('aboutText')} className="mt-4" />
        <Input label="Map Embed URL" id="set-map" value={form.mapEmbedUrl} onChange={set('mapEmbedUrl')} className="mt-4" />

        <h3 className="font-semibold text-gray-900 mt-8 mb-4">Social Media Links</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <Input label="Facebook" id="set-fb" value={form.socialMedia.facebook} onChange={setSocial('facebook')} />
          <Input label="Instagram" id="set-ig" value={form.socialMedia.instagram} onChange={setSocial('instagram')} />
          <Input label="Twitter" id="set-tw" value={form.socialMedia.twitter} onChange={setSocial('twitter')} />
          <Input label="YouTube" id="set-yt" value={form.socialMedia.youtube} onChange={setSocial('youtube')} />
        </div>

        <Button type="submit" loading={loading} className="mt-6" size="lg">Save Settings</Button>
      </form>

      {/* About Page Content Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-100 p-6 max-w-3xl mb-6">
        <h3 className="font-semibold text-gray-900 mb-4">About Page Content</h3>
        
        <div className="mb-6">
          <h4 className="font-medium text-gray-900 mb-2">About Us Image</h4>
          <div className="flex items-start gap-4">
              <div className="relative group shrink-0">
                {form.aboutUsImage ? (
                  <div className="relative">
                    <img src={form.aboutUsImage} alt="About Us" className="w-32 h-24 object-cover border-2 border-gray-200 rounded-xl bg-gray-50" />
                    <button type="button" onClick={removeAboutImage} className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md hover:bg-red-600">
                      <HiX className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <div className="w-32 h-24 border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center text-gray-400 bg-gray-50">
                    <HiPhotograph className="w-6 h-6 mb-1" />
                    <span className="text-[10px]">No Image</span>
                  </div>
                )}
              </div>
              <div>
                <input ref={aboutImageInputRef} type="file" accept="image/*" onChange={handleAboutImageUpload} className="hidden" />
                <Button type="button" variant="outline" size="sm" onClick={() => aboutImageInputRef.current?.click()} loading={aboutImageUploading}>
                  <HiUpload className="w-4 h-4" /> {aboutImageUploading ? 'Uploading...' : 'Upload'}
                </Button>
                <p className="text-xs text-gray-500 mt-2">Used in the "Who We Are" section on the About page.</p>
              </div>
          </div>
        </div>

        <Input label="Who We Are Text" id="set-who-we-are" type="textarea" rows={6} value={form.whoWeAreText} onChange={set('whoWeAreText')} className="mb-6" />

        <div className="mb-4 flex items-center justify-between">
          <h4 className="font-medium text-gray-900">Experts Team</h4>
          <Button type="button" size="sm" variant="outline" onClick={handleAddExpert}>
            <HiPlus className="w-4 h-4" /> Add Expert
          </Button>
        </div>
        
        <div className="space-y-4 mb-6">
          {form.experts.map((expert, idx) => (
            <div key={idx} className="flex gap-4 items-start p-4 border border-gray-100 rounded-lg bg-gray-50">
              <div className="flex-1 grid sm:grid-cols-2 gap-4">
                <Input label="Name" id={`exp-name-${idx}`} value={expert.name} onChange={(e) => handleUpdateExpert(idx, 'name', e.target.value)} />
                <Input label="Role" id={`exp-role-${idx}`} value={expert.role} onChange={(e) => handleUpdateExpert(idx, 'role', e.target.value)} />
              </div>
              <button type="button" onClick={() => handleRemoveExpert(idx)} className="mt-7 text-red-500 hover:text-red-700 bg-red-50 p-2 rounded-lg">
                <HiTrash className="w-5 h-5" />
              </button>
            </div>
          ))}
          {form.experts.length === 0 && <p className="text-sm text-gray-500 text-center py-4">No experts added. Click "Add Expert" to start.</p>}
        </div>

        <Button type="submit" loading={loading} size="lg">Save About Content</Button>
      </form>

      {/* Change Password Section */}
      <form onSubmit={handlePasswordChange} className="bg-white rounded-xl border border-gray-100 p-6 max-w-3xl">
        <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <HiLockClosed className="w-5 h-5 text-secondary" />
          Change Admin Password
        </h3>
        <div className="space-y-4 max-w-md">
          <div className="relative">
            <Input
              label="Current Password"
              id="pw-current"
              type={showCurrent ? 'text' : 'password'}
              value={pwForm.currentPassword}
              onChange={e => setPwForm({ ...pwForm, currentPassword: e.target.value })}
              placeholder="Enter current password"
            />
            <button
              type="button"
              onClick={() => setShowCurrent(!showCurrent)}
              className="absolute right-3 top-[34px] text-gray-400 hover:text-gray-600"
            >
              {showCurrent ? <HiEyeOff className="w-4 h-4" /> : <HiEye className="w-4 h-4" />}
            </button>
          </div>
          <div className="relative">
            <Input
              label="New Password"
              id="pw-new"
              type={showNew ? 'text' : 'password'}
              value={pwForm.newPassword}
              onChange={e => setPwForm({ ...pwForm, newPassword: e.target.value })}
              placeholder="At least 6 characters"
            />
            <button
              type="button"
              onClick={() => setShowNew(!showNew)}
              className="absolute right-3 top-[34px] text-gray-400 hover:text-gray-600"
            >
              {showNew ? <HiEyeOff className="w-4 h-4" /> : <HiEye className="w-4 h-4" />}
            </button>
          </div>
          <Input
            label="Confirm New Password"
            id="pw-confirm"
            type="password"
            value={pwForm.confirmPassword}
            onChange={e => setPwForm({ ...pwForm, confirmPassword: e.target.value })}
            placeholder="Re-enter new password"
          />
        </div>
        <Button type="submit" loading={pwLoading} className="mt-6" size="lg" variant="danger">
          <HiLockClosed className="w-4 h-4" />
          Change Password
        </Button>
      </form>
    </div>
  );
}
