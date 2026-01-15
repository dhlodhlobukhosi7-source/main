import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Globe } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-[hsl(var(--footer-bg))] border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
                  <path
                    d="M12 2L2 7V17L12 22L22 17V7L12 2Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-white"
                  />
                  <path
                    d="M12 12L12 22M12 12L2 7M12 12L22 7"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-white"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-display font-bold text-[hsl(var(--footer-fg))]">IMPERIUS</h3>
                <p className="text-xs text-[hsl(var(--footer-fg))] opacity-70 uppercase">Petrolium</p>
              </div>
            </div>
            <p className="text-sm text-[hsl(var(--footer-fg))] opacity-80 mb-4">
              Your trusted partner in bulk petroleum products supply across South Africa.
            </p>
            <p className="text-xs text-[hsl(var(--footer-fg))] opacity-70 italic">At your service</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-base font-display font-semibold text-[hsl(var(--footer-fg))] mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm text-[hsl(var(--footer-fg))] opacity-80 hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-sm text-[hsl(var(--footer-fg))] opacity-80 hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-sm text-[hsl(var(--footer-fg))] opacity-80 hover:text-primary transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm text-[hsl(var(--footer-fg))] opacity-80 hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-base font-display font-semibold text-[hsl(var(--footer-fg))] mb-4">Our Services</h4>
            <ul className="space-y-2">
              <li className="text-sm text-[hsl(var(--footer-fg))] opacity-80">Bulk Diesel Supply</li>
              <li className="text-sm text-[hsl(var(--footer-fg))] opacity-80">Bulk Paraffin Supply</li>
              <li className="text-sm text-[hsl(var(--footer-fg))] opacity-80">Bulk Petrol Supply</li>
              <li className="text-sm text-[hsl(var(--footer-fg))] opacity-80">Industrial Distribution</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-base font-display font-semibold text-[hsl(var(--footer-fg))] mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-[hsl(var(--footer-fg))] opacity-80">
                <MapPin className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                <span>190 8th Avenue, Pomona, Kempton Park, 1619</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-[hsl(var(--footer-fg))] opacity-80">
                <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                <a href="tel:0639646721" className="hover:text-primary transition-colors">
                  063 964 6721
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-[hsl(var(--footer-fg))] opacity-80">
                <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                <a href="mailto:info@imperiuspetrolim.co.za" className="hover:text-primary transition-colors break-all">
                  info@imperiuspetrolim.co.za
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-[hsl(var(--footer-fg))] opacity-80">
                <Globe className="w-4 h-4 text-primary flex-shrink-0" />
                <span>www.imperiuspetrolium.co.za</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-[hsl(var(--footer-fg))] opacity-70 text-center sm:text-left">
            © {new Date().getFullYear()} Imperius Petrolium. All rights reserved.
          </p>
          <p className="text-sm text-[hsl(var(--footer-fg))] opacity-70 text-center sm:text-right">
            Developed by{' '}
            <a 
              href="https://infinityendconcepts.co.za" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary hover:text-primary-glow transition-colors font-semibold"
            >
              Infinity End Concepts
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};