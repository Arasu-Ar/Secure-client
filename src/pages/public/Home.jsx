import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { useSettings } from '../../context/SettingsContext';
import SectionTitle from '../../components/ui/SectionTitle';
import Button from '../../components/ui/Button';
import Card, { CardBody } from '../../components/ui/Card';
import StarRating from '../../components/ui/StarRating';
import Input from '../../components/ui/Input';
import toast from 'react-hot-toast';
import {
  HiOutlineShieldCheck,
  HiOutlineVideoCamera,
  HiOutlineLockClosed,
  HiOutlineFingerPrint,
  HiOutlineKey,
  HiOutlineWifi,
  HiOutlineLightningBolt,
  HiArrowRight,
  HiOutlineCheckCircle,
  HiOutlinePhone,
  HiOutlineMail,
  HiOutlineClipboardList,
  HiOutlinePhotograph,
} from 'react-icons/hi';

const iconMap = {
  camera: HiOutlineVideoCamera,
  lock: HiOutlineLockClosed,
  fingerprint: HiOutlineFingerPrint,
  shield: HiOutlineKey,
  wifi: HiOutlineWifi,
  alert: HiOutlineLightningBolt,
};

const stats = [
  { value: '500+', label: 'Projects Completed' },
  { value: '10+', label: 'Years Experience' },
  { value: '1000+', label: 'Happy Clients' },
  { value: '24/7', label: 'Support Available' },
];

