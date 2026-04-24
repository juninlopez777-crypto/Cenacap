import { GraduationCap, Phone, MapPin, Mail } from 'lucide-react';

const footerLinks = {
  navegacion: [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Nosotros', href: '#nosotros' },
    { label: 'Cursos', href: '#cursos' },
    { label: 'Aliados', href: '#aliados' },
    { label: 'Contacto', href: '#contacto' },
  ],
  cursos: [
    { label: 'Técnico Medio', href: '#cursos' },
    { label: 'Técnico Superior', href: '#cursos' },
    { label: 'Cursos Cortos', href: '#cursos' },
  ],
};

export default function Footer() {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 72;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <footer className="w-full bg-cenacap-dark-lighter py-14 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-10">
          {/* Logo & Description */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-cenacap-green flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-bold text-lg text-white tracking-tight">
                CENACAP
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Instituto de formación técnica en Cochabamba, Bolivia. Formando profesionales 
              competentes para el desarrollo productivo del país desde 2009.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4">Navegación</h4>
            <ul className="space-y-2.5">
              {footerLinks.navegacion.map(link => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-sm text-gray-400 hover:text-cenacap-green-light transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4">Cursos</h4>
            <ul className="space-y-2.5">
              {footerLinks.cursos.map(link => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-sm text-gray-400 hover:text-cenacap-green-light transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4">Contacto</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-cenacap-green-light mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-400">77101440</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-cenacap-green-light mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-400">
                  Calle Reza Nro 0236, Cochabamba - Bolivia
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-cenacap-green-light mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-400">info@cenacap.edu.bo</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-gray-800">
          <p className="text-center text-sm text-gray-500">
            © {new Date().getFullYear()} CENACAP. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
