import { useState, useEffect, useRef } from 'react';
import api from '../../services/api';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Modal from '../../components/ui/Modal';
import toast from 'react-hot-toast';
import { HiPlus, HiPencil, HiTrash, HiUpload, HiX, HiPhotograph } from 'react-icons/hi';

const empty = { title: '', slug: '', description: '', client: '', location: '', servicesUsed: '', completionDate: '', featured: false, images: [] };

export default function WorksManager() {
  const [items, setItems] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(empty);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  const fetchWorks = () => api.get('/recent-works').then(r => setItems(r.data)).catch(() => {});
  useEffect(() => { fetchWorks(); }, []);

  const openAdd = () => { setEditing(null); setForm(empty); setModalOpen(true); };
  const openEdit = (w) => {
    setEditing(w);
    setForm({
      title: w.title, slug: w.slug, description: w.description,
      client: w.client || '', location: w.location || '',
      servicesUsed: w.servicesUsed?.join(', ') || '',
      completionDate: w.completionDate ? w.completionDate.split('T')[0] : '',
      featured: w.featured,
      images: w.images || [],
    });
    setModalOpen(true);
  };

  // Handle image upload
  const handleImageUpload = async (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    try {
      const formData = new FormData();
      for (let i = 0; i < files.length; i++) {
        formData.append('images', files[i]);
      }
      formData.append('folder', 'securetech/works');

      const { data } = await api.post('/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setForm(prev => ({
        ...prev,
        images: [...prev.images, ...data.urls],
      }));
      toast.success(`${data.urls.length} image(s) uploaded`);
    } catch {
      toast.error('Failed to upload images');
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const removeImage = (index) => {
    setForm(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); setLoading(true);
    const data = {
      ...form,
      slug: form.slug || form.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      servicesUsed: form.servicesUsed ? form.servicesUsed.split(',').map(s => s.trim()).filter(Boolean) : [],
      images: form.images,
    };
    try {
      if (editing) { await api.put(`/recent-works/${editing._id}`, data); toast.success('Updated'); }
      else { await api.post('/recent-works', data); toast.success('Created'); }
      setModalOpen(false); fetchWorks();
    } catch (err) { toast.error(err.response?.data?.message || 'Error'); }
    finally { setLoading(false); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this project?')) return;
    try { await api.delete(`/recent-works/${id}`); toast.success('Deleted'); fetchWorks(); } catch { toast.error('Error'); }
  };

  const set = (f) => (e) => setForm({ ...form, [f]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Recent Works</h1>
        <Button onClick={openAdd}><HiPlus className="w-4 h-4" /> Add Project</Button>
      </div>
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
            <tr>
              <th className="px-4 py-3 text-left">Image</th>
              <th className="px-4 py-3 text-left">Title</th>
              <th className="px-4 py-3 text-left">Client</th>
              <th className="px-4 py-3 text-left">Location</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {items.map(w => (
              <tr key={w._id} className="hover:bg-gray-50">
                <td className="px-4 py-3">
                  {w.images && w.images.length > 0 ? (
                    <img src={w.images[0]} alt={w.title} className="w-10 h-10 object-cover rounded-lg" />
                  ) : (
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                      <HiPhotograph className="w-5 h-5 text-gray-400" />
                    </div>
                  )}
                </td>
                <td className="px-4 py-3 font-medium text-gray-900">{w.title}</td>
                <td className="px-4 py-3 text-gray-600">{w.client || '-'}</td>
                <td className="px-4 py-3 text-gray-600">{w.location || '-'}</td>
                <td className="px-4 py-3 text-right">
                  <button onClick={() => openEdit(w)} className="p-1.5 text-gray-400 hover:text-secondary"><HiPencil className="w-4 h-4" /></button>
                  <button onClick={() => handleDelete(w._id)} className="p-1.5 text-gray-400 hover:text-danger ml-1"><HiTrash className="w-4 h-4" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Project' : 'Add Project'} size="lg">
        <form onSubmit={handleSubmit}>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Title *" id="w-title" value={form.title} onChange={set('title')} required />
            <Input label="Slug" id="w-slug" value={form.slug} onChange={set('slug')} />
            <Input label="Client" id="w-client" value={form.client} onChange={set('client')} />
            <Input label="Location" id="w-location" value={form.location} onChange={set('location')} />
          </div>
          <Input label="Description *" id="w-desc" type="textarea" value={form.description} onChange={set('description')} className="mt-4" required />
          <Input label="Services Used (comma separated)" id="w-services" value={form.servicesUsed} onChange={set('servicesUsed')} className="mt-4" />
          <Input label="Completion Date" id="w-date" type="date" value={form.completionDate} onChange={set('completionDate')} className="mt-4" />

          {/* Image Upload Section */}
          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Project Images</label>

            {/* Image Previews */}
            {form.images.length > 0 && (
              <div className="flex flex-wrap gap-3 mb-3">
                {form.images.map((img, idx) => (
                  <div key={idx} className="relative group">
                    <img src={img} alt={`Project ${idx + 1}`} className="w-20 h-20 object-cover rounded-lg border border-gray-200" />
                    <button
                      type="button"
                      onClick={() => removeImage(idx)}
                      className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md text-xs hover:bg-red-600"
                    >
                      <HiX className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Upload Button */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleImageUpload}
              className="hidden"
              id="work-images"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              className="flex items-center gap-2 px-4 py-2.5 border-2 border-dashed border-gray-300 rounded-lg text-sm text-gray-500 hover:border-secondary hover:text-secondary transition-base w-full justify-center"
            >
              {uploading ? (
                <>
                  <div className="w-4 h-4 border-2 border-secondary border-t-transparent rounded-full animate-spin" />
                  Uploading...
                </>
              ) : (
                <>
                  <HiUpload className="w-4 h-4" />
                  Click to upload images (max 5MB each)
                </>
              )}
            </button>
          </div>

          <label className="flex items-center gap-2 mt-4 text-sm"><input type="checkbox" checked={form.featured} onChange={set('featured')} /> Featured</label>
          <div className="flex justify-end gap-3 mt-6">
            <Button variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit" loading={loading}>{editing ? 'Update' : 'Create'}</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
