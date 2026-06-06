import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { HiMenu, HiX, HiPhone } from 'react-icons/hi';
import { HiShieldCheck } from 'react-icons/hi2';
import { useSettings } from '../../context/SettingsContext';

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/services', label: 'Services' },
  { path: '/products', label: 'Products' },
  { path: '/recent-works', label: 'Recent Works' },
  { path: '/faq', label: 'FAQ' },
  { path: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { settings } = useSettings();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const isHome = location.pathname === '/';
  const navBg = scrolled || !isHome
    ? 'bg-white/95 backdrop-blur-md shadow-sm'
    : 'bg-transparent';
  const textColor = scrolled || !isHome ? 'text-gray-700' : 'text-white';
  const logoColor = scrolled || !isHome ? 'text-primary' : 'text-white';

  // Split company name for styling (first word bold, rest light)
  const nameParts = (settings.companyName || 'SecureTech Solutions').split(' ');
  const firstName = nameParts[0] || '';
  const restName = nameParts.slice(1).join(' ');

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}>
      <nav className="container-custom">
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            {((scrolled || !isHome) ? (settings.logo || settings.lightLogo) : (settings.lightLogo || settings.logo)) ? (
              <img 
                src={(scrolled || !isHome) ? (settings.logo || settings.lightLogo) : (settings.lightLogo || settings.logo)} 
                alt={settings.companyName} 
                className="h-10 w-auto object-contain transition-opacity duration-300" 
              />
            ) : (
              <HiShieldCheck className={`w-8 h-8 ${logoColor} transition-colors`} />
            )}
            <div>
              <span className={`text-lg font-bold ${logoColor} transition-colors`}>
                {firstName}
              </span>
              {restName && (
                <span className={`text-lg font-light ${logoColor} transition-colors`}>
                  {' '}{restName}
                </span>
              )}
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg text-sm font-medium transition-base
                  ${isActive
                    ? 'text-secondary bg-secondary/10'
                    : `${textColor} hover:text-secondary hover:bg-secondary/5`
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              to="/appointment"
              className="px-4 py-2 text-sm font-medium text-white bg-secondary hover:bg-secondary-light rounded-lg transition-base shadow-md shadow-secondary/20"
            >
              Book Appointment
            </Link>
            {settings.phone && (
              <a
                href={`tel:${settings.phone.replace(/\s/g, '')}`}
                className={`flex items-center gap-1.5 text-sm font-medium ${textColor} transition-base`}
              >
                <HiPhone className="w-4 h-4" />
                <span className="hidden xl:inline">{settings.phone}</span>
              </a>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden p-2 rounded-lg transition-base ${textColor} hover:bg-gray-100/20`}
          >
            {isOpen ? <HiX className="w-6 h-6" /> : <HiMenu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ${
            isOpen ? 'max-h-[500px] opacity-100 pb-4' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-2 mt-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `block px-4 py-2.5 rounded-lg text-sm font-medium transition-base
                  ${isActive
                    ? 'text-secondary bg-secondary/10'
                    : 'text-gray-700 hover:bg-gray-50'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <div className="border-t border-gray-100 mt-2 pt-2">
              <Link
                to="/appointment"
                className="block px-4 py-2.5 text-sm font-medium text-white bg-secondary rounded-lg text-center"
              >
                Book Appointment
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
