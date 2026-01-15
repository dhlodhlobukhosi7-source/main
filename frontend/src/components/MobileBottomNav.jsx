import { Home, Info, Briefcase, Phone } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { path: '/', label: 'Home', icon: Home },
  { path: '/about', label: 'About', icon: Info },
  { path: '/services', label: 'Services', icon: Briefcase },
  { path: '/contact', label: 'Contact', icon: Phone },
];

export const MobileBottomNav = () => {
  const location = useLocation();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[hsl(var(--top-bar-bg))] border-t border-border shadow-2xl">
      <div className="flex items-center justify-around h-16 px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center justify-center flex-1 h-full transition-colors relative ${
                isActive ? 'text-primary' : 'text-[hsl(var(--top-bar-fg))] opacity-70'
              }`}
            >
              {/* Active indicator */}
              {isActive && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-primary rounded-b-full" />
              )}
              
              {/* Icon */}
              <Icon className={`w-6 h-6 mb-1 transition-transform ${
                isActive ? 'scale-110' : 'scale-100'
              }`} />
              
              {/* Label */}
              <span className={`text-xs font-medium ${
                isActive ? 'font-semibold' : 'font-normal'
              }`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};