import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../../services/api';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { PageLoader } from '../../components/ui/LoadingSpinner';
import toast from 'react-hot-toast';
import { HiArrowLeft, HiOutlineCheckCircle, HiOutlineVideoCamera } from 'react-icons/hi';

export default function ProductDetail() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showInquiry, setShowInquiry] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);

  useEffect(() => {
    api.get(`/products/${slug}`).then((res) => {
      setProduct(res.data);
      setCurrentImageIndex(0);
    }).catch(() => {}).finally(() => setLoading(false));
  }, [slug]);

  const minSwipeDistance = 50;

  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => setTouchEnd(e.targetTouches[0].clientX);

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    
    if (isLeftSwipe || isRightSwipe) {
      if (product?.images?.length > 1) {
        if (isLeftSwipe) {
          setCurrentImageIndex((prev) => (prev === product.images.length - 1 ? 0 : prev + 1));
        } else {
          setCurrentImageIndex((prev) => (prev === 0 ? product.images.length - 1 : prev - 1));
        }
      }
    }
  };

  const handleInquiry = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone) { toast.error('Please fill in required fields'); return; }
    setSubmitting(true);
    try {
      await api.post('/appointments', {
        ...form,
        service: `Product Inquiry: ${product.name}`,
        date: new Date(),
        email: form.email || 'not-provided@email.com',
      });
      toast.success('Inquiry submitted successfully!');
      setShowInquiry(false);
      setForm({ name: '', phone: '', email: '', message: '' });
    } catch { toast.error('Failed to submit inquiry'); }
    finally { setSubmitting(false); }
  };

  if (loading) return <PageLoader />;
  if (!product) return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center pt-20">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Product Not Found</h2>
      <Link to="/products"><Button variant="outline">Back to Products</Button></Link>
    </div>
  );

  return (
    <div className="page-enter">
      <section className="gradient-dark py-24 md:py-28">
        <div className="container-custom">
          <Link to="/products" className="inline-flex items-center gap-1 text-gray-300 hover:text-white text-sm mb-4 transition-base">
            <HiArrowLeft className="w-4 h-4" /> Back to Products
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold text-white">{product.name}</h1>
          <span className="inline-block mt-3 text-sm font-medium bg-white/10 px-3 py-1 rounded text-gray-300">{product.category}</span>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Image */}
            <div className="select-none">
              <div 
                className="aspect-square bg-gray-100 rounded-2xl flex items-center justify-center overflow-hidden touch-pan-y relative"
                onTouchStart={onTouchStart}
                onTouchMove={onTouchMove}
                onTouchEnd={onTouchEnd}
              >
                {product.images?.[currentImageIndex] ? (
                  <img 
                    src={product.images[currentImageIndex]} 
                    alt={product.name} 
                    className="w-full h-full object-contain p-8 pointer-events-none" 
                  />
                ) : (
                  <HiOutlineVideoCamera className="w-24 h-24 text-gray-300" />
                )}
                
                {product.images?.length > 1 && (
                  <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-1.5 md:hidden">
                    {product.images.map((_, i) => (
                      <div key={i} className={`h-1.5 rounded-full transition-all ${currentImageIndex === i ? 'w-4 bg-secondary' : 'w-1.5 bg-gray-300'}`} />
                    ))}
                  </div>
                )}
              </div>
              {product.images?.length > 1 && (
                <div className="flex gap-3 mt-4 overflow-x-auto pb-2 scrollbar-hide">
                  {product.images.map((img, i) => (
                    <button 
                      key={i} 
                      type="button"
                      onClick={() => setCurrentImageIndex(i)}
                      className={`w-20 h-20 shrink-0 bg-gray-100 rounded-lg overflow-hidden border-2 flex items-center justify-center transition-base ${currentImageIndex === i ? 'border-secondary' : 'border-gray-200 hover:border-gray-300'}`}
                    >
                      <img src={img} alt="" loading="lazy" className="w-full h-full object-contain p-2 pointer-events-none" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Info */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">{product.name}</h2>
              {product.price && <p className="text-xl font-bold text-secondary mb-4">{product.price}</p>}
              <p className="text-gray-600 leading-relaxed mb-6">{product.description}</p>

              {/* Features */}
              {product.features?.length > 0 && (
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-900 mb-3">Key Features</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {product.features.map((f, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-gray-600">
                        <HiOutlineCheckCircle className="w-4 h-4 text-secondary flex-shrink-0" />
                        {f}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Specifications */}
              {product.specifications?.length > 0 && (
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-900 mb-3">Specifications</h3>
                  <div className="bg-gray-50 rounded-xl overflow-hidden">
                    {product.specifications.map((spec, i) => (
                      <div key={i} className={`flex justify-between px-4 py-3 text-sm ${i % 2 === 0 ? '' : 'bg-gray-100/50'}`}>
                        <span className="text-gray-500 font-medium">{spec.key}</span>
                        <span className="text-gray-800">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex gap-3 mt-8">
                <Button size="lg" onClick={() => setShowInquiry(!showInquiry)}>
                  {showInquiry ? 'Hide Form' : 'Inquire Now'}
                </Button>
                <Link to="/appointment">
                  <Button size="lg" variant="outline">Book Appointment</Button>
                </Link>
              </div>

              {showInquiry && (
                <form onSubmit={handleInquiry} className="mt-6 bg-gray-50 rounded-xl p-6">
                  <h4 className="font-semibold text-gray-900 mb-4">Product Inquiry</h4>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Input label="Name *" id="inq-name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                    <Input label="Phone *" id="inq-phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
                  </div>
                  <Input label="Email" id="inq-email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-4" />
                  <Input label="Message" id="inq-message" type="textarea" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="mt-4" />
                  <Button type="submit" loading={submitting} className="mt-4 w-full">Submit Inquiry</Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
