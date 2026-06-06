import { useState, useEffect, useRef } from 'react';
import api from '../../services/api';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Modal from '../../components/ui/Modal';
import toast from 'react-hot-toast';
import { HiPlus, HiPencil, HiTrash, HiUpload, HiX, HiPhotograph } from 'react-icons/hi';

const emptyProduct = { name: '', slug: '', category: '', shortDescription: '', description: '', features: '', specifications: '', price: '', featured: false, images: [] };

export default function ProductsManager() {
  const [products, setProducts] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyProduct);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  const fetchProducts = () => api.get('/products').then(r => setProducts(r.data)).catch(() => {});
  useEffect(() => { fetchProducts(); }, []);

  const openAdd = () => { setEditing(null); setForm(emptyProduct); setModalOpen(true); };
  const openEdit = (p) => {
    setEditing(p);
    setForm({
      name: p.name, slug: p.slug, category: p.category,
      shortDescription: p.shortDescription, description: p.description,
      features: p.features?.join(', ') || '',
      specifications: p.specifications?.map(s => `${s.key}:${s.value}`).join(', ') || '',
      price: p.price || '', featured: p.featured,
      images: p.images || [],
    });
    setModalOpen(true);
  };

  // Handle image upload
  const handleImageUpload = async (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    try {
      const formData = new FormData();
      for (let i = 0; i < files.length; i++) {
        formData.append('images', files[i]);
      }
      formData.append('folder', 'securetech/products');

      const { data } = await api.post('/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setForm(prev => ({
        ...prev,
        images: [...prev.images, ...data.urls],
      }));
      toast.success(`${data.urls.length} image(s) uploaded`);
    } catch {
      toast.error('Failed to upload images');
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const removeImage = (index) => {
    setForm(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const data = {
      ...form,
      slug: form.slug || form.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      features: form.features ? form.features.split(',').map(s => s.trim()).filter(Boolean) : [],
      specifications: form.specifications ? form.specifications.split(',').map(s => { const [key, value] = s.split(':').map(v => v.trim()); return { key, value }; }).filter(s => s.key) : [],
      images: form.images,
    };
    try {
      if (editing) { await api.put(`/products/${editing._id}`, data); toast.success('Product updated'); }
      else { await api.post('/products', data); toast.success('Product created'); }
      setModalOpen(false); fetchProducts();
    } catch (err) { toast.error(err.response?.data?.message || 'Error saving product'); }
    finally { setLoading(false); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this product?')) return;
    try { await api.delete(`/products/${id}`); toast.success('Product deleted'); fetchProducts(); }
    catch { toast.error('Error deleting product'); }
  };

  const set = (f) => (e) => setForm({ ...form, [f]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  const uniqueCategories = [...new Set(products.map(p => p.category))].filter(Boolean);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Products</h1>
        <Button onClick={openAdd}><HiPlus className="w-4 h-4" /> Add Product</Button>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
              <tr>
                <th className="px-4 py-3 text-left">Image</th>
                <th className="px-4 py-3 text-left">Name</th>
                <th className="px-4 py-3 text-left">Category</th>
                <th className="px-4 py-3 text-left">Price</th>
                <th className="px-4 py-3 text-left">Featured</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {products.map(p => (
                <tr key={p._id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    {p.images && p.images.length > 0 ? (
                      <img src={p.images[0]} alt={p.name} className="w-10 h-10 object-cover rounded-lg" />
                    ) : (
                      <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                        <HiPhotograph className="w-5 h-5 text-gray-400" />
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3 font-medium text-gray-900">{p.name}</td>
                  <td className="px-4 py-3 text-gray-600">{p.category}</td>
                  <td className="px-4 py-3 text-gray-600">{p.price || '-'}</td>
                  <td className="px-4 py-3">{p.featured ? <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Yes</span> : <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">No</span>}</td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => openEdit(p)} className="p-1.5 text-gray-400 hover:text-secondary transition-base"><HiPencil className="w-4 h-4" /></button>
                    <button onClick={() => handleDelete(p._id)} className="p-1.5 text-gray-400 hover:text-danger transition-base ml-1"><HiTrash className="w-4 h-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Product' : 'Add Product'} size="lg">
        <form onSubmit={handleSubmit}>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Name *" id="p-name" value={form.name} onChange={set('name')} required />
            <Input label="Slug" id="p-slug" value={form.slug} onChange={set('slug')} placeholder="auto-generated" />
            <div>
              <Input label="Category *" id="p-category" value={form.category} onChange={set('category')} list="category-options" placeholder="Select or type new..." required />
              <datalist id="category-options">
                {uniqueCategories.map(c => <option key={c} value={c} />)}
              </datalist>
            </div>
            <Input label="Price" id="p-price" value={form.price} onChange={set('price')} />
          </div>
          <Input label="Short Description *" id="p-short" value={form.shortDescription} onChange={set('shortDescription')} className="mt-4" required />
          <Input label="Description *" id="p-desc" type="textarea" value={form.description} onChange={set('description')} className="mt-4" required />
          <Input label="Features (comma separated)" id="p-feat" value={form.features} onChange={set('features')} className="mt-4" placeholder="Feature 1, Feature 2" />
          <Input label="Specifications (key:value, comma separated)" id="p-spec" value={form.specifications} onChange={set('specifications')} className="mt-4" placeholder="Resolution:4MP, Lens:2.8mm" />

          {/* Image Upload Section */}
          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Product Images</label>

            {/* Image Previews */}
            {form.images.length > 0 && (
              <div className="flex flex-wrap gap-3 mb-3">
                {form.images.map((img, idx) => (
                  <div key={idx} className="relative group">
                    <img src={img} alt={`Product ${idx + 1}`} className="w-20 h-20 object-cover rounded-lg border border-gray-200" />
                    <button
                      type="button"
                      onClick={() => removeImage(idx)}
                      className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md text-xs hover:bg-red-600"
                    >
                      <HiX className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Upload Button */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleImageUpload}
              className="hidden"
              id="product-images"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              className="flex items-center gap-2 px-4 py-2.5 border-2 border-dashed border-gray-300 rounded-lg text-sm text-gray-500 hover:border-secondary hover:text-secondary transition-base w-full justify-center"
            >
              {uploading ? (
                <>
                  <div className="w-4 h-4 border-2 border-secondary border-t-transparent rounded-full animate-spin" />
                  Uploading...
                </>
              ) : (
                <>
                  <HiUpload className="w-4 h-4" />
                  Click to upload images (max 5MB each)
                </>
              )}
            </button>
          </div>

          <label className="flex items-center gap-2 mt-4 text-sm text-gray-700">
            <input type="checkbox" checked={form.featured} onChange={set('featured')} className="rounded" /> Featured Product
          </label>
          <div className="flex justify-end gap-3 mt-6">
            <Button variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit" loading={loading}>{editing ? 'Update' : 'Create'}</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
