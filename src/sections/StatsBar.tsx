import { useScrollReveal, useCountUp } from '../hooks/useScrollReveal';
import { Calendar, Users, BookOpen, TrendingUp } from 'lucide-react';

const stats = [
  { icon: Calendar, value: 15, suffix: '+', label: 'Años de experiencia' },
  { icon: Users, value: 2500, suffix: '+', label: 'Estudiantes formados' },
  { icon: BookOpen, value: 30, suffix: '+', label: 'Cursos disponibles' },
  { icon: TrendingUp, value: 98, suffix: '%', label: 'Empleabilidad' },
];

function StatItem({ stat, index }: { stat: typeof stats[0]; index: number }) {
  const [ref, isVisible] = useScrollReveal<HTMLDivElement>({ threshold: 0.5 });
  const count = useCountUp(stat.value, 1500, isVisible);

  const Icon = stat.icon;

  return (
    <div
      ref={ref}
      className={`flex flex-col items-center text-center transition-all duration-600 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      <Icon className="w-6 h-6 text-cenacap-green mb-3" />
      <span className="font-display font-bold text-3xl sm:text-4xl text-cenacap-green">
        {count.toLocaleString('es-BO')}{stat.suffix}
      </span>
      <span className="mt-1 text-sm text-cenacap-text-secondary font-medium">
        {stat.label}
      </span>
    </div>
  );
}

export default function StatsBar() {
  return (
    <section className="w-full bg-cenacap-gray py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
          {stats.map((stat, index) => (
            <StatItem key={stat.label} stat={stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
