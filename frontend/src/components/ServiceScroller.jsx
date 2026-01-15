import { useEffect, useRef } from 'react';
import { Flame, Droplet, Fuel, Truck, Shield, Zap } from 'lucide-react';

const services = [
  { icon: Flame, text: 'Low Sulphur Diesel 50ppm' },
  { icon: Droplet, text: 'Sasol Quality Paraffin' },
  { icon: Fuel, text: 'Unleaded Petrol 93 & 95' },
  { icon: Truck, text: 'Reliable Bulk Delivery' },
  { icon: Shield, text: 'Quality Guaranteed' },
  { icon: Zap, text: '24/7 Supply Chain' },
  { icon: Flame, text: 'Industrial Grade Fuel' },
  { icon: Droplet, text: 'Mining Operations Supply' },
  { icon: Fuel, text: 'Commercial Fleet Solutions' },
  { icon: Truck, text: 'Remote Area Delivery' },
  { icon: Shield, text: 'ISO Certified Products' },
  { icon: Zap, text: 'Competitive Pricing' },
];

export const ServiceScroller = () => {
  const scrollRef = useRef(null);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    // Duplicate the content for seamless loop
    const scrollContent = scrollContainer.querySelector('.scroll-content');
    const clone = scrollContent.cloneNode(true);
    scrollContainer.appendChild(clone);

    let scrollAmount = 0;
    const scrollSpeed = 0.5;

    const animate = () => {
      scrollAmount += scrollSpeed;
      
      // Reset when first set of items is completely scrolled
      if (scrollAmount >= scrollContent.offsetWidth) {
        scrollAmount = 0;
      }
      
      scrollContainer.style.transform = `translateX(-${scrollAmount}px)`;
      requestAnimationFrame(animate);
    };

    const animationId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <section className="py-12 bg-gradient-primary relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary to-primary/90" />
      
      <div className="relative z-10 overflow-hidden">
        <div ref={scrollRef} className="flex" style={{ willChange: 'transform' }}>
          <div className="scroll-content flex items-center gap-8 px-4">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 whitespace-nowrap border border-white/20 hover:bg-white/20 transition-all duration-300"
                >
                  <Icon className="w-5 h-5 text-white flex-shrink-0" />
                  <span className="text-sm sm:text-base font-semibold text-white">
                    {service.text}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-primary to-transparent z-20" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-primary to-transparent z-20" />
    </section>
  );
};