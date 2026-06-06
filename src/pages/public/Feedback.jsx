import { useState, useEffect } from 'react';
import api from '../../services/api';
import SectionTitle from '../../components/ui/SectionTitle';
import StarRating from '../../components/ui/StarRating';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { PageLoader } from '../../components/ui/LoadingSpinner';
import toast from 'react-hot-toast';

export default function Feedback() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: '', email: '', rating: 5, message: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    api.get('/feedbacks').then(r => setFeedbacks(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.message) { toast.error('Please fill in required fields'); return; }
    setSubmitting(true);
    try {
      await api.post('/feedbacks', form);
      toast.success('Thank you for your feedback! It will appear after approval.');
      setForm({ name: '', email: '', rating: 5, message: '' });
    } catch { toast.error('Failed to submit feedback'); }
    finally { setSubmitting(false); }
  };

  if (loading) return <PageLoader />;

  return (
    <div className="page-enter">
      <section className="gradient-dark py-24 md:py-32">
        <div className="container-custom text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">Customer Feedback</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">See what our clients say and share your experience.</p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <SectionTitle subtitle="Reviews" title="Client Testimonials" center={false} />
              {feedbacks.length === 0 ? (
                <p className="text-gray-500">No reviews yet. Be the first to share your experience!</p>
              ) : (
                <div className="space-y-4">
                  {feedbacks.map(fb => (
                    <div key={fb._id} className="bg-gray-50 rounded-xl p-5 border border-gray-100">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold text-gray-900">{fb.name}</span>
                        <StarRating rating={fb.rating} readonly size="sm" />
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed">"{fb.message}"</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div>
              <div className="bg-gray-50 rounded-2xl p-6 sticky top-24">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Share Your Feedback</h3>
                <form onSubmit={handleSubmit}>
                  <Input label="Name *" id="fb-name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
                  <Input label="Email" id="fb-email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="mt-3" />
                  <div className="mt-3">
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Rating *</label>
                    <StarRating rating={form.rating} onChange={r => setForm({ ...form, rating: r })} size="lg" />
                  </div>
                  <Input label="Your Review *" id="fb-message" type="textarea" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className="mt-3" required />
                  <Button type="submit" loading={submitting} className="w-full mt-4">Submit Feedback</Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
