import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../../services/api';
import Button from '../../components/ui/Button';
import { PageLoader } from '../../components/ui/LoadingSpinner';
import { HiArrowLeft, HiOutlineLocationMarker, HiOutlineCalendar, HiOutlinePhotograph } from 'react-icons/hi';

export default function WorkDetail() {
  const { slug } = useParams();
  const [work, setWork] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/recent-works/${slug}`).then(r => setWork(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <PageLoader />;
  if (!work) return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center pt-20">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Project Not Found</h2>
      <Link to="/recent-works"><Button variant="outline">Back to Projects</Button></Link>
    </div>
  );

  return (
    <div className="page-enter">
      <section className="gradient-dark py-24 md:py-32">
        <div className="container-custom">
          <Link to="/recent-works" className="inline-flex items-center gap-1 text-gray-300 hover:text-white text-sm mb-4 transition-base">
            <HiArrowLeft className="w-4 h-4" /> Back to Projects
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">{work.title}</h1>
          <div className="flex flex-wrap gap-4 text-gray-300 text-sm">
            {work.client && <span>Client: {work.client}</span>}
            {work.location && <span className="flex items-center gap-1"><HiOutlineLocationMarker className="w-4 h-4" /> {work.location}</span>}
            {work.completionDate && <span className="flex items-center gap-1"><HiOutlineCalendar className="w-4 h-4" /> {new Date(work.completionDate).toLocaleDateString()}</span>}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom max-w-4xl">
          <p className="text-gray-600 leading-relaxed mb-8 text-lg">{work.description}</p>
          {work.servicesUsed?.length > 0 && (
            <div className="mb-8">
              <h3 className="font-semibold text-gray-900 mb-3">Services Used</h3>
              <div className="flex flex-wrap gap-2">
                {work.servicesUsed.map((s, i) => (
                  <span key={i} className="bg-secondary/10 text-secondary text-sm px-3 py-1 rounded-lg">{s}</span>
                ))}
              </div>
            </div>
          )}
          {work.images?.length > 0 && (
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Project Gallery</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {work.images.map((img, i) => (
                  <div key={i} className="aspect-video bg-gray-100 rounded-xl overflow-hidden">
                    <img src={img} alt={`${work.title} - ${i + 1}`} loading="lazy" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
