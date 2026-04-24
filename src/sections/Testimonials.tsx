import { useState, useEffect } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: 'Gracias a CENACAP pude especializarme en Mecánica Automotriz. Ahora trabajo en un taller reconocido de Cochabamba con un sueldo estable. La formación práctica fue clave para mi éxito.',
    name: 'Carlos Mendoza',
    career: 'Técnico en Mecánica Automotriz',
    image: '/images/testimonial-1.jpg',
  },
  {
    quote: 'Estudiar Sistemas Informáticos en CENACAP me abrió las puertas al mundo tecnológico. Los docentes son excelentes y los laboratorios están muy bien equipados.',
    name: 'Ana Patricia Flores',
    career: 'Técnica en Sistemas Informáticos',
    image: '/images/testimonial-2.jpg',
  },
  {
    quote: 'Como empresario, valoro mucho el nivel de preparación de los egresados de CENACAP. Hemos contratado a varios de sus técnicos y todos han demostrado gran profesionalismo.',
    name: 'Roberto Quispe',
    career: 'Director de Empresa Industrial',
    image: '/images/testimonial-3.jpg',
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [ref, isVisible] = useScrollReveal<HTMLDivElement>();

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const currentTestimonial = testimonials[activeIndex];

  return (
    <section className="w-full bg-white py-20 sm:py-24 lg:py-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="text-center mb-10 sm:mb-14">
          <h2
            className={`font-display font-bold text-3xl sm:text-4xl text-cenacap-dark transition-all duration-500 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Lo que dicen nuestros estudiantes
          </h2>
        </div>

        <div
          className={`relative transition-all duration-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{ transitionDelay: '0.2s' }}
        >
          {/* Testimonial Card */}
          <div className="text-center">
            <Quote className="w-10 h-10 text-cenacap-green mx-auto mb-6" />
            
            <div className="relative min-h-[120px] sm:min-h-[100px]">
              {testimonials.map((testimonial, index) => (
                <p
                  key={testimonial.name}
                  className={`font-display text-lg sm:text-xl text-cenacap-dark leading-relaxed italic transition-all duration-400 absolute inset-0 flex items-center justify-center ${
                    index === activeIndex
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-4 pointer-events-none'
                  }`}
                >
                  "{testimonial.quote}"
                </p>
              ))}
            </div>

            <div className="mt-8 flex flex-col items-center">
              <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-cenacap-green/20 mb-4">
                <img
                  src={currentTestimonial.image}
                  alt={currentTestimonial.name}
                  className="w-full h-full object-cover transition-opacity duration-400"
                />
              </div>
              <h4 className="font-display font-semibold text-cenacap-dark">
                {currentTestimonial.name}
              </h4>
              <p className="text-sm text-cenacap-text-secondary">
                {currentTestimonial.career}
              </p>
            </div>
          </div>

          {/* Navigation Dots */}
          <div className="flex items-center justify-center gap-3 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`rounded-full transition-all duration-300 ${
                  index === activeIndex
                    ? 'w-8 h-3 bg-cenacap-green'
                    : 'w-3 h-3 bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Ver testimonio ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
