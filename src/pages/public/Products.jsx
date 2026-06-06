import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import Card, { CardBody } from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import { PageLoader } from '../../components/ui/LoadingSpinner';
import { HiSearch, HiOutlineVideoCamera } from 'react-icons/hi';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    api.get('/products').then((res) => {
      setProducts(res.data);
      const cats = [...new Set(res.data.map((p) => p.category))];
      setCategories(cats);
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const filtered = products.filter((p) => {
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.shortDescription.toLowerCase().includes(search.toLowerCase());
    const matchCategory = !category || p.category === category;
    return matchSearch && matchCategory;
  });

  if (loading) return <PageLoader />;

  return (
    <div className="page-enter">
      <section className="gradient-dark py-24 md:py-32">
        <div className="container-custom text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">Our Products</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            High-quality security products from leading global brands.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="relative flex-1 max-w-md">
              <HiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setCategory('')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-base ${!category ? 'bg-secondary text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-base ${category === cat ? 'bg-secondary text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Products Grid */}
          {filtered.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg">No products found.</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((product) => (
                <Link key={product._id} to={`/products/${product.slug}`} className="group">
                  <Card hover className="h-full">
                    <div className="aspect-square bg-gray-100 flex items-center justify-center p-4">
                      {product.images?.[0] ? (
                        <img src={product.images[0]} alt={product.name} loading="lazy" className="w-full h-full object-contain" />
                      ) : (
                        <HiOutlineVideoCamera className="w-16 h-16 text-gray-300" />
                      )}
                    </div>
                    <CardBody>
                      <span className="text-xs font-medium text-secondary bg-secondary/10 px-2 py-1 rounded">{product.category}</span>
                      <h3 className="text-sm font-semibold text-gray-900 mt-2 mb-1 line-clamp-2 group-hover:text-secondary transition-base">{product.name}</h3>
                      <p className="text-xs text-gray-500 line-clamp-2 mb-2">{product.shortDescription}</p>
                      {product.price && <p className="text-sm font-bold text-primary">{product.price}</p>}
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
