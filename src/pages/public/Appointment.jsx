import { useState, useEffect } from 'react';
import api from '../../services/api';
import SectionTitle from '../../components/ui/SectionTitle';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import toast from 'react-hot-toast';

export default function Appointment() {
  const [services, setServices] = useState([]);
  const [form, setForm] = useState({ name: '', phone: '', email: '', service: '', date: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    api.get('/services').then(r => setServices(r.data)).catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.email || !form.service || !form.date) {
      toast.error('Please fill in all required fields'); return;
    }
    setSubmitting(true);
    try {
      await api.post('/appointments', form);
      toast.success('Appointment booked successfully! We will contact you soon.');
      setForm({ name: '', phone: '', email: '', service: '', date: '', message: '' });
    } catch { toast.error('Failed to book appointment. Please try again.'); }
    finally { setSubmitting(false); }
  };

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  return (
    <div className="page-enter">
      <section className="gradient-dark py-24 md:py-32">
        <div className="container-custom text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">Book an Appointment</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">Schedule a free consultation with our security experts.</p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom max-w-2xl">
          <form onSubmit={handleSubmit} className="bg-gray-50 rounded-2xl p-6 md:p-10">
            <SectionTitle title="Fill in Your Details" description="We'll get back to you within 24 hours." />
            <div className="grid sm:grid-cols-2 gap-4">
              <Input label="Full Name *" id="apt-name" value={form.name} onChange={set('name')} placeholder="Your full name" required />
              <Input label="Phone Number *" id="apt-phone" value={form.phone} onChange={set('phone')} placeholder="Your phone number" required />
            </div>
            <Input label="Email Address *" id="apt-email" type="email" value={form.email} onChange={set('email')} placeholder="Your email" className="mt-4" required />
            <Input label="Service Required *" id="apt-service" type="select" value={form.service} onChange={set('service')} className="mt-4" required>
              <option value="">Select a service</option>
              {services.map(s => <option key={s._id} value={s.name}>{s.name}</option>)}
              <option value="Other">Other</option>
            </Input>
            <Input label="Preferred Date *" id="apt-date" type="date" value={form.date} onChange={set('date')} className="mt-4" required />
            <Input label="Additional Message" id="apt-message" type="textarea" value={form.message} onChange={set('message')} placeholder="Any specific requirements..." className="mt-4" />
            <Button type="submit" loading={submitting} className="w-full mt-6" size="lg">Book Appointment</Button>
          </form>
        </div>
      </section>
    </div>
  );
}
