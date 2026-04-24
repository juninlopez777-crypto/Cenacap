import { useScrollReveal } from '../hooks/useScrollReveal';
import { Clock, Monitor, ArrowRight, Award } from 'lucide-react';

const featuredCourses = [
  {
    image: '/images/course-mecanica.jpg',
    category: 'Técnico Superior',
    name: 'Mecánica Automotriz',
    duration: '2 años',
    modality: 'Presencial',
    description: 'Especialízate en el diagnóstico y reparación de vehículos con tecnología de vanguardia.',
  },
  {
    image: '/images/course-sistemas.jpg',
    category: 'Técnico Medio',
    name: 'Sistemas Informáticos',
    duration: '1.5 años',
    modality: 'Presencial / Virtual',
    description: 'Desarrolla habilidades en programación, redes y soporte técnico informático.',
  },
  {
    image: '/images/course-gastronomia.jpg',
    category: 'Técnico Superior',
    name: 'Gastronomía y Alta Cocina',
    duration: '2 años',
    modality: 'Presencial',
    description: 'Transforma tu pasión por la cocina en una profesión con sabor a éxito.',
  },
];

export default function FeaturedCourses() {
  const [ref, isVisible] = useScrollReveal<HTMLDivElement>();

  return (
    <section className="w-full bg-white py-20 sm:py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="text-center mb-12 sm:mb-16">
          <p
            className={`text-xs font-medium uppercase tracking-widest text-cenacap-green mb-3 transition-all duration-500 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            NUESTRA OFERTA
          </p>
          <h2
            className={`font-display font-bold text-3xl sm:text-4xl text-cenacap-dark mb-4 transition-all duration-500 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ transitionDelay: '0.1s' }}
          >
            Cursos Destacados
          </h2>
          <p
            className={`text-cenacap-text-secondary max-w-xl mx-auto transition-all duration-500 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ transitionDelay: '0.2s' }}
          >
            Formación técnica diseñada para el mundo laboral actual
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {featuredCourses.map((course, index) => (
            <div
              key={course.name}
              className={`group bg-white border border-gray-200 rounded-xl overflow-hidden hover:-translate-y-1 hover:shadow-card-hover transition-all duration-300 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${0.15 + index * 0.1}s` }}
            >
              <div className="relative h-48 sm:h-52 overflow-hidden">
                <img
                  src={course.image}
                  alt={course.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3">
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-cenacap-green/90 backdrop-blur-sm text-white text-xs font-medium rounded-full">
                    <Award className="w-3 h-3" />
                    {course.category}
                  </span>
                </div>
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="font-display font-semibold text-lg text-cenacap-dark mb-3">
                  {course.name}
                </h3>
                <div className="flex items-center gap-3 mb-3">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                    <Clock className="w-3 h-3" />
                    {course.duration}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                    <Monitor className="w-3 h-3" />
                    {course.modality}
                  </span>
                </div>
                <p className="text-sm text-cenacap-text-secondary leading-relaxed mb-4 line-clamp-2">
                  {course.description}
                </p>
                <a
                  href="#cursos"
                  className="inline-flex items-center gap-1 text-sm font-medium text-cenacap-green hover:underline"
                >
                  Más información
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
