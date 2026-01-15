import { useEffect, useRef } from 'react';
import { Flame, Droplet, Fuel, ArrowRight, CheckCircle, TrendingUp } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    id: 'diesel',
    icon: Flame,
    title: 'Bulk Diesel Supply',
    subtitle: 'Diesel 50ppm - Low Sulphur',
    description: 'High quality Diesel 50ppm with low sulphur content for optimal engine performance and environmental compliance.',
    features: [
      'Low sulphur content (50ppm)',
      'Superior engine performance',
      'Environmentally compliant',
      'Consistent quality',
      'Reliable supply chain'
    ],
    image: 'https://images.unsplash.com/photo-1578356058390-f58c575337a2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODl8MHwxfHNlYXJjaHwxfHxwZXRyb2xldW18ZW58MHx8fHwxNzY4MzgyMjE2fDA&ixlib=rb-4.1.0&q=85',
    gradient: 'from-orange-600/20 to-orange-400/20'
  },
  {
    id: 'paraffin',
    icon: Droplet,
    title: 'Bulk Paraffin Supply',
    subtitle: 'Sasol Quality Illuminating Paraffin',
    description: 'Premium quality illuminating paraffin meeting Sasol standards for household and industrial use.',
    features: [
      'Sasol certified quality',
      'Clean burning',
      'Safe for household use',
      'Industrial grade available',
      'Bulk delivery options'
    ],
    image: 'https://images.unsplash.com/photo-1635553122864-f5e8876d57af?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHw0fHxmdWVsJTIwdGFua3N8ZW58MHx8fHwxNzY4MzgyMjIzfDA&ixlib=rb-4.1.0&q=85',
    gradient: 'from-blue-600/20 to-blue-400/20'
  },
  {
    id: 'petrol',
    icon: Fuel,
    title: 'Bulk Petrol Supply',
    subtitle: 'Unleaded 93 & 95 Octane',
    description: 'Premium unleaded petrol in both 93 and 95 octane grades for all your fuel requirements.',
    features: [
      'Unleaded 93 octane',
      'Unleaded 95 octane',
      'High performance',
      'Engine protection',
      'Competitive pricing'
    ],
    image: 'https://images.unsplash.com/photo-1694090709409-78b1175a54a8?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwdHJ1Y2tzfGVufDB8fHx8MTc2ODM4MjIzMHww&ixlib=rb-4.1.0&q=85',
    gradient: 'from-green-600/20 to-green-400/20'
  }
];

const targetMarkets = [
  'Diesel Depots',
  'Mining Operations',
  'Retailers',
  'Commercial Fleet',
  'Remote Farming Communities',
  'Industrial Generators'
];

export default function Services() {
  const heroRef = useRef(null);
  const servicesRef = useRef(null);
  const marketsRef = useRef(null);

  useEffect(() => {
    // Hero animation
    gsap.fromTo(
      '.services-hero',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
    );

    // Services animation
    const serviceCards = servicesRef.current?.querySelectorAll('.service-detail-card');
    if (serviceCards) {
      gsap.fromTo(
        serviceCards,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: servicesRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }

    // Markets animation
    const marketItems = marketsRef.current?.querySelectorAll('.market-item');
    if (marketItems) {
      gsap.fromTo(
        marketItems,
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.4,
          stagger: 0.1,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: marketsRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-20 sm:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1516199423456-1f1e91b06f25?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODl8MHwxfHNlYXJjaHwyfHxwZXRyb2xldW18ZW58MHx8fHwxNzY4MzgyMjE2fDA&ixlib=rb-4.1.0&q=85"
            alt="Services hero"
            className="w-full h-full object-cover"
          />
          {/* Dark overlay for both themes */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/70 to-black/60" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl services-hero">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white mb-6 leading-tight">
              Our Core Services
            </h1>
            <p className="text-lg sm:text-xl text-white/90 leading-relaxed">
              Quality petroleum products delivered with excellence and reliability
            </p>
          </div>
        </div>
      </section>

      {/* Services Detail Section */}
      <section ref={servicesRef} className="py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="space-y-16 sm:space-y-24">
            {services.map((service, index) => {
              const Icon = service.icon;
              const isEven = index % 2 === 0;

              return (
                <div
                  key={service.id}
                  className={`service-detail-card grid lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
                    isEven ? '' : 'lg:grid-flow-dense'
                  }`}
                >
                  {/* Image */}
                  <div className={isEven ? 'lg:order-1' : 'lg:order-2'}>
                    <div className="relative rounded-2xl overflow-hidden shadow-card border border-card-border group">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-[400px] object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-overlay opacity-30 group-hover:opacity-50 transition-opacity" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className={isEven ? 'lg:order-2' : 'lg:order-1'}>
                    <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${service.gradient} rounded-xl mb-6`}>
                      <Icon className="w-8 h-8 text-primary" />
                    </div>

                    <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-2">
                      {service.title}
                    </h2>
                    <p className="text-lg text-primary font-semibold mb-4">
                      {service.subtitle}
                    </p>
                    <p className="text-base text-muted-foreground mb-6 leading-relaxed">
                      {service.description}
                    </p>

                    {/* Features */}
                    <div className="space-y-3 mb-8">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                          <span className="text-sm sm:text-base text-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* CTA */}
                    <Link to="/contact">
                      <Button className="bg-gradient-primary hover:shadow-glow transition-all duration-300 group">
                        Request Quote
                        <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Target Markets Section */}
      <section ref={marketsRef} className="py-16 sm:py-24 bg-secondary">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <div className="text-center mb-12 sm:mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-xl mb-6">
              <TrendingUp className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4">
              Industries We Serve
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              Providing reliable fuel solutions across diverse sectors
            </p>
          </div>

          {/* Markets Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 max-w-4xl mx-auto">
            {targetMarkets.map((market, index) => (
              <div
                key={index}
                className="market-item bg-card border border-card-border rounded-xl p-6 flex items-center justify-center text-center hover:border-primary/50 hover:shadow-glow transition-all duration-300 group cursor-pointer"
              >
                <div className="flex flex-col items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
                  <span className="text-sm sm:text-base font-semibold text-foreground">{market}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-primary/10 border border-primary/30 rounded-2xl p-8 sm:p-12 text-center">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-4">
              Need a Custom Solution?
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Our team is ready to discuss your specific petroleum supply requirements
            </p>
            <Link to="/contact">
              <Button size="lg" className="bg-gradient-primary hover:shadow-glow transition-all duration-300">
                Contact Us Today
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}