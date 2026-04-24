import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Phone, Mail, MessageCircle, Send, CheckCircle } from 'lucide-react';

const coursesList = [
  'Mecánica Automotriz',
  'Sistemas Informáticos',
  'Electricidad Industrial',
  'Gastronomía',
  'Construcción Civil',
  'Enfermería',
  'Diseño Gráfico',
  'Soldadura',
  'Repostería',
  'Otro',
];

export default function Registration() {
  const [ref, isVisible] = useScrollReveal<HTMLDivElement>();
  const [formData, setFormData] = useState({
    nombre: '',
    telefono: '',
    email: '',
    curso: '',
    mensaje: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, boolean>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: false }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, boolean> = {};
    if (!formData.nombre.trim()) newErrors.nombre = true;
    if (!formData.telefono.trim()) newErrors.telefono = true;
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = true;
    if (!formData.curso) newErrors.curso = true;

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ nombre: '', telefono: '', email: '', curso: '', mensaje: '' });
    }, 3000);
  };

  return (
    <section id="inscripciones" className="w-full bg-white py-20 sm:py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left - Info */}
          <div
            className={`transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            <p className="text-xs font-medium uppercase tracking-widest text-cenacap-green mb-3">
              INSCRIPCIONES ABIERTAS
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-cenacap-dark mb-5">
              Da el primer paso hacia tu futuro profesional
            </h2>
            <p className="text-cenacap-text-secondary leading-relaxed mb-8">
              Completa el formulario y un asesor te contactará para guiarte en tu proceso de inscripción. 
              También puedes comunicarte directamente por WhatsApp o llamarnos.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-cenacap-green/10 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-cenacap-green" />
                </div>
                <div>
                  <p className="text-sm text-cenacap-text-secondary">Teléfono</p>
                  <p className="font-medium text-cenacap-dark">77101440</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-cenacap-green/10 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-cenacap-green" />
                </div>
                <div>
                  <p className="text-sm text-cenacap-text-secondary">Email</p>
                  <p className="font-medium text-cenacap-dark">info@cenacap.edu.bo</p>
                </div>
              </div>
            </div>

            <a
              href="https://wa.me/59177101440"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] text-white font-medium rounded-lg hover:bg-[#128C7E] transition-colors duration-200"
            >
              <MessageCircle className="w-5 h-5" />
              Escríbenos por WhatsApp
            </a>
          </div>

          {/* Right - Form */}
          <div
            className={`transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
            style={{ transitionDelay: '0.15s' }}
          >
            <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-10 shadow-card">
              {isSubmitted ? (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <CheckCircle className="w-16 h-16 text-cenacap-green mb-4" />
                  <h3 className="font-display font-semibold text-xl text-cenacap-dark mb-2">
                    ¡Solicitud enviada!
                  </h3>
                  <p className="text-cenacap-text-secondary">
                    Un asesor se pondrá en contacto contigo pronto.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="nombre" className="block text-sm font-medium text-cenacap-dark mb-1.5">
                      Nombre completo *
                    </label>
                    <input
                      type="text"
                      id="nombre"
                      name="nombre"
                      value={formData.nombre}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-lg border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-cenacap-green/20 ${
                        errors.nombre
                          ? 'border-red-400 focus:border-red-500'
                          : 'border-gray-200 focus:border-cenacap-green'
                      }`}
                      placeholder="Ej. Juan Pérez"
                    />
                    {errors.nombre && (
                      <p className="mt-1 text-xs text-red-500">Este campo es obligatorio</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="telefono" className="block text-sm font-medium text-cenacap-dark mb-1.5">
                        Teléfono *
                      </label>
                      <input
                        type="tel"
                        id="telefono"
                        name="telefono"
                        value={formData.telefono}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-lg border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-cenacap-green/20 ${
                          errors.telefono
                            ? 'border-red-400 focus:border-red-500'
                            : 'border-gray-200 focus:border-cenacap-green'
                        }`}
                        placeholder="Ej. 77101440"
                      />
                      {errors.telefono && (
                        <p className="mt-1 text-xs text-red-500">Este campo es obligatorio</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-cenacap-dark mb-1.5">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-lg border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-cenacap-green/20 ${
                          errors.email
                            ? 'border-red-400 focus:border-red-500'
                            : 'border-gray-200 focus:border-cenacap-green'
                        }`}
                        placeholder="Ej. correo@email.com"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-500">Ingresa un email válido</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="curso" className="block text-sm font-medium text-cenacap-dark mb-1.5">
                      Curso de interés *
                    </label>
                    <select
                      id="curso"
                      name="curso"
                      value={formData.curso}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-lg border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-cenacap-green/20 bg-white ${
                        errors.curso
                          ? 'border-red-400 focus:border-red-500'
                          : 'border-gray-200 focus:border-cenacap-green'
                      }`}
                    >
                      <option value="">Selecciona un curso</option>
                      {coursesList.map(course => (
                        <option key={course} value={course}>{course}</option>
                      ))}
                    </select>
                    {errors.curso && (
                      <p className="mt-1 text-xs text-red-500">Selecciona un curso</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="mensaje" className="block text-sm font-medium text-cenacap-dark mb-1.5">
                      Mensaje opcional
                    </label>
                    <textarea
                      id="mensaje"
                      name="mensaje"
                      value={formData.mensaje}
                      onChange={handleChange}
                      rows={3}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-cenacap-green/20 focus:border-cenacap-green resize-none"
                      placeholder="¿Tienes alguna pregunta adicional?"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-cenacap-green text-white font-medium rounded-lg hover:bg-cenacap-green-dark transition-colors duration-200"
                  >
                    <Send className="w-4 h-4" />
                    Enviar solicitud
                  </button>

                  <p className="text-center text-xs text-cenacap-text-secondary">
                    O llámanos al <span className="font-medium text-cenacap-dark">77101440</span>
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
