import { useState } from 'react';
import SectionTitle from '../../components/ui/SectionTitle';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import api from '../../services/api';
import { useSettings } from '../../context/SettingsContext';
import toast from 'react-hot-toast';
import { HiOutlinePhone, HiOutlineMail, HiOutlineLocationMarker, HiOutlineClock } from 'react-icons/hi';
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube, FaWhatsapp } from 'react-icons/fa';

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const { settings } = useSettings();

  const contactInfo = [
    { icon: HiOutlinePhone, label: 'Phone', value: settings.phone || '+91 98765 43210', href: `tel:${(settings.phone || '+919876543210').replace(/\s/g, '')}` },
    { icon: HiOutlineMail, label: 'Email', value: settings.email || 'info@securetechsolutions.com', href: `mailto:${settings.email || 'info@securetechsolutions.com'}` },
    { icon: HiOutlineLocationMarker, label: 'Address', value: settings.address || '123 Security Avenue, Tech Park, Mumbai, Maharashtra 400001' },
    { icon: HiOutlineClock, label: 'Working Hours', value: 'Mon - Sat: 9:00 AM - 7:00 PM' },
  ];

  const socialLinks = [
    { icon: FaFacebookF, href: settings.socialMedia?.facebook },
    { icon: FaInstagram, href: settings.socialMedia?.instagram },
    { icon: FaTwitter, href: settings.socialMedia?.twitter },
    { icon: FaYoutube, href: settings.socialMedia?.youtube },
    { icon: FaWhatsapp, href: `https://wa.me/${settings.whatsapp || '919876543210'}` },
  ].filter(s => s.href);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.message) { toast.error('Please fill in required fields'); return; }
    setSubmitting(true);
    try {
      await api.post('/appointments', { ...form, service: 'Contact Inquiry', date: new Date(), email: form.email || 'na@email.com' });
      toast.success('Message sent successfully!');
      setForm({ name: '', phone: '', email: '', message: '' });
    } catch { toast.error('Failed to send message'); }
    finally { setSubmitting(false); }
  };

  return (
    <div className="page-enter">
      <section className="gradient-dark py-24 md:py-32">
        <div className="container-custom text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">Contact Us</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">Get in touch with us for any queries or security consultations.</p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <SectionTitle subtitle="Reach Out" title="Get In Touch" center={false} />
              <div className="space-y-5 mb-8">
                {contactInfo.map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="w-11 h-11 bg-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <div className="text-xs text-gray-400 mb-0.5">{label}</div>
                      {href ? <a href={href} className="text-sm font-medium text-gray-800 hover:text-secondary transition-base">{value}</a> : <div className="text-sm font-medium text-gray-800">{value}</div>}
                    </div>
                  </div>
                ))}
              </div>

              {socialLinks.length > 0 && (
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Follow Us</h4>
                  <div className="flex gap-3">
                    {socialLinks.map(({ icon: Icon, href }, i) => (
                      <a key={i} href={href} target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center bg-gray-100 hover:bg-secondary hover:text-white rounded-lg transition-base text-gray-500">
                        <Icon className="w-4 h-4" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div>
              <form onSubmit={handleSubmit} className="bg-gray-50 rounded-2xl p-6 md:p-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-5">Send us a Message</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Input label="Name *" id="ct-name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
                  <Input label="Phone *" id="ct-phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} required />
                </div>
                <Input label="Email" id="ct-email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="mt-4" />
                <Input label="Message *" id="ct-message" type="textarea" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className="mt-4" required />
                <Button type="submit" loading={submitting} className="w-full mt-5" size="lg">Send Message</Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      {settings.mapEmbedUrl ? (
        <section className="h-80 md:h-96">
          <iframe
            src={settings.mapEmbedUrl}
            width="100%" height="100%" style={{ border: 0 }} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Location Map"
          />
        </section>
      ) : (
        <section className="h-80 md:h-96">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.11609823277!2d72.74109995709657!3d19.08219783958221!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin"
            width="100%" height="100%" style={{ border: 0 }} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Location Map"
          />
        </section>
      )}
    </div>
  );
}
