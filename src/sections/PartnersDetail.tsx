import { useScrollReveal } from '../hooks/useScrollReveal';
import { Landmark, GraduationCap, Building2, School, BookOpen, HeartHandshake } from 'lucide-react';

const partnersDetail = [
  {
    name: 'Ministerio de Educación de Bolivia',
    icon: Landmark,
    description: 'Ente rector de la educación en Bolivia que avala y supervisa nuestros programas académicos para garantizar calidad.',
  },
  {
    name: 'INFOCAL Bolivia',
    icon: GraduationCap,
    description: 'Instituto tecnológico líder con más de 30 años de experiencia en formación técnica profesional a nivel nacional.',
  },
  {
    name: 'SENASAG',
    icon: Building2,
    description: 'Servicio Nacional de Sanidad Agropecuaria e Inocuidad Alimentaria, colabora en programas de capacitación agroindustrial.',
  },
  {
    name: 'Universidad Católica Boliviana',
    icon: School,
    description: 'Convenio de articulación que permite la continuidad de estudios hacia carreras de grado universitario.',
  },
  {
    name: 'Cámara de Comercio de Cochabamba',
    icon: BookOpen,
    description: 'Alianza estratégica para conectar a nuestros egresados con oportunidades laborales en el sector productivo.',
  },
  {
    name: 'Fundación ProEmpleo',
    icon: HeartHandshake,
    description: 'Organización que apoya la inserción laboral de jóvenes técnicos a través de ferias de empleo y capacitaciones.',
  },
];

export default function PartnersDetail() {
  const [ref, isVisible] = useScrollReveal<HTMLDivElement>();

  return (
    <section id="aliados" className="w-full bg-cenacap-gray py-20 sm:py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="text-center mb-12 sm:mb-16">
          <p
            className={`text-xs font-medium uppercase tracking-widest text-cenacap-green mb-3 transition-all duration-500 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            ALIANZAS ESTRATÉGICAS
          </p>
          <h2
            className={`font-display font-bold text-3xl sm:text-4xl text-cenacap-dark transition-all duration-500 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ transitionDelay: '0.1s' }}
          >
            Trabajamos junto a instituciones líderes
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {partnersDetail.map((partner, index) => {
            const Icon = partner.icon;
            return (
              <div
                key={partner.name}
                className={`bg-white rounded-xl p-6 sm:p-8 text-center border border-gray-100 hover:shadow-card transition-all duration-500 ${
                  isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                }`}
                style={{ transitionDelay: `${0.1 * index}s` }}
              >
                <div className="w-16 h-16 rounded-xl bg-cenacap-gray flex items-center justify-center mx-auto mb-5">
                  <Icon className="w-8 h-8 text-cenacap-green" />
                </div>
                <h3 className="font-display font-semibold text-lg text-cenacap-dark mb-3">
                  {partner.name}
                </h3>
                <p className="text-sm text-cenacap-text-secondary leading-relaxed">
                  {partner.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
