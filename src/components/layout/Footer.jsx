import { Link } from 'react-router-dom';
import { HiPhone, HiMail, HiLocationMarker } from 'react-icons/hi';
import { HiShieldCheck } from 'react-icons/hi2';
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube, FaWhatsapp } from 'react-icons/fa';
import { useSettings } from '../../context/SettingsContext';

const quickLinks = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About Us' },
  { path: '/services', label: 'Services' },
  { path: '/products', label: 'Products' },
  { path: '/recent-works', label: 'Recent Works' },
  { path: '/contact', label: 'Contact' },
];

const serviceLinks = [
  { path: '/services/cctv-installation', label: 'CCTV Installation' },
  { path: '/services/door-lock-system', label: 'Smart Door Locks' },
  { path: '/services/biometric-system', label: 'Biometric Systems' },
  { path: '/services/access-control-system', label: 'Access Control' },
  { path: '/services/networking-solutions', label: 'Networking' },
  { path: '/services/security-installation', label: 'Security Installation' },
];

export default function Footer() {
  const { settings } = useSettings();

  // Split company name for styling
  const nameParts = (settings.companyName || 'SecureTech Solutions').split(' ');
  const firstName = nameParts[0] || '';
  const restName = nameParts.slice(1).join(' ');

  const socialLinks = [
    { icon: FaFacebookF, href: settings.socialMedia?.facebook || '#' },
    { icon: FaInstagram, href: settings.socialMedia?.instagram || '#' },
    { icon: FaTwitter, href: settings.socialMedia?.twitter || '#' },
    { icon: FaYoutube, href: settings.socialMedia?.youtube || '#' },
  ].filter(s => s.href && s.href !== '#');

  const whatsappNumber = settings.whatsapp || '919876543210';

  return (
    <>
      <footer className="bg-gray-900 text-gray-300">
        <div className="container-custom py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Company Info */}
            <div>
              <Link to="/" className="flex items-center gap-2 mb-4">
                {(settings.lightLogo || settings.logo) ? (
                  <img src={settings.lightLogo || settings.logo} alt={settings.companyName} className="h-12 w-auto object-contain" />
                ) : (
                  <HiShieldCheck className="w-8 h-8 text-secondary" />
                )}
                <div>
                  <span className="text-lg font-bold text-white">{firstName}</span>
                  {restName && <span className="text-lg font-light text-white"> {restName}</span>}
                </div>
              </Link>
              <p className="text-sm text-gray-400 mb-5 leading-relaxed">
                {settings.aboutText || 'Your trusted partner for comprehensive security solutions. We provide cutting-edge CCTV, access control, biometric, and networking solutions for homes and businesses.'}
              </p>
              {socialLinks.length > 0 && (
                <div className="flex gap-3">
                  {socialLinks.map(({ icon: Icon, href }, i) => (
                    <a
                      key={i}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 flex items-center justify-center bg-gray-800 hover:bg-secondary rounded-lg transition-base text-gray-400 hover:text-white"
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2.5">
                {quickLinks.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-sm text-gray-400 hover:text-secondary transition-base"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-white font-semibold mb-4">Our Services</h4>
              <ul className="space-y-2.5">
                {serviceLinks.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-sm text-gray-400 hover:text-secondary transition-base"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-white font-semibold mb-4">Contact Us</h4>
              <ul className="space-y-3">
                {settings.address && (
                  <li className="flex items-start gap-3">
                    <HiLocationMarker className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-400">{settings.address}</span>
                  </li>
                )}
                {settings.phone && (
                  <li>
                    <a href={`tel:${settings.phone.replace(/\s/g, '')}`} className="flex items-center gap-3 text-sm text-gray-400 hover:text-secondary transition-base">
                      <HiPhone className="w-5 h-5 text-secondary flex-shrink-0" />
                      {settings.phone}
                    </a>
                  </li>
                )}
                {settings.email && (
                  <li>
                    <a href={`mailto:${settings.email}`} className="flex items-center gap-3 text-sm text-gray-400 hover:text-secondary transition-base">
                      <HiMail className="w-5 h-5 text-secondary flex-shrink-0" />
                      {settings.email}
                    </a>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800">
          <div className="container-custom py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-500">
            <p>&copy; {new Date().getFullYear()} {settings.companyName || 'SecureTech Solutions'}. All rights reserved.</p>
            <div className="flex gap-4">
              <Link to="/faq" className="hover:text-gray-300 transition-base">FAQ</Link>
              <Link to="/feedback" className="hover:text-gray-300 transition-base">Feedback</Link>
              <Link to="/appointment" className="hover:text-gray-300 transition-base">Appointment</Link>
            </div>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <a
        href={`https://wa.me/${whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
        aria-label="Chat on WhatsApp"
      >
        <FaWhatsapp className="w-7 h-7" />
      </a>
    </>
  );
}
