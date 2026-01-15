import { useEffect, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination, Navigation } from 'swiper/modules';
import { Button } from './ui/button';
import { ArrowRight, Droplet } from 'lucide-react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1578356058390-f58c575337a2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODl8MHwxfHNlYXJjaHwxfHxwZXRyb2xldW18ZW58MHx8fHwxNzY4MzgyMjE2fDA&ixlib=rb-4.1.0&q=85',
    title: 'Leading Petroleum Supplier',
    subtitle: 'Quality bulk petroleum products across South Africa',
    cta: 'Our Services'
  },
  {
    image: 'https://images.unsplash.com/photo-1516199423456-1f1e91b06f25?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODl8MHwxfHNlYXJjaHwyfHxwZXRyb2xldW18ZW58MHx8fHwxNzY4MzgyMjE2fDA&ixlib=rb-4.1.0&q=85',
    title: 'Powering Industries',
    subtitle: 'Reliable fuel solutions for mining, transport & industrial operations',
    cta: 'Get Started'
  },
  {
    image: 'https://images.unsplash.com/photo-1635553122864-f5e8876d57af?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHw0fHxmdWVsJTIwdGFua3N8ZW58MHx8fHwxNzY4MzgyMjIzfDA&ixlib=rb-4.1.0&q=85',
    title: 'Trusted Distribution',
    subtitle: 'Efficient delivery & storage solutions for bulk petroleum products',
    cta: 'Learn More'
  },
  {
    image: 'https://images.unsplash.com/photo-1694090709409-78b1175a54a8?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwdHJ1Y2tzfGVufDB8fHx8MTc2ODM4MjIzMHww&ixlib=rb-4.1.0&q=85',
    title: 'On-Time Delivery',
    subtitle: 'Professional logistics ensuring your operations never stop',
    cta: 'Contact Us'
  }
];

export const HeroSlider = () => {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);

  const animateContent = () => {
    const tl = gsap.timeline();
    
    tl.fromTo(
      '.hero-title',
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
    )
    .fromTo(
      '.hero-subtitle',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
      '-=0.4'
    )
    .fromTo(
      '.hero-cta',
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.7)' },
      '-=0.3'
    );
  };

  return (
    <div className="relative h-screen">
      <Swiper
        modules={[Autoplay, EffectFade, Pagination, Navigation]}
        effect="fade"
        speed={1500}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
          bulletClass: 'swiper-pagination-bullet !bg-white/50',
          bulletActiveClass: 'swiper-pagination-bullet-active !bg-primary',
        }}
        navigation={true}
        loop={true}
        className="h-full hero-swiper"
        onSlideChange={animateContent}
        onInit={animateContent}
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative h-full w-full">
              {/* Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${slide.image})` }}
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/80 to-background/60" />
              
              {/* Content */}
              <div className="relative h-full container mx-auto px-4 flex items-center">
                <div className="max-w-3xl">
                  {/* Icon */}
                  <div className="mb-6 hero-cta">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/20 backdrop-blur-sm rounded-full border border-primary/30">
                      <Droplet className="w-8 h-8 text-primary" />
                    </div>
                  </div>
                  
                  {/* Title */}
                  <h1 className="hero-title text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-display font-bold text-foreground mb-4 sm:mb-6 leading-tight">
                    {slide.title}
                  </h1>
                  
                  {/* Subtitle */}
                  <p className="hero-subtitle text-lg sm:text-xl lg:text-2xl text-muted-foreground mb-8 sm:mb-10 max-w-2xl leading-relaxed">
                    {slide.subtitle}
                  </p>
                  
                  {/* CTA Buttons */}
                  <div className="hero-cta flex flex-col sm:flex-row gap-4">
                    <Link to="/services">
                      <Button
                        size="lg"
                        className="bg-gradient-primary hover:shadow-glow transition-all duration-300 text-base sm:text-lg px-8 group"
                      >
                        {slide.cta}
                        <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                    <Link to="/contact">
                      <Button
                        size="lg"
                        variant="outline"
                        className="border-primary/50 text-foreground hover:bg-primary/10 hover:border-primary transition-all duration-300 text-base sm:text-lg px-8"
                      >
                        Get Quote
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Swiper Styles */}
      <style jsx>{`
        .hero-swiper :global(.swiper-pagination) {
          bottom: 30px;
        }
        
        .hero-swiper :global(.swiper-pagination-bullet) {
          width: 12px;
          height: 12px;
          margin: 0 6px;
        }
        
        .hero-swiper :global(.swiper-button-next),
        .hero-swiper :global(.swiper-button-prev) {
          color: white;
          background: rgba(204, 85, 0, 0.3);
          backdrop-filter: blur(8px);
          width: 50px;
          height: 50px;
          border-radius: 50%;
          transition: all 0.3s ease;
        }
        
        .hero-swiper :global(.swiper-button-next):hover,
        .hero-swiper :global(.swiper-button-prev):hover {
          background: rgba(204, 85, 0, 0.6);
          transform: scale(1.1);
        }
        
        .hero-swiper :global(.swiper-button-next::after),
        .hero-swiper :global(.swiper-button-prev::after) {
          font-size: 20px;
        }
        
        @media (max-width: 768px) {
          .hero-swiper :global(.swiper-button-next),
          .hero-swiper :global(.swiper-button-prev) {
            width: 40px;
            height: 40px;
          }
          
          .hero-swiper :global(.swiper-button-next::after),
          .hero-swiper :global(.swiper-button-prev::after) {
            font-size: 16px;
          }
        }
      `}</style>
    </div>
  );
};