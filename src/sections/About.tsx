import { useScrollReveal } from '../hooks/useScrollReveal';
import { Target, Eye, Wrench, BookOpen } from 'lucide-react';

export default function About() {
  const [ref, isVisible] = useScrollReveal<HTMLDivElement>();

  return (
    <section id="nosotros" className="w-full bg-cenacap-gray py-20 sm:py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Image */}
          <div
            className={`relative transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-card">
              <img
                src="/images/about-main.jpg"
                alt="Estudiantes CENACAP en taller práctico"
                className="w-full h-[400px] sm:h-[480px] object-cover"
                loading="lazy"
              />
            </div>
            {/* Floating stat card */}
            <div className="absolute -bottom-6 -right-2 sm:right-6 bg-white rounded-xl shadow-card-hover p-4 sm:p-5 border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-cenacap-green/10 flex items-center justify-center">
                  <Wrench className="w-5 h-5 sm:w-6 sm:h-6 text-cenacap-green" />
                </div>
                <div>
                  <p className="font-display font-bold text-xl sm:text-2xl text-cenacap-green">70%</p>
                  <p className="text-xs sm:text-sm text-cenacap-text-secondary">Práctica</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div>
            <p
              className={`text-xs font-medium uppercase tracking-widest text-cenacap-green mb-3 transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: '0.1s' }}
            >
              SOBRE NOSOTROS
            </p>
            <h2
              className={`font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-cenacap-dark mb-5 transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: '0.15s' }}
            >
              Formando técnicos profesionales desde 2009
            </h2>
            <p
              className={`text-cenacap-text-secondary leading-relaxed mb-6 transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: '0.2s' }}
            >
              CENACAP es un instituto de formación técnica en Cochabamba, Bolivia, dedicado a brindar 
              educación de calidad con enfoque práctico. Nuestro modelo pedagógico combina el 70% de 
              práctica con el 30% de teoría, asegurando que nuestros egresados estén listos para 
              enfrentar los desafíos del mercado laboral desde el primer día.
            </p>
            <p
              className={`text-cenacap-text-secondary leading-relaxed mb-8 transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: '0.25s' }}
            >
              Contamos con talleres equipados, docentes expertos y convenios con empresas líderes 
              para garantizar la empleabilidad de nuestros estudiantes.
            </p>

            {/* Mission / Vision Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
              <div
                className={`flex gap-4 transition-all duration-500 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
                style={{ transitionDelay: '0.3s' }}
              >
                <div className="w-10 h-10 rounded-lg bg-cenacap-green/10 flex items-center justify-center flex-shrink-0">
                  <Target className="w-5 h-5 text-cenacap-green" />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-cenacap-dark mb-1">Misión</h4>
                  <p className="text-sm text-cenacap-text-secondary leading-relaxed">
                    Formar técnicos competentes con habilidades prácticas para el desarrollo productivo del país.
                  </p>
                </div>
              </div>
              <div
                className={`flex gap-4 transition-all duration-500 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
                style={{ transitionDelay: '0.35s' }}
              >
                <div className="w-10 h-10 rounded-lg bg-cenacap-green/10 flex items-center justify-center flex-shrink-0">
                  <Eye className="w-5 h-5 text-cenacap-green" />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-cenacap-dark mb-1">Visión</h4>
                  <p className="text-sm text-cenacap-text-secondary leading-relaxed">
                    Ser el instituto técnico de referencia en Bolivia, reconocido por la excelencia educativa.
                  </p>
                </div>
              </div>
            </div>

            <a
              href="#cursos"
              onClick={(e) => {
                e.preventDefault();
                const element = document.querySelector('#cursos');
                if (element) {
                  const offset = 72;
                  const elementPosition = element.getBoundingClientRect().top;
                  const offsetPosition = elementPosition + window.scrollY - offset;
                  window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
                }
              }}
              className={`inline-flex items-center px-6 py-3 bg-cenacap-green text-white font-medium rounded-lg hover:bg-cenacap-green-dark transition-all duration-300 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: '0.4s' }}
            >
              <BookOpen className="w-4 h-4 mr-2" />
              Conoce más sobre CENACAP
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
