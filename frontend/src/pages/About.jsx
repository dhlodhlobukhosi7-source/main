import { useEffect, useRef } from 'react';
import { Target, Eye, Award, CheckCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const values = [
  {
    icon: CheckCircle,
    title: 'Honesty and Integrity',
    description: 'We maintain the highest ethical standards in all our business engagements and relationships.'
  },
  {
    icon: Award,
    title: 'Respect',
    description: 'We respect individual and property rights, treating all stakeholders with dignity and fairness.'
  },
  {
    icon: Target,
    title: 'Sustainable Business Practices',
    description: 'We are committed to building a sustainable business that benefits all stakeholders and the environment.'
  },
  {
    icon: CheckCircle,
    title: 'Innovation',
    description: 'We continuously innovate to meet and exceed client needs with creative solutions.'
  },
  {
    icon: Award,
    title: 'Ownership and Accountability',
    description: 'We take full responsibility for our actions and interactions with all stakeholders.'
  }
];

export default function About() {
  const heroRef = useRef(null);
  const contentRef = useRef(null);
  const valuesRef = useRef(null);

  useEffect(() => {
    // Hero animation
    gsap.fromTo(
      '.about-hero',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
    );

    // Content animation
    const contentCards = contentRef.current?.querySelectorAll('.content-card');
    if (contentCards) {
      gsap.fromTo(
        contentCards,
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          stagger: 0.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: contentRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }

    // Values animation
    const valueCards = valuesRef.current?.querySelectorAll('.value-card');
    if (valueCards) {
      gsap.fromTo(
        valueCards,
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.5,
          stagger: 0.15,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: valuesRef.current,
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
            src="https://images.unsplash.com/photo-1635553122864-f5e8876d57af?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHw0fHxmdWVsJTIwdGFua3N8ZW58MHx8fHwxNzY4MzgyMjIzfDA&ixlib=rb-4.1.0&q=85"
            alt="About hero"
            className="w-full h-full object-cover"
          />
          {/* Dark overlay for both themes */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/70 to-black/60" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl about-hero">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white mb-6 leading-tight">
              About Imperius Petrolium
            </h1>
            <p className="text-lg sm:text-xl text-white/90 leading-relaxed">
              Building a sustainable petroleum supply chain with integrity and excellence
            </p>
          </div>
        </div>
      </section>

      {/* About Content */}
      <section ref={contentRef} className="py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Who We Are */}
            <div className="content-card">
              <div className="bg-card border border-card-border rounded-xl p-8">
                <div className="mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-xl">
                    <Award className="w-8 h-8 text-primary" />
                  </div>
                </div>
                <h2 className="text-2xl sm:text-3xl font-display font-bold text-foreground mb-4">
                  Who We Are
                </h2>
                <p className="text-base text-muted-foreground leading-relaxed mb-4">
                  IMPERIUS PETROLIUM is an independent supplier and distributor of bulk petroleum products in South Africa. We leverage our vast experience and an extensive network of industry players in building a sustainable business model that meets the needs and expectations of stakeholders.
                </p>
                <p className="text-base text-muted-foreground leading-relaxed">
                  Our commitment to quality and reliability has made us a trusted partner for businesses across various industries, from mining operations to commercial fleets.
                </p>
              </div>
            </div>

            {/* Vision */}
            <div className="content-card">
              <div className="bg-card border border-card-border rounded-xl p-8">
                <div className="mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-xl">
                    <Eye className="w-8 h-8 text-primary" />
                  </div>
                </div>
                <h2 className="text-2xl sm:text-3xl font-display font-bold text-foreground mb-4">
                  Our Vision
                </h2>
                <p className="text-base text-muted-foreground leading-relaxed mb-6">
                  To become a leading and trusted brand in the petroleum supply chain in South Africa and beyond.
                </p>
                <div className="mt-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-xl">
                    <Target className="w-8 h-8 text-primary" />
                  </div>
                </div>
                <h2 className="text-2xl sm:text-3xl font-display font-bold text-foreground mb-4 mt-6">
                  Our Mission
                </h2>
                <p className="text-base text-muted-foreground leading-relaxed">
                  To supply quality petroleum products in a cost effective manner tailored to suit stakeholder needs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section ref={valuesRef} className="py-16 sm:py-24 bg-secondary">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4">
              Our Core Values
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that define who we are and how we operate
            </p>
          </div>

          {/* Values Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="value-card bg-card border border-card-border rounded-xl p-6 hover:border-primary/50 hover:shadow-glow transition-all duration-300"
                >
                  <div className="mb-4">
                    <Icon className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-display font-bold text-foreground mb-3">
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

      {/* CTA Section */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-primary/10 border border-primary/30 rounded-2xl p-8 sm:p-12 text-center">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-4">
              Partner With Us Today
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Experience the difference of working with a trusted petroleum supplier committed to your success
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" className="bg-gradient-primary hover:shadow-glow transition-all duration-300 w-full sm:w-auto">
                  Get in Touch
                </Button>
              </Link>
              <Link to="/services">
                <Button size="lg" variant="outline" className="border-primary/50 text-foreground hover:bg-primary/10 hover:border-primary transition-all duration-300 w-full sm:w-auto">
                  Our Services
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}