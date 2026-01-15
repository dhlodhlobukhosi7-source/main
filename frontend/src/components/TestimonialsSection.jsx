import { useEffect, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { Quote } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import 'swiper/css';
import 'swiper/css/pagination';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: 'Thabo Mokwena',
    position: 'Operations Manager',
    company: 'Johannesburg Mining Corp',
    location: 'Johannesburg, Gauteng',
    quote: 'Imperius Petrolium has been our trusted fuel supplier for over 3 years. Their reliability and quality service keep our mining operations running smoothly 24/7.',
    avatar: 'https://ui-avatars.com/api/?name=Thabo+Mokwena&background=cc5500&color=fff&size=100'
  },
  {
    name: 'Nomvula Dlamini',
    position: 'Fleet Manager',
    company: 'Cape Transport Solutions',
    location: 'Cape Town, Western Cape',
    quote: 'Outstanding service and competitive pricing. Our entire fleet depends on their quality diesel. They understand the logistics industry and always deliver on time.',
    avatar: 'https://ui-avatars.com/api/?name=Nomvula+Dlamini&background=cc5500&color=fff&size=100'
  },
  {
    name: 'Johan van der Merwe',
    position: 'Farm Owner',
    company: 'Van der Merwe Farms',
    location: 'Bloemfontein, Free State',
    quote: 'As a remote farming operation, reliable fuel supply is critical. Imperius delivers quality diesel and paraffin consistently, even to our rural location.',
    avatar: 'https://ui-avatars.com/api/?name=Johan+vanderMerwe&background=cc5500&color=fff&size=100'
  },
  {
    name: 'Zanele Nkosi',
    position: 'General Manager',
    company: 'Durban Fuel Depot',
    location: 'Durban, KwaZulu-Natal',
    quote: 'Professional partnership built on trust and quality. Their bulk petroleum products meet all our standards, and their customer service is exceptional.',
    avatar: 'https://ui-avatars.com/api/?name=Zanele+Nkosi&background=cc5500&color=fff&size=100'
  },
  {
    name: 'Pieter Botha',
    position: 'Maintenance Director',
    company: 'Eastern Cape Industrial',
    location: 'Port Elizabeth, Eastern Cape',
    quote: 'The low sulphur diesel from Imperius has improved our equipment performance and reduced maintenance costs. Highly recommend their services.',
    avatar: 'https://ui-avatars.com/api/?name=Pieter+Botha&background=cc5500&color=fff&size=100'
  },
  {
    name: 'Lerato Mthembu',
    position: 'Operations Coordinator',
    company: 'Pretoria Logistics Group',
    location: 'Pretoria, Gauteng',
    quote: 'Imperius Petrolium understands our business needs. Their flexible delivery schedules and quality products make them our preferred supplier.',
    avatar: 'https://ui-avatars.com/api/?name=Lerato+Mthembu&background=cc5500&color=fff&size=100'
  }
];

export const TestimonialsSection = () => {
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
    <section ref={sectionRef} className="py-16 sm:py-24 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary rounded-full filter blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary rounded-full filter blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="section-header text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4">
            What Our Clients Say
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            Trusted by businesses across South Africa
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="max-w-7xl mx-auto">
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={20}
            slidesPerView={1}
            speed={800}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              bulletClass: 'swiper-pagination-bullet !bg-muted-foreground',
              bulletActiveClass: 'swiper-pagination-bullet-active !bg-primary',
            }}
            loop={true}
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 20,
              },
              1280: {
                slidesPerView: 4,
                spaceBetween: 20,
              },
            }}
            className="testimonials-carousel pb-12"
          >
            {testimonials.map((testimonial, index) => (
              <SwiperSlide key={index}>
                <div className="bg-card border border-card-border rounded-xl p-6 hover:shadow-glow transition-all duration-300 h-full flex flex-col">
                  {/* Quote Icon */}
                  <div className="mb-4">
                    <Quote className="w-8 h-8 text-primary" />
                  </div>

                  {/* Quote Text */}
                  <p className="text-sm text-foreground leading-relaxed mb-6 flex-grow italic">
                    "{testimonial.quote}"
                  </p>

                  {/* Author Info */}
                  <div className="flex items-center gap-3 pt-4 border-t border-border">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-10 h-10 rounded-full border-2 border-primary flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <h4 className="text-sm font-display font-bold text-foreground truncate">
                        {testimonial.name}
                      </h4>
                      <p className="text-xs text-muted-foreground truncate">
                        {testimonial.position}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">
                        {testimonial.company}
                      </p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Swiper Styles */}
          <style jsx>{`
            .testimonials-carousel :global(.swiper-pagination) {
              bottom: 0;
            }
            
            .testimonials-carousel :global(.swiper-pagination-bullet) {
              width: 10px;
              height: 10px;
              margin: 0 5px;
            }
          `}</style>
        </div>
      </div>
    </section>
  );
};