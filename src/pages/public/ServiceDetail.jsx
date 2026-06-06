import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../../services/api';
import SectionTitle from '../../components/ui/SectionTitle';
import Button from '../../components/ui/Button';
import { PageLoader } from '../../components/ui/LoadingSpinner';
import { HiOutlineCheckCircle, HiOutlineBadgeCheck, HiArrowLeft } from 'react-icons/hi';

export default function ServiceDetail() {
  const { slug } = useParams();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/services/${slug}`).then((res) => setService(res.data)).catch(() => {}).finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <PageLoader />;
  if (!service) return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center pt-20">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Service Not Found</h2>
      <Link to="/services"><Button variant="outline">Back to Services</Button></Link>
    </div>
  );

  return (
    <div className="page-enter">
      <section className="gradient-dark py-24 md:py-32">
        <div className="container-custom">
          <Link to="/services" className="inline-flex items-center gap-1 text-gray-300 hover:text-white text-sm mb-4 transition-base">
            <HiArrowLeft className="w-4 h-4" /> Back to Services
          </Link>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">{service.name}</h1>
          <p className="text-lg text-gray-300 max-w-3xl">{service.shortDescription}</p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">About This Service</h2>
              <p className="text-gray-600 leading-relaxed mb-8">{service.description}</p>

              {service.features?.length > 0 && (
                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Key Features</h3>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {service.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                        <HiOutlineCheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {service.benefits?.length > 0 && (
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Benefits</h3>
                  <div className="space-y-3">
                    {service.benefits.map((benefit, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <HiOutlineBadgeCheck className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                        <span className="text-gray-600">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div>
              <div className="bg-gray-50 rounded-2xl p-6 sticky top-24">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Interested in this service?</h3>
                <p className="text-sm text-gray-500 mb-6">
                  Get a free consultation and quote for your specific requirements.
                </p>
                <Link to="/appointment" className="block">
                  <Button className="w-full" size="lg">Book Free Consultation</Button>
                </Link>
                <Link to="/contact" className="block mt-3">
                  <Button variant="outline" className="w-full">Contact Us</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
