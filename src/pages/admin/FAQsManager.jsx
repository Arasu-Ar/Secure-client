import { useState, useEffect } from 'react';
import api from '../../services/api';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Modal from '../../components/ui/Modal';
import toast from 'react-hot-toast';
import { HiPlus, HiPencil, HiTrash } from 'react-icons/hi';

const empty = { question: '', answer: '', category: 'General', order: 0, active: true };

export default function FAQsManager() {
  const [items, setItems] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(empty);
  const [loading, setLoading] = useState(false);

  const fetch = () => api.get('/faqs/all').then(r => setItems(r.data)).catch(() => {});
  useEffect(() => { fetch(); }, []);

  const openAdd = () => { setEditing(null); setForm(empty); setModalOpen(true); };
  const openEdit = (f) => { setEditing(f); setForm({ question: f.question, answer: f.answer, category: f.category, order: f.order, active: f.active }); setModalOpen(true); };

  const handleSubmit = async (e) => {
    e.preventDefault(); setLoading(true);
    try {
      if (editing) { await api.put(`/faqs/${editing._id}`, form); toast.success('Updated'); }
      else { await api.post('/faqs', form); toast.success('Created'); }
      setModalOpen(false); fetch();
    } catch (err) { toast.error(err.response?.data?.message || 'Error'); }
    finally { setLoading(false); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this FAQ?')) return;
    try { await api.delete(`/faqs/${id}`); toast.success('Deleted'); fetch(); } catch { toast.error('Error'); }
  };

  const set = (f) => (e) => setForm({ ...form, [f]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">FAQs</h1>
        <Button onClick={openAdd}><HiPlus className="w-4 h-4" /> Add FAQ</Button>
      </div>
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
            <tr><th className="px-4 py-3 text-left">Question</th><th className="px-4 py-3 text-left">Category</th><th className="px-4 py-3 text-left">Active</th><th className="px-4 py-3 text-right">Actions</th></tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {items.map(f => (
              <tr key={f._id} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium text-gray-900 max-w-xs truncate">{f.question}</td>
                <td className="px-4 py-3 text-gray-600">{f.category}</td>
                <td className="px-4 py-3">{f.active ? <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Active</span> : <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">Inactive</span>}</td>
                <td className="px-4 py-3 text-right">
                  <button onClick={() => openEdit(f)} className="p-1.5 text-gray-400 hover:text-secondary"><HiPencil className="w-4 h-4" /></button>
                  <button onClick={() => handleDelete(f._id)} className="p-1.5 text-gray-400 hover:text-danger ml-1"><HiTrash className="w-4 h-4" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit FAQ' : 'Add FAQ'}>
        <form onSubmit={handleSubmit}>
          <Input label="Question *" id="faq-q" value={form.question} onChange={set('question')} required />
          <Input label="Answer *" id="faq-a" type="textarea" value={form.answer} onChange={set('answer')} className="mt-4" required />
          <div className="grid grid-cols-2 gap-4 mt-4">
            <Input label="Category" id="faq-cat" value={form.category} onChange={set('category')} />
            <Input label="Order" id="faq-order" type="number" value={form.order} onChange={set('order')} />
          </div>
          <label className="flex items-center gap-2 mt-4 text-sm"><input type="checkbox" checked={form.active} onChange={set('active')} /> Active</label>
          <div className="flex justify-end gap-3 mt-6">
            <Button variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit" loading={loading}>{editing ? 'Update' : 'Create'}</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
