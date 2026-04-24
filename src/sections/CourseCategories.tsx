import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Clock, Monitor, ArrowRight, Award } from 'lucide-react';

const courseCategories = {
  medio: [
    {
      image: '/images/course-mecanica.jpg',
      name: 'Mecánica Automotriz',
      duration: '1.5 años',
      modality: 'Presencial',
      description: 'Diagnóstico y reparación de vehículos livianos con tecnología moderna.',
    },
    {
      image: '/images/course-electricidad.jpg',
      name: 'Electricidad Industrial',
      duration: '1.5 años',
      modality: 'Presencial',
      description: 'Instalación y mantenimiento de sistemas eléctricos industriales.',
    },
    {
      image: '/images/course-sistemas.jpg',
      name: 'Sistemas Informáticos',
      duration: '1.5 años',
      modality: 'Presencial / Virtual',
      description: 'Programación, redes y soporte técnico de sistemas computacionales.',
    },
    {
      image: '/images/course-construccion.jpg',
      name: 'Construcción Civil',
      duration: '1.5 años',
      modality: 'Presencial',
      description: 'Técnicas de construcción, planificación y supervisión de obras.',
    },
    {
      image: '/images/course-gastronomia.jpg',
      name: 'Gastronomía',
      duration: '1.5 años',
      modality: 'Presencial',
      description: 'Preparación culinaria nacional e internacional con técnicas modernas.',
    },
    {
      image: '/images/course-enfermeria.jpg',
      name: 'Enfermería Técnica',
      duration: '1.5 años',
      modality: 'Presencial',
      description: 'Cuidados de salud básicos y apoyo en servicios médicos.',
    },
  ],
  superior: [
    {
      image: '/images/course-mecanica.jpg',
      name: 'Mecánica Automotriz Avanzada',
      duration: '2 años',
      modality: 'Presencial',
      description: 'Especialización en vehículos a gasolina, diésel y sistemas electrónicos.',
    },
    {
      image: '/images/course-sistemas.jpg',
      name: 'Redes y Telecomunicaciones',
      duration: '2 años',
      modality: 'Presencial / Virtual',
      description: 'Diseño e implementación de infraestructura de red empresarial.',
    },
    {
      image: '/images/course-electricidad.jpg',
      name: 'Electromecánica Industrial',
      duration: '2 años',
      modality: 'Presencial',
      description: 'Automatización, control y mantenimiento de maquinaria industrial.',
    },
    {
      image: '/images/course-gastronomia.jpg',
      name: 'Alta Cocina y Gestión',
      duration: '2 años',
      modality: 'Presencial',
      description: 'Arte culinario avanzado con administración de restaurantes.',
    },
    {
      image: '/images/course-enfermeria.jpg',
      name: 'Enfermería y Cuidados Intensivos',
      duration: '2 años',
      modality: 'Presencial',
      description: 'Atención especializada en cuidados críticos y emergencias.',
    },
    {
      image: '/images/course-construccion.jpg',
      name: 'Dibujo Técnico y Obras',
      duration: '2 años',
      modality: 'Presencial',
      description: 'Planificación arquitectónica con software CAD y BIM.',
    },
  ],
  cortos: [
    {
      image: '/images/course-gastronomia.jpg',
      name: 'Repostería y Panadería',
      duration: '3 meses',
      modality: 'Presencial',
      description: 'Elaboración de panes, pasteles y postres nacionales e internacionales.',
    },
    {
      image: '/images/course-sistemas.jpg',
      name: 'Diseño Gráfico Digital',
      duration: '4 meses',
      modality: 'Presencial / Virtual',
      description: 'Creación de contenido visual con Adobe Creative Suite.',
    },
    {
      image: '/images/course-electricidad.jpg',
      name: 'Instalaciones Eléctricas Domiciliarias',
      duration: '2 meses',
      modality: 'Presencial',
      description: 'Cableado, instalación de tableros y normas de seguridad eléctrica.',
    },
    {
      image: '/images/course-mecanica.jpg',
      name: 'Soldadura Industrial',
      duration: '3 meses',
      modality: 'Presencial',
      description: 'Técnicas de soldadura MIG, TIG y arco eléctrico en metales.',
    },
    {
      image: '/images/course-construccion.jpg',
      name: 'Albañilería y Acabados',
      duration: '2 meses',
      modality: 'Presencial',
      description: 'Construcción de muros, revoques, cerámicas y acabados finales.',
    },
    {
      image: '/images/course-enfermeria.jpg',
      name: 'Primeros Auxilios',
      duration: '1 mes',
      modality: 'Presencial / Virtual',
      description: 'Atención de emergencias médicas básicas y RCP.',
    },
  ],
};

const tabs = [
  { id: 'medio', label: 'Técnico Medio' },
  { id: 'superior', label: 'Técnico Superior' },
  { id: 'cortos', label: 'Cursos Cortos' },
] as const;

type TabId = typeof tabs[number]['id'];

export default function CourseCategories() {
  const [activeTab, setActiveTab] = useState<TabId>('medio');
  const [ref, isVisible] = useScrollReveal<HTMLDivElement>();

  const currentCourses = courseCategories[activeTab];

  return (
    <section id="cursos" className="w-full bg-white py-20 sm:py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="text-center mb-10 sm:mb-14">
          <p
            className={`text-xs font-medium uppercase tracking-widest text-cenacap-green mb-3 transition-all duration-500 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            PROGRAMAS ACADÉMICOS
          </p>
          <h2
            className={`font-display font-bold text-3xl sm:text-4xl text-cenacap-dark mb-6 transition-all duration-500 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ transitionDelay: '0.1s' }}
          >
            Explora Nuestras Carreras
          </h2>

          {/* Tabs */}
          <div
            className={`inline-flex flex-wrap justify-center gap-2 sm:gap-3 transition-all duration-500 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ transitionDelay: '0.2s' }}
          >
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 sm:px-6 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-cenacap-green text-white shadow-md'
                    : 'bg-white text-cenacap-text-secondary border border-gray-200 hover:border-cenacap-green hover:text-cenacap-green'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {currentCourses.map((course, index) => (
            <div
              key={`${activeTab}-${course.name}`}
              className="group bg-white border border-gray-200 rounded-xl overflow-hidden hover:-translate-y-1 hover:shadow-card-hover transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              <div className="relative h-44 sm:h-48 overflow-hidden">
                <img
                  src={course.image}
                  alt={course.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-black/60 backdrop-blur-sm text-white text-xs font-medium rounded-full">
                    <Award className="w-3 h-3" />
                    {tabs.find(t => t.id === activeTab)?.label}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display font-semibold text-base text-cenacap-dark mb-2">
                  {course.name}
                </h3>
                <div className="flex items-center gap-3 mb-3">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded">
                    <Clock className="w-3 h-3" />
                    {course.duration}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded">
                    <Monitor className="w-3 h-3" />
                    {course.modality}
                  </span>
                </div>
                <p className="text-sm text-cenacap-text-secondary leading-relaxed mb-4 line-clamp-2">
                  {course.description}
                </p>
                <a
                  href="#inscripciones"
                  onClick={(e) => {
                    e.preventDefault();
                    const element = document.querySelector('#inscripciones');
                    if (element) {
                      const offset = 72;
                      const elementPosition = element.getBoundingClientRect().top;
                      const offsetPosition = elementPosition + window.scrollY - offset;
                      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
                    }
                  }}
                  className="inline-flex items-center gap-1 text-sm font-medium text-cenacap-green hover:underline"
                >
                  Ver detalles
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