export default function Home() {
  const [services, setServices] = useState([]);
  const [products, setProducts] = useState([]);
  const [works, setWorks] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);
  const [contactForm, setContactForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const { settings } = useSettings();

  useEffect(() => {
    Promise.allSettled([
      api.get('/services?featured=true'),
      api.get('/products?featured=true'),
      api.get('/recent-works?featured=true'),
      api.get('/feedbacks'),
    ]).then(([s, p, w, f]) => {
      if (s.status === 'fulfilled') setServices(s.value.data);
      if (p.status === 'fulfilled') setProducts(p.value.data.slice(0, 4));
      if (w.status === 'fulfilled') setWorks(w.value.data.slice(0, 3));
      if (f.status === 'fulfilled') setFeedbacks(f.value.data.slice(0, 4));
    });
  }, []);

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.phone || !contactForm.message) {
      toast.error('Please fill in required fields');
      return;
    }
    setSubmitting(true);
    try {
      await api.post('/appointments', {
        ...contactForm,
        service: 'General Inquiry',
        date: new Date(),
        email: contactForm.email || 'not-provided@email.com',
      });
      toast.success('Message sent successfully!');
      setContactForm({ name: '', email: '', phone: '', message: '' });
    } catch {
      toast.error('Failed to send message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-enter">
      {/* ===== Hero Section ===== */}
      <section className="relative min-h-[90vh] flex items-center gradient-dark overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-72 h-72 bg-secondary rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-accent rounded-full blur-3xl" />
        </div>
        <div className="container-custom relative z-10 py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-sm text-gray-300 mb-6">
              <HiOutlineShieldCheck className="w-4 h-4 text-accent" />
              Trusted Security Solutions Provider
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Securing Your World with
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary-light to-accent"> Smart Technology</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl leading-relaxed">
              From CCTV surveillance to biometric access control, we deliver comprehensive security solutions that protect what matters most to you.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/services">
                <Button size="lg" variant="primary">
                  Our Services <HiArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link to="/appointment">
                <Button size="lg" variant="outline-white">
                  Book Free Consultation
                </Button>
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-white/5 backdrop-blur-sm rounded-xl p-5 text-center border border-white/10">
                <div className="text-2xl md:text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== About Preview ===== */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionTitle
                subtitle="About Us"
                title="Your Trusted Security Partner"
                description=""
                center={false}
              />
              <p className="text-gray-600 mb-4 leading-relaxed">
                {settings.aboutText || 'With over 10 years of experience in the security industry, we have been at the forefront of providing innovative security solutions to residential and commercial clients across India.'}
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                We specialize in CCTV surveillance, smart door locks, biometric attendance systems, access control, networking infrastructure, and comprehensive security installations.
              </p>
              <div className="grid grid-cols-2 gap-3 mb-6">
                {['Professional Installation', 'Expert Technicians', 'After-Sales Support', '24/7 Monitoring'].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm text-gray-700">
                    <HiOutlineCheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
              <Link to="/about">
                <Button variant="secondary">
                  Learn More About Us <HiArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
                {settings.aboutUsImage ? (
                  <img src={settings.aboutUsImage} alt="About Us" className="w-full h-full object-cover" />
                ) : (
                  <div className="text-center p-8">
                    <HiOutlineShieldCheck className="w-24 h-24 mx-auto text-secondary/40 mb-4" />
                    <p className="text-gray-500 text-lg font-medium">Protecting What Matters</p>
                    <p className="text-gray-400 text-sm">Since 2014</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Services Section ===== */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <SectionTitle
            subtitle="Our Services"
            title="Comprehensive Security Solutions"
            description="We offer a full range of security services tailored to meet your specific requirements."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => {
              const Icon = iconMap[service.icon] || HiOutlineShieldCheck;
              return (
                <Link key={service._id} to={`/services/${service.slug}`} className="group">
                  <Card hover className="h-full">
                    <CardBody className="p-6">
                      <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-secondary group-hover:text-white transition-base">
                        <Icon className="w-6 h-6 text-secondary group-hover:text-white transition-base" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{service.name}</h3>
                      <p className="text-sm text-gray-500 leading-relaxed">{service.shortDescription}</p>
                      <span className="inline-flex items-center gap-1 text-sm text-secondary font-medium mt-4 group-hover:gap-2 transition-all">
                        Learn More <HiArrowRight className="w-4 h-4" />
                      </span>
                    </CardBody>
                  </Card>
                </Link>
              );
            })}
          </div>
          <div className="text-center mt-8">
            <Link to="/services">
              <Button variant="outline">View All Services</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== Featured Products ===== */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <SectionTitle
            subtitle="Our Products"
            title="Featured Security Products"
            description="Explore our range of high-quality security products from leading brands."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <Link key={product._id} to={`/products/${product.slug}`} className="group">
                <Card hover className="h-full">
                  <div className="aspect-square bg-gray-100 flex items-center justify-center p-6 overflow-hidden">
                    {product.images?.[0] ? (
                      <img src={product.images[0]} alt={product.name} loading="lazy" className="w-full h-full object-contain" />
                    ) : (
                      <HiOutlineVideoCamera className="w-16 h-16 text-gray-300" />
                    )}
                  </div>
                  <CardBody>
                    <span className="text-xs font-medium text-secondary bg-secondary/10 px-2 py-1 rounded">
                      {product.category}
                    </span>
                    <h3 className="text-sm font-semibold text-gray-900 mt-2 mb-1 line-clamp-2">{product.name}</h3>
                    <p className="text-xs text-gray-500 line-clamp-2">{product.shortDescription}</p>
                  </CardBody>
                </Card>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/products">
              <Button variant="outline">View All Products</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== Recent Works Preview ===== */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <SectionTitle
            subtitle="Our Portfolio"
            title="Recent Projects"
            description="See our latest installations and security solutions in action."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {works.map((work) => (
              <Link key={work._id} to={`/recent-works/${work.slug}`} className="group">
                <Card hover className="h-full">
                  <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center overflow-hidden">
                    {work.images?.[0] ? (
                      <img src={work.images[0]} alt={work.title} loading="lazy" className="w-full h-full object-cover" />
                    ) : (
                      <HiOutlinePhotograph className="w-12 h-12 text-gray-400" />
                    )}
                  </div>
                  <CardBody>
                    <h3 className="font-semibold text-gray-900 mb-1">{work.title}</h3>
                    <p className="text-sm text-gray-500 line-clamp-2 mb-2">{work.description}</p>
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      <span>{work.location}</span>
                      {work.completionDate && (
                        <>
                          <span>•</span>
                          <span>{new Date(work.completionDate).toLocaleDateString()}</span>
                        </>
                      )}
                    </div>
                  </CardBody>
                </Card>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/recent-works">
              <Button variant="outline">View All Projects</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== Testimonials ===== */}
      {feedbacks.length > 0 && (
        <section className="section-padding gradient-dark">
          <div className="container-custom">
            <SectionTitle
              subtitle="Testimonials"
              title="What Our Clients Say"
              description="Read reviews from our satisfied customers."
              light
            />
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {feedbacks.map((fb) => (
                <div key={fb._id} className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                  <StarRating rating={fb.rating} readonly size="sm" />
                  <p className="text-gray-300 text-sm mt-3 mb-4 leading-relaxed line-clamp-4">"{fb.message}"</p>
                  <div className="text-white font-medium text-sm">{fb.name}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ===== Quick Contact Form ===== */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <SectionTitle
                subtitle="Get in Touch"
                title="Request a Free Consultation"
                description="Tell us about your security needs and our team will get back to you within 24 hours."
                center={false}
              />
              <div className="space-y-4 mt-6">
                {[
                  { icon: HiOutlinePhone, label: 'Call Us', value: settings.phone || '+91 98765 43210' },
                  { icon: HiOutlineMail, label: 'Email Us', value: settings.email || 'info@securetechsolutions.com' },
                  { icon: HiOutlineClipboardList, label: 'Working Hours', value: 'Mon - Sat: 9:00 AM - 7:00 PM' },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-center gap-4">
                    <div className="w-11 h-11 bg-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <div className="text-xs text-gray-400">{label}</div>
                      <div className="text-sm font-medium text-gray-800">{value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <form onSubmit={handleContactSubmit} className="bg-gray-50 rounded-2xl p-6 md:p-8">
                <div className="grid sm:grid-cols-2 gap-4">
                  <Input
                    label="Name *"
                    id="contact-name"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    placeholder="Your name"
                    required
                  />
                  <Input
                    label="Phone *"
                    id="contact-phone"
                    value={contactForm.phone}
                    onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                    placeholder="Your phone number"
                    required
                  />
                </div>
                <Input
                  label="Email"
                  id="contact-email"
                  type="email"
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  placeholder="Your email (optional)"
                  className="mt-4"
                />
                <Input
                  label="Message *"
                  id="contact-message"
                  type="textarea"
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  placeholder="Tell us about your security needs..."
                  className="mt-4"
                  required
                />
                <Button type="submit" loading={submitting} className="w-full mt-5" size="lg">
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
