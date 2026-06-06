import { useState, useEffect } from 'react';
import api from '../../services/api';
import Button from '../../components/ui/Button';
import StarRating from '../../components/ui/StarRating';
import toast from 'react-hot-toast';
import { HiCheck, HiTrash } from 'react-icons/hi';

export default function FeedbacksManager() {
  const [items, setItems] = useState([]);
  const fetch = () => api.get('/feedbacks/all').then(r => setItems(r.data)).catch(() => {});
  useEffect(() => { fetch(); }, []);

  const toggleApprove = async (fb) => {
    try { await api.put(`/feedbacks/${fb._id}`, { approved: !fb.approved }); toast.success(fb.approved ? 'Unapproved' : 'Approved'); fetch(); }
    catch { toast.error('Error'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this feedback?')) return;
    try { await api.delete(`/feedbacks/${id}`); toast.success('Deleted'); fetch(); } catch { toast.error('Error'); }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Feedbacks</h1>
      <div className="space-y-4">
        {items.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-100 p-8 text-center text-gray-400">No feedbacks yet</div>
        ) : items.map(fb => (
          <div key={fb._id} className={`bg-white rounded-xl border p-5 ${fb.approved ? 'border-green-200' : 'border-gray-100'}`}>
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-semibold text-gray-900">{fb.name}</span>
                  <StarRating rating={fb.rating} readonly size="sm" />
                  {fb.approved && <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Approved</span>}
                </div>
                <p className="text-sm text-gray-600">"{fb.message}"</p>
                <p className="text-xs text-gray-400 mt-2">{fb.email} • {new Date(fb.createdAt).toLocaleDateString()}</p>
              </div>
              <div className="flex gap-1">
                <button onClick={() => toggleApprove(fb)} className={`p-2 rounded-lg transition-base ${fb.approved ? 'text-green-600 bg-green-50' : 'text-gray-400 hover:text-green-600 hover:bg-green-50'}`} title={fb.approved ? 'Unapprove' : 'Approve'}>
                  <HiCheck className="w-4 h-4" />
                </button>
                <button onClick={() => handleDelete(fb._id)} className="p-2 text-gray-400 hover:text-danger hover:bg-red-50 rounded-lg transition-base">
                  <HiTrash className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
