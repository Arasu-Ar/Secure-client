import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import SectionTitle from '../../components/ui/SectionTitle';
import Card, { CardBody } from '../../components/ui/Card';
import { PageLoader } from '../../components/ui/LoadingSpinner';
import { HiArrowRight, HiOutlineVideoCamera, HiOutlineLockClosed, HiOutlineFingerPrint, HiOutlineKey, HiOutlineWifi, HiOutlineLightningBolt } from 'react-icons/hi';
import { HiOutlineShieldCheck } from 'react-icons/hi2';

const iconMap = {
  camera: HiOutlineVideoCamera,
  lock: HiOutlineLockClosed,
  fingerprint: HiOutlineFingerPrint,
  shield: HiOutlineKey,
  wifi: HiOutlineWifi,
  alert: HiOutlineLightningBolt,
};

export default function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/services').then((res) => setServices(res.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return <PageLoader />;

  return (
    <div className="page-enter">
      <section className="gradient-dark py-24 md:py-32">
        <div className="container-custom text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">Our Services</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Comprehensive security solutions designed to protect your property, people, and assets.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => {
              const Icon = iconMap[service.icon] || HiOutlineShieldCheck;
              return (
                <Link key={service._id} to={`/services/${service.slug}`} className="group">
                  <Card hover className="h-full">
                    <div className="aspect-video bg-gradient-to-br from-primary/5 to-secondary/10 flex items-center justify-center">
                      <Icon className="w-16 h-16 text-secondary/40 group-hover:text-secondary/60 transition-base" />
                    </div>
                    <CardBody className="p-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{service.name}</h3>
                      <p className="text-sm text-gray-500 leading-relaxed mb-4">{service.shortDescription}</p>
                      <span className="inline-flex items-center gap-1 text-sm text-secondary font-medium group-hover:gap-2 transition-all">
                        View Details <HiArrowRight className="w-4 h-4" />
                      </span>
                    </CardBody>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
