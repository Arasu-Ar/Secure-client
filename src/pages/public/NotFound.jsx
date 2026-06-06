import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center px-4">
        <h1 className="text-8xl font-bold text-secondary/20 mb-4">404</h1>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Page Not Found</h2>
        <p className="text-gray-500 mb-6 max-w-md mx-auto">The page you're looking for doesn't exist or has been moved.</p>
        <Link to="/"><Button size="lg">Go Back Home</Button></Link>
      </div>
    </div>
  );
}
