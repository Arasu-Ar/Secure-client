import { useState, useEffect } from 'react';
import api from '../../services/api';
import SectionTitle from '../../components/ui/SectionTitle';
import Accordion from '../../components/ui/Accordion';
import { PageLoader } from '../../components/ui/LoadingSpinner';

export default function FAQ() {
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('');

  useEffect(() => {
    api.get('/faqs').then(r => setFaqs(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return <PageLoader />;

  const categories = [...new Set(faqs.map(f => f.category))];
  const filtered = activeCategory ? faqs.filter(f => f.category === activeCategory) : faqs;

  return (
    <div className="page-enter">
      <section className="gradient-dark py-24 md:py-32">
        <div className="container-custom text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">Frequently Asked Questions</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">Find answers to common questions about our products and services.</p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom max-w-3xl">
          {categories.length > 1 && (
            <div className="flex flex-wrap gap-2 mb-8 justify-center">
              <button onClick={() => setActiveCategory('')} className={`px-4 py-2 rounded-lg text-sm font-medium transition-base ${!activeCategory ? 'bg-secondary text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>All</button>
              {categories.map(cat => (
                <button key={cat} onClick={() => setActiveCategory(cat)} className={`px-4 py-2 rounded-lg text-sm font-medium transition-base ${activeCategory === cat ? 'bg-secondary text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>{cat}</button>
              ))}
            </div>
          )}
          <Accordion items={filtered} />
        </div>
      </section>
    </div>
  );
}
