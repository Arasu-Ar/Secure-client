import { useState, useEffect } from 'react';
import api from '../../services/api';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Modal from '../../components/ui/Modal';
import toast from 'react-hot-toast';
import { HiPlus, HiPencil, HiTrash } from 'react-icons/hi';

const empty = { name: '', slug: '', shortDescription: '', description: '', features: '', benefits: '', icon: '', featured: false, order: 0 };

export default function ServicesManager() {
  const [items, setItems] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(empty);
  const [loading, setLoading] = useState(false);

  const fetch = () => api.get('/services').then(r => setItems(r.data)).catch(() => {});
  useEffect(() => { fetch(); }, []);

  const openAdd = () => { setEditing(null); setForm(empty); setModalOpen(true); };
  const openEdit = (s) => {
    setEditing(s);
    setForm({ name: s.name, slug: s.slug, shortDescription: s.shortDescription, description: s.description, features: s.features?.join(', ') || '', benefits: s.benefits?.join(', ') || '', icon: s.icon || '', featured: s.featured, order: s.order || 0 });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); setLoading(true);
    const data = { ...form, slug: form.slug || form.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'), features: form.features ? form.features.split(',').map(s => s.trim()).filter(Boolean) : [], benefits: form.benefits ? form.benefits.split(',').map(s => s.trim()).filter(Boolean) : [] };
    try {
      if (editing) { await api.put(`/services/${editing._id}`, data); toast.success('Service updated'); }
      else { await api.post('/services', data); toast.success('Service created'); }
      setModalOpen(false); fetch();
    } catch (err) { toast.error(err.response?.data?.message || 'Error'); }
    finally { setLoading(false); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this service?')) return;
    try { await api.delete(`/services/${id}`); toast.success('Deleted'); fetch(); } catch { toast.error('Error'); }
  };

  const set = (f) => (e) => setForm({ ...form, [f]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Services</h1>
        <Button onClick={openAdd}><HiPlus className="w-4 h-4" /> Add Service</Button>
      </div>
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
            <tr><th className="px-4 py-3 text-left">Name</th><th className="px-4 py-3 text-left">Order</th><th className="px-4 py-3 text-left">Featured</th><th className="px-4 py-3 text-right">Actions</th></tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {items.map(s => (
              <tr key={s._id} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium text-gray-900">{s.name}</td>
                <td className="px-4 py-3 text-gray-600">{s.order}</td>
                <td className="px-4 py-3">{s.featured ? <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Yes</span> : <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">No</span>}</td>
                <td className="px-4 py-3 text-right">
                  <button onClick={() => openEdit(s)} className="p-1.5 text-gray-400 hover:text-secondary"><HiPencil className="w-4 h-4" /></button>
                  <button onClick={() => handleDelete(s._id)} className="p-1.5 text-gray-400 hover:text-danger ml-1"><HiTrash className="w-4 h-4" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Service' : 'Add Service'} size="lg">
        <form onSubmit={handleSubmit}>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Name *" id="s-name" value={form.name} onChange={set('name')} required />
            <Input label="Slug" id="s-slug" value={form.slug} onChange={set('slug')} />
            <Input label="Icon Key" id="s-icon" value={form.icon} onChange={set('icon')} placeholder="camera, lock, fingerprint..." />
            <Input label="Order" id="s-order" type="number" value={form.order} onChange={set('order')} />
          </div>
          <Input label="Short Description *" id="s-short" value={form.shortDescription} onChange={set('shortDescription')} className="mt-4" required />
          <Input label="Description *" id="s-desc" type="textarea" value={form.description} onChange={set('description')} className="mt-4" required />
          <Input label="Features (comma separated)" id="s-feat" value={form.features} onChange={set('features')} className="mt-4" />
          <Input label="Benefits (comma separated)" id="s-ben" value={form.benefits} onChange={set('benefits')} className="mt-4" />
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
