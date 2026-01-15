import { useEffect, useRef } from 'react';
import { TrendingUp, Users, Truck, Award } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  {
    icon: TrendingUp,
    value: '15+',
    label: 'Years Experience',
    description: 'Industry expertise'
  },
  {
    icon: Users,
    value: '500+',
    label: 'Happy Clients',
    description: 'Trusted partners'
  },
  {
    icon: Truck,
    value: '50M+',
    label: 'Liters Delivered',
    description: 'Annual capacity'
  },
  {
    icon: Award,
    value: '99%',
    label: 'On-Time Delivery',
    description: 'Reliability rate'
  }
];

export const StatsSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const cards = sectionRef.current.querySelectorAll('.stat-card');
    
    gsap.fromTo(
      cards,
      {
        opacity: 0,
        y: 50,
        scale: 0.9
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.6,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  }, []);

  return (
    <section ref={sectionRef} className="py-16 sm:py-20 bg-[hsl(var(--top-bar-bg))] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary rounded-full filter blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary rounded-full filter blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="stat-card group relative bg-card border border-card-border rounded-xl p-6 hover:shadow-glow transition-all duration-300 hover:scale-105 hover:border-primary/50"
              >
                {/* Icon */}
                <div className="mb-4">
                  <div className="inline-flex items-center justify-center w-14 h-14 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                </div>

                {/* Value */}
                <div className="text-4xl sm:text-5xl font-display font-bold text-foreground dark:text-white mb-2">
                  {stat.value}
                </div>

                {/* Label */}
                <div className="text-base sm:text-lg font-semibold text-foreground dark:text-white mb-1">
                  {stat.label}
                </div>

                {/* Description */}
                <div className="text-sm text-muted-foreground dark:text-white/80">
                  {stat.description}
                </div>

                {/* Hover effect */}
                <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-5 rounded-xl transition-opacity" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};