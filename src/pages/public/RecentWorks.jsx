import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import Card, { CardBody } from '../../components/ui/Card';
import { PageLoader } from '../../components/ui/LoadingSpinner';
import { HiOutlinePhotograph, HiOutlineLocationMarker, HiOutlineCalendar } from 'react-icons/hi';

export default function RecentWorks() {
  const [works, setWorks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/recent-works').then((res) => setWorks(res.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return <PageLoader />;

  return (
    <div className="page-enter">
      <section className="gradient-dark py-24 md:py-32">
        <div className="container-custom text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">Recent Works</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Explore our portfolio of successful security installations and projects.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          {works.length === 0 ? (
            <div className="text-center py-16"><p className="text-gray-500 text-lg">No projects to show yet.</p></div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {works.map((work) => (
                <Link key={work._id} to={`/recent-works/${work.slug}`} className="group">
                  <Card hover className="h-full">
                    <div className="aspect-video bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center overflow-hidden">
                      {work.images?.[0] ? (
                        <img src={work.images[0]} alt={work.title} loading="lazy" className="w-full h-full object-cover" />
                      ) : (
                        <HiOutlinePhotograph className="w-12 h-12 text-gray-400" />
                      )}
                    </div>
                    <CardBody className="p-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-secondary transition-base">{work.title}</h3>
                      <p className="text-sm text-gray-500 line-clamp-2 mb-3">{work.description}</p>
                      <div className="flex flex-wrap gap-3 text-xs text-gray-400">
                        {work.location && (
                          <span className="flex items-center gap-1">
                            <HiOutlineLocationMarker className="w-3.5 h-3.5" /> {work.location}
                          </span>
                        )}
                        {work.completionDate && (
                          <span className="flex items-center gap-1">
                            <HiOutlineCalendar className="w-3.5 h-3.5" /> {new Date(work.completionDate).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                      {work.servicesUsed?.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-3">
                          {work.servicesUsed.map((s, i) => (
                            <span key={i} className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded">{s}</span>
                          ))}
                        </div>
                      )}
                    </CardBody>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
