import { Link } from 'react-scroll';
import { FaPlane, FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaInstagram, FaWhatsapp } from 'react-icons/fa';

const quickLinks = [
  { label: 'Home', to: 'home' },
  { label: 'About Us', to: 'about' },
  { label: 'Services', to: 'services' },
  { label: 'Why Choose Us', to: 'why-us' },
  { label: 'Testimonials', to: 'testimonials' },
  { label: 'Contact', to: 'contact' },
];

const services = [
  'Student Visa Services',
  'Visitor Visa',
  'Inbound Tour Packages',
  'Outbound Tours (India & Malaysia)',
  'Migration Services',
  'Hotel Bookings & Excursions',
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-5">
              <div className="bg-primary-600 p-2 rounded-lg">
                <FaPlane className="text-white text-lg" />
              </div>
              <div>
                <span className="font-bold text-white text-base leading-none block">Tourism Nivedhini</span>
                <span className="text-xs text-gray-500">Visa · Travel · Migration</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              Your trusted partner in Colombo for student visas, visitor visas, exciting tour
              packages, and migration services. We make every journey a success.
            </p>
            <div className="flex gap-3">
              {[
                { icon: <FaFacebook />, href: '#', label: 'Facebook' },
                { icon: <FaInstagram />, href: '#', label: 'Instagram' },
                { icon: <FaWhatsapp />, href: '#', label: 'WhatsApp' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-primary-600 flex items-center justify-center text-gray-400 hover:text-white transition-colors text-base"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    smooth={true}
                    duration={600}
                    offset={-70}
                    className="text-gray-400 hover:text-primary-400 text-sm cursor-pointer transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">Our Services</h4>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s} className="text-gray-400 text-sm">{s}</li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-gray-400">
                <FaMapMarkerAlt className="text-primary-500 mt-0.5 flex-shrink-0" />
                Colombo 03, Sri Lanka
              </li>
              <li>
                <a href="tel:+94771234567" className="flex items-center gap-3 text-sm text-gray-400 hover:text-primary-400 transition-colors">
                  <FaPhone className="text-primary-500 flex-shrink-0" />
                  +94 77 123 4567
                </a>
              </li>
              <li>
                <a href="mailto:info@tourismnivedhini.lk" className="flex items-center gap-3 text-sm text-gray-400 hover:text-primary-400 transition-colors">
                  <FaEnvelope className="text-primary-500 flex-shrink-0" />
                  info@tourismnivedhini.lk
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Tourism Nivedhini. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs">
            Visa · Travel · Migration · Colombo, Sri Lanka
          </p>
        </div>
      </div>
    </footer>
  );
}
