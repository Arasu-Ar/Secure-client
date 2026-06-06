import { HiOutlineCheckCircle, HiOutlineEye, HiOutlineHeart, HiOutlineStar } from 'react-icons/hi';
import SectionTitle from '../../components/ui/SectionTitle';
import { HiOutlineShieldCheck } from 'react-icons/hi2';
import { useSettings } from '../../context/SettingsContext';

const values = [
  { icon: HiOutlineShieldCheck, title: 'Quality Assurance', desc: 'We use only premium quality products from globally recognized brands.' },
  { icon: HiOutlineStar, title: 'Expert Team', desc: 'Our certified technicians bring years of hands-on experience.' },
  { icon: HiOutlineHeart, title: 'Customer First', desc: 'We prioritize customer satisfaction with dedicated after-sales support.' },
  { icon: HiOutlineCheckCircle, title: 'Timely Delivery', desc: 'Projects completed on time with minimal disruption to your routine.' },
];

const stats = [
  { value: '500+', label: 'Projects Delivered' },
  { value: '10+', label: 'Years of Experience' },
  { value: '50+', label: 'Expert Technicians' },
  { value: '1000+', label: 'Happy Clients' },
];

export default function About() {
  const { settings } = useSettings();
  const companyName = settings.companyName || 'SecureTech Solutions';
  const defaultWhoWeAre = `Founded in 2014, ${companyName} has grown from a small security installation firm to one of the most trusted names in the security industry. We specialize in designing and implementing cutting-edge security systems for residential, commercial, and industrial clients.\n\nOur team of certified professionals works with leading global brands like Hikvision, Dahua, CP Plus, and Samsung to deliver solutions that combine reliability, innovation, and value.\n\nFrom a single CCTV camera installation to a complete enterprise-grade security infrastructure, we handle projects of every scale with the same commitment to excellence.`;
  const whoWeAreText = settings.whoWeAreText || defaultWhoWeAre;
  
  const team = settings.experts?.length > 0 ? settings.experts : [
    { name: 'Rajesh Mehta', role: 'Founder & CEO', initial: 'RM' },
    { name: 'Suresh Kumar', role: 'Technical Director', initial: 'SK' },
    { name: 'Anita Sharma', role: 'Operations Manager', initial: 'AS' },
    { name: 'Vikram Singh', role: 'Lead Engineer', initial: 'VS' },
  ];

  return (
    <div className="page-enter">
      {/* Hero */}
      <section className="gradient-dark py-24 md:py-32">
        <div className="container-custom text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">About {companyName}</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            A decade of excellence in providing advanced security and surveillance solutions across India.
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionTitle subtitle="Our Story" title="Who We Are" center={false} />
              <div className="text-gray-600 leading-relaxed whitespace-pre-wrap space-y-4">
                {whoWeAreText}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center overflow-hidden">
                {settings.aboutUsImage ? (
                  <img src={settings.aboutUsImage} alt="About Us" className="w-full h-full object-cover" />
                ) : (
                  <div className="text-center p-8">
                    <HiOutlineShieldCheck className="w-28 h-28 mx-auto text-secondary/30 mb-4" />
                    <p className="text-xl font-bold text-gray-700">10+ Years</p>
                    <p className="text-gray-500">of Trusted Service</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center mb-4">
                <HiOutlineEye className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To provide accessible, reliable, and innovative security solutions that protect people, property, and assets. We strive to make advanced security technology available to everyone through professional service and competitive pricing.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-4">
                <HiOutlineStar className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To be India's most trusted security solutions provider, recognized for innovation, quality, and customer satisfaction. We envision a future where every home and business has access to smart, integrated security systems.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 gradient-primary">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-blue-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <SectionTitle subtitle="Why Choose Us" title="Our Core Values" description="The principles that guide everything we do." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="text-center p-6 rounded-xl hover:bg-gray-50 transition-base">
                <div className="w-14 h-14 bg-secondary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-7 h-7 text-secondary" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
                <p className="text-sm text-gray-500">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <SectionTitle subtitle="Our Team" title="Meet the Experts" description="Dedicated professionals committed to your security." />
          <div className="flex flex-wrap justify-center gap-6">
            {team.map(({ name, role, initial }, idx) => (
              <div key={idx} className="w-full sm:w-72 bg-white rounded-xl p-6 text-center shadow-sm border border-gray-100">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-white">{initial}</span>
                </div>
                <h4 className="font-semibold text-gray-900">{name}</h4>
                <p className="text-sm text-gray-500">{role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
