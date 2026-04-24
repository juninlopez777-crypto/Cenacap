import { useScrollReveal } from '../hooks/useScrollReveal';
import { Briefcase, Wrench, Award, Clock } from 'lucide-react';

const benefits = [
  {
    icon: Briefcase,
    title: 'Empleabilidad Garantizada',
    description: 'Convenios con empresas líderes para prácticas profesionales e inserción laboral inmediata.',
  },
  {
    icon: Wrench,
    title: 'Formación 70% Práctica',
    description: 'Talleres equipados con tecnología de punta para aprender haciendo desde el primer día.',
  },
  {
    icon: Award,
    title: 'Certificación Oficial',
    description: 'Títulos reconocidos por el Ministerio de Educación de Bolivia y validados nacionalmente.',
  },
  {
    icon: Clock,
    title: 'Flexibilidad Horaria',
    description: 'Opciones de turno mañana, tarde y noche para que estudies sin dejar de trabajar.',
  },
];

export default function WhyChooseUs() {
  const [ref, isVisible] = useScrollReveal<HTMLDivElement>();

  return (
    <section className="w-full bg-cenacap-green py-20 sm:py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="text-center mb-12 sm:mb-16">
          <p
            className={`text-xs font-medium uppercase tracking-widest text-white/80 mb-3 transition-all duration-500 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            ¿POR QUÉ CENACAP?
          </p>
          <h2
            className={`font-display font-bold text-3xl sm:text-4xl text-white mb-4 transition-all duration-500 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ transitionDelay: '0.1s' }}
          >
            Tu éxito profesional comienza aquí
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.title}
                className={`bg-white rounded-xl p-6 sm:p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-card-hover ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
                style={{ transitionDelay: `${0.12 * index}s` }}
              >
                <div className="w-12 h-12 rounded-lg bg-cenacap-green/10 flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6 text-cenacap-green" />
                </div>
                <h3 className="font-display font-semibold text-lg text-cenacap-dark mb-3">
                  {benefit.title}
                </h3>
                <p className="text-sm text-cenacap-text-secondary leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
