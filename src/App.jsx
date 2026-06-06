import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import { SettingsProvider } from './context/SettingsContext';
import PublicLayout from './components/layout/PublicLayout';
import AdminLayout from './components/layout/AdminLayout';
import { PageLoader } from './components/ui/LoadingSpinner';

// Lazy-loaded public pages
const Home = lazy(() => import('./pages/public/Home'));
const About = lazy(() => import('./pages/public/About'));
const Services = lazy(() => import('./pages/public/Services'));
const ServiceDetail = lazy(() => import('./pages/public/ServiceDetail'));
const Products = lazy(() => import('./pages/public/Products'));
const ProductDetail = lazy(() => import('./pages/public/ProductDetail'));
const RecentWorks = lazy(() => import('./pages/public/RecentWorks'));
const WorkDetail = lazy(() => import('./pages/public/WorkDetail'));
const Appointment = lazy(() => import('./pages/public/Appointment'));
const FeedbackPage = lazy(() => import('./pages/public/Feedback'));
const FAQ = lazy(() => import('./pages/public/FAQ'));
const Contact = lazy(() => import('./pages/public/Contact'));
const NotFound = lazy(() => import('./pages/public/NotFound'));

// Lazy-loaded admin pages
const Login = lazy(() => import('./pages/admin/Login'));
const Dashboard = lazy(() => import('./pages/admin/Dashboard'));
const ProductsManager = lazy(() => import('./pages/admin/ProductsManager'));
const ServicesManager = lazy(() => import('./pages/admin/ServicesManager'));
const WorksManager = lazy(() => import('./pages/admin/WorksManager'));
const AppointmentsManager = lazy(() => import('./pages/admin/AppointmentsManager'));
const FeedbacksManager = lazy(() => import('./pages/admin/FeedbacksManager'));
const FAQsManager = lazy(() => import('./pages/admin/FAQsManager'));
const SettingsManager = lazy(() => import('./pages/admin/SettingsManager'));

function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return <PageLoader />;
  if (!isAuthenticated) return <Navigate to="/admin/login" replace />;
  return children;
}

function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Public Routes */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:slug" element={<ProductDetail />} />
          <Route path="/recent-works" element={<RecentWorks />} />
          <Route path="/recent-works/:slug" element={<WorkDetail />} />
          <Route path="/appointment" element={<Appointment />} />
          <Route path="/feedback" element={<FeedbackPage />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contact" element={<Contact />} />
        </Route>

        {/* Admin Login */}
        <Route path="/admin/login" element={<Login />} />

        {/* Admin Protected Routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="products" element={<ProductsManager />} />
          <Route path="services" element={<ServicesManager />} />
          <Route path="works" element={<WorksManager />} />
          <Route path="appointments" element={<AppointmentsManager />} />
          <Route path="feedbacks" element={<FeedbacksManager />} />
          <Route path="faqs" element={<FAQsManager />} />
          <Route path="settings" element={<SettingsManager />} />
        </Route>

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <SettingsProvider>
        <AuthProvider>
          <AppRoutes />
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3000,
              style: { background: '#1e293b', color: '#fff', fontSize: '14px', borderRadius: '10px' },
              success: { iconTheme: { primary: '#10b981', secondary: '#fff' } },
              error: { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
            }}
          />
        </AuthProvider>
      </SettingsProvider>
    </BrowserRouter>
  );
}
