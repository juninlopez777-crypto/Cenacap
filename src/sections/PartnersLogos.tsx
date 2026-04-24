import { useScrollReveal } from '../hooks/useScrollReveal';
import { Building2, GraduationCap, School, BookOpen, Landmark, HeartHandshake } from 'lucide-react';

const partners = [
  { name: 'Ministerio de Educación', icon: Landmark },
  { name: 'INFOCAL Bolivia', icon: GraduationCap },
  { name: 'SENASAG', icon: Building2 },
  { name: 'Universidad Católica', icon: School },
  { name: 'Cámara de Comercio', icon: BookOpen },
  { name: 'Fundación ProEmpleo', icon: HeartHandshake },
];

export default function PartnersLogos() {
  const [ref, isVisible] = useScrollReveal<HTMLDivElement>();

  return (
    <section className="w-full bg-white py-14 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref}>
          <p
            className={`text-center text-xs sm:text-sm font-medium uppercase tracking-widest text-cenacap-text-secondary mb-8 transition-all duration-500 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Instituciones que confían en nosotros
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 lg:gap-16">
            {partners.map((partner, index) => {
              const Icon = partner.icon;
              return (
                <div
                  key={partner.name}
                  className={`flex flex-col items-center gap-2 group cursor-default transition-all duration-500 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                  style={{ transitionDelay: `${index * 0.1}s` }}
                >
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-cenacap-gray flex items-center justify-center group-hover:bg-cenacap-green/10 group-hover:scale-105 transition-all duration-300">
                    <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-cenacap-text-secondary group-hover:text-cenacap-green transition-colors duration-300" />
                  </div>
                  <span className="text-xs text-cenacap-text-secondary font-medium text-center max-w-[100px]">
                    {partner.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
