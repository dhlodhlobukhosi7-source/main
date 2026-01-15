import { useEffect, useRef } from 'react';
import { HeroSlider } from '../components/HeroSlider';
import { StatsSection } from '../components/StatsSection';
import { IndustryCarousel } from '../components/IndustryCarousel';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { ServiceScroller } from '../components/ServiceScroller';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Droplet, Flame, Fuel, Target, Shield, Zap, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: Flame,
    title: 'Bulk Diesel',
    description: 'High quality Diesel 50ppm with low sulphur content',
    link: '/services/diesel',
    gradient: 'from-orange-600/20 to-orange-400/20'
  },
  {
    icon: Droplet,
    title: 'Bulk Paraffin',
    description: 'Sasol quality illuminating paraffin',
    link: '/services/paraffin',
    gradient: 'from-blue-600/20 to-blue-400/20'
  },
  {
    icon: Fuel,
    title: 'Bulk Petrol',
    description: 'Unleaded 93 & 95 octane fuel',
    link: '/services/petrol',
    gradient: 'from-green-600/20 to-green-400/20'
  }
];

const values = [
  {
    icon: Shield,
    title: 'Honesty & Integrity',
    description: 'We uphold the highest standards in all our engagements'
  },
  {
    icon: Target,
    title: 'Sustainable Practices',
    description: 'Building a responsible and eco-conscious business'
  },
  {
    icon: Zap,
    title: 'Innovation',
    description: 'Meeting client needs with creative solutions'
  }
];

const targets = [
  'Diesel Depots',
  'Mining Operations',
  'Retailers',
  'Commercial Fleet',
  'Farming Communities',
  'Industrial Generators'
];

export default function Home() {
  const servicesRef = useRef(null);
  const valuesRef = useRef(null);
  const targetsRef = useRef(null);

  useEffect(() => {
    // Animate services
    const serviceCards = servicesRef.current?.querySelectorAll('.service-card');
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

    // Animate values
    const valueCards = valuesRef.current?.querySelectorAll('.value-card');
    if (valueCards) {
      gsap.fromTo(
        valueCards,
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: valuesRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }

    // Animate targets
    const targetItems = targetsRef.current?.querySelectorAll('.target-item');
    if (targetItems) {
      gsap.fromTo(
        targetItems,
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.4,
          stagger: 0.1,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: targetsRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }
  }, []);

  return (
    <div>
      {/* Hero Slider */}
      <HeroSlider />

      {/* Stats Section */}
      <StatsSection />

      {/* About Preview Section */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground mb-6">
                Leading Petroleum Supplier in South Africa
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground mb-6 leading-relaxed">
                IMPERIUS PETROLIUM is an independent supplier and distributor of bulk petroleum products in South Africa. We leverage our vast experience and an extensive network of industry players in building a sustainable business model that meets the needs and expectations of stakeholders.
              </p>
              <p className="text-base sm:text-lg text-foreground mb-8 font-semibold">
                Our vision is to become a leading and trusted brand in the petroleum supply chain in South Africa and beyond.
              </p>
              <Link to="/about">
                <Button size="lg" className="bg-gradient-primary hover:shadow-glow transition-all duration-300 group">
                  Learn More About Us
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>

            {/* Image */}
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
              <div className="relative rounded-2xl overflow-hidden shadow-card border border-card-border">
                <img
                  src="https://images.unsplash.com/photo-1516199423456-1f1e91b06f25?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODl8MHwxfHNlYXJjaHwyfHxwZXRyb2xldW18ZW58MHx8fHwxNzY4MzgyMjE2fDA&ixlib=rb-4.1.0&q=85"
                  alt="Petroleum operations"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section ref={servicesRef} className="py-16 sm:py-24 bg-secondary">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4">
              Our Core Services
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              Quality petroleum products delivered with excellence
            </p>
          </div>

          {/* Service Cards */}
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Link key={index} to={service.link}>
                  <div className="service-card group h-full bg-card border border-card-border rounded-xl p-8 hover:shadow-glow transition-all duration-300 hover:scale-105 hover:border-primary/50 cursor-pointer">
                    {/* Icon */}
                    <div className="mb-6">
                      <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${service.gradient} rounded-xl group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className="w-8 h-8 text-primary" />
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl sm:text-2xl font-display font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm sm:text-base text-muted-foreground mb-6 leading-relaxed">
                      {service.description}
                    </p>

                    {/* Learn More Link */}
                    <div className="flex items-center text-primary font-semibold group-hover:gap-2 transition-all">
                      Learn More
                      <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <Link to="/services">
              <Button size="lg" variant="outline" className="border-primary/50 text-foreground hover:bg-primary/10 hover:border-primary transition-all duration-300">
                View All Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section ref={valuesRef} className="py-16 sm:py-24">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4">
              Our Values
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          {/* Values Grid */}
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div key={index} className="value-card bg-card border border-card-border rounded-xl p-8">
                  <div className="mb-6">
                    <Icon className="w-12 h-12 text-primary" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-display font-bold text-foreground mb-3">
                    {value.title}
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Target Market Section */}
      <section ref={targetsRef} className="py-16 sm:py-24 bg-secondary">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4">
              Who We Serve
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              Providing fuel solutions across diverse industries
            </p>
          </div>

          {/* Target Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 max-w-4xl mx-auto">
            {targets.map((target, index) => (
              <div
                key={index}
                className="target-item bg-card border border-card-border rounded-lg p-6 flex items-center justify-center text-center hover:border-primary/50 hover:shadow-glow transition-all duration-300 group cursor-pointer"
              >
                <div className="flex flex-col items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
                  <span className="text-sm sm:text-base font-semibold text-foreground">{target}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-primary opacity-10" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground mb-6">
              Ready to Power Your Operations?
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground mb-8">
              Get in touch with us today for a competitive quote on bulk petroleum products
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" className="bg-gradient-primary hover:shadow-glow transition-all duration-300 text-base sm:text-lg px-8 w-full sm:w-auto">
                  Get Quote
                </Button>
              </Link>
              <Link to="/services">
                <Button size="lg" variant="outline" className="border-primary/50 text-foreground hover:bg-primary/10 hover:border-primary transition-all duration-300 text-base sm:text-lg px-8 w-full sm:w-auto">
                  View Services
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}