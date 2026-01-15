import { useEffect, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { CheckCircle } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

gsap.registerPlugin(ScrollTrigger);

const industries = [
  {
    name: 'Mining Operations',
    description: 'Powering heavy equipment and operations in South Africa\'s mining sector with reliable bulk diesel supply.',
    image: 'https://images.unsplash.com/photo-1689489608113-107f10b63d5e'
  },
  {
    name: 'Commercial Fleet',
    description: 'Keeping South Africa\'s logistics and transportation moving with quality fuel solutions.',
    image: 'https://images.unsplash.com/photo-1574757974346-45bae947d89a'
  },
  {
    name: 'Industrial Operations',
    description: 'Supporting refineries, manufacturing plants, and industrial facilities with consistent petroleum supply.',
    image: 'https://images.unsplash.com/photo-1516937941344-00b4e0337589'
  },
  {
    name: 'Diesel Depots',
    description: 'Partnering with fuel distributors and depot operators across South Africa.',
    image: 'https://images.unsplash.com/photo-1542274368-443d694d79aa'
  },
  {
    name: 'Farming Communities',
    description: 'Supporting agricultural operations with reliable diesel and paraffin for remote farming areas.',
    image: 'https://images.unsplash.com/photo-1615811361523-6bd03d7748e7'
  },
  {
    name: 'Retailers',
    description: 'Supplying quality petroleum products to retail fuel stations nationwide.',
    image: 'https://images.unsplash.com/photo-1524391697575-8ea102803604'
  }
];

export const IndustryCarousel = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (sectionRef.current) {
      gsap.fromTo(
        sectionRef.current.querySelector('.section-header'),
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }
  }, []);

  return (
    <section ref={sectionRef} className="py-16 sm:py-24 bg-secondary relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary rounded-full filter blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary rounded-full filter blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="section-header text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4">
            Industries We Serve
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            Providing reliable fuel solutions across South Africa's key industries
          </p>
        </div>

        {/* Industry Carousel */}
        <div className="relative">
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={30}
            slidesPerView={1}
            speed={800}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              bulletClass: 'swiper-pagination-bullet !bg-muted-foreground',
              bulletActiveClass: 'swiper-pagination-bullet-active !bg-primary',
            }}
            navigation={true}
            loop={true}
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 30,
              },
            }}
            className="industry-carousel pb-12"
          >
            {industries.map((industry, index) => (
              <SwiperSlide key={index}>
                <div className="group bg-card border border-card-border rounded-xl overflow-hidden hover:shadow-glow transition-all duration-300 h-full">
                  {/* Image */}
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={industry.image}
                      alt={industry.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-overlay opacity-40 group-hover:opacity-60 transition-opacity" />
                    <div className="absolute top-4 right-4">
                      <div className="bg-primary/90 backdrop-blur-sm p-2 rounded-lg">
                        <CheckCircle className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-display font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                      {industry.name}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {industry.description}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Swiper Styles */}
          <style jsx>{`
            .industry-carousel :global(.swiper-pagination) {
              bottom: 0;
            }
            
            .industry-carousel :global(.swiper-pagination-bullet) {
              width: 10px;
              height: 10px;
              margin: 0 5px;
            }
            
            .industry-carousel :global(.swiper-button-next),
            .industry-carousel :global(.swiper-button-prev) {
              color: hsl(var(--primary));
              background: hsl(var(--card));
              width: 45px;
              height: 45px;
              border-radius: 50%;
              border: 1px solid hsl(var(--border));
              transition: all 0.3s ease;
            }
            
            .industry-carousel :global(.swiper-button-next):hover,
            .industry-carousel :global(.swiper-button-prev):hover {
              background: hsl(var(--primary));
              color: white;
              border-color: hsl(var(--primary));
              box-shadow: 0 0 20px hsl(var(--primary) / 0.4);
            }
            
            .industry-carousel :global(.swiper-button-next::after),
            .industry-carousel :global(.swiper-button-prev::after) {
              font-size: 18px;
            }
            
            @media (max-width: 768px) {
              .industry-carousel :global(.swiper-button-next),
              .industry-carousel :global(.swiper-button-prev) {
                width: 35px;
                height: 35px;
              }
              
              .industry-carousel :global(.swiper-button-next::after),
              .industry-carousel :global(.swiper-button-prev::after) {
                font-size: 14px;
              }
            }
          `}</style>
        </div>
      </div>
    </section>
  );
};