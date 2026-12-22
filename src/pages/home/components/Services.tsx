
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Services = () => {
  const [hoveredService, setHoveredService] = useState<string | null>(null);
  const navigate = useNavigate();

  const services = [
    {
      id: 'terapia-familiar',
      title: 'Terapia Familiar',
      image: '/Familia.jpg',
      description: 'Fortalece los vínculos familiares y mejora la comunicación entre todos los miembros de la familia.',
      route: '/servicios/terapia-familiar'
    },
    {
      id: 'terapia-pareja',
      title: 'Terapia de Pareja',
      image: '/pareja.jpg',
      description: 'Reconstruye y fortalece la relación de pareja a través de técnicas especializadas.',
      route: '/servicios/terapia-pareja'
    },
    {
      id: 'terapia-individual',
      title: 'Terapia Individual',
      image: '/individual.jpg',
      description: 'Crecimiento personal y bienestar emocional a través de un proceso terapéutico personalizado.',
      route: '/servicios/terapia-individual'
    }
  ];

  const handleServiceClick = (route: string) => {
    navigate(route);
  };

  return (
    <>
    <section id="servicios" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-6">
            Terapia Psicológica Personalizada
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto text-justify">
            Ofrecemos servicios especializados adaptados a tus necesidades específicas, 
            con un enfoque profesional y humano para tu bienestar emocional.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="relative bg-white rounded-xl overflow-hidden cursor-pointer transform transition-all duration-300 hover:scale-105"
              style={{boxShadow: '0 10px 25px rgba(175, 170, 44, 0.15)'}}
              onMouseEnter={() => setHoveredService(service.id)}
              onMouseLeave={() => setHoveredService(null)}
              onClick={() => handleServiceClick(service.route)}
            >
              <div className="relative h-64">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover object-top"
                />
                
                {/* Overlay on hover */}
                {hoveredService === service.id && (
                  <div className="absolute inset-0 flex items-center justify-center p-6 transition-all duration-300" style={{background:'linear-gradient(160deg, rgba(11,61,34,0.88), rgba(14,92,51,0.85) 60%, rgba(18,140,74,0.82))'}}>
                    <div className="text-center text-white">
                      <p className="text-lg mb-4 leading-relaxed">
                        {service.description}
                      </p>
                      <button 
                        className="px-6 py-2 rounded-full font-semibold transition-colors whitespace-nowrap"
                        style={{backgroundColor: '#AFAA2C', color: 'white'}}
                      >
                        Más Información
                      </button>
                    </div>
                  </div>
                )}
              </div>
              
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-800 text-center">
                  {service.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
      <PeritajeSection/>
    </>
  );
};

export default Services;

function PeritajeSection() {
  const [hoveredPeritaje, setHoveredPeritaje] = useState(false);
  const [selectedPeritaje, setSelectedPeritaje] = useState(false);
  const showPeritajeDescription = hoveredPeritaje || selectedPeritaje;

  return (
    <section id="peritaje" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <div
          className="relative bg-white rounded-xl overflow-hidden cursor-pointer transform transition-all duration-300 hover:scale-105 max-w-2xl mx-auto"
          style={{boxShadow: '0 10px 25px rgba(175, 170, 44, 0.15)'}}
          onMouseEnter={() => setHoveredPeritaje(true)}
          onMouseLeave={() => setHoveredPeritaje(false)}
          onClick={() => setSelectedPeritaje((selected) => !selected)}
        >
          <div className="relative">
            <img
              src="/peritaje-psicologico-forense.webp"
              alt="Peritaje psicológico forense"
              className="absolute inset-0 w-full h-full object-cover"
            />
            {showPeritajeDescription ? (
              <div
                className="relative flex items-center justify-center p-6 transition-all duration-300 min-h-64"
                style={{background: 'linear-gradient(160deg, rgba(11,61,34,0.88), rgba(14,92,51,0.85) 60%, rgba(18,140,74,0.82))'}}
              >
                <div className="text-center text-white">
                  <p className="text-lg mb-4 leading-relaxed">
                    Ofrezco peritaje psicológico forense para procesos judiciales en Ciudad de México y Estado de México, en temas de familia, custodia, daño moral, laboral y penal. Realizo evaluaciones personalizadas, adaptadas a cada caso, con rigor técnico y ético, y elaboro dictámenes claros y fundamentados que apoyan la toma de decisiones en el ámbito legal. Cuento con formación especializada en psicología forense y con credenciales profesionales en México. Para mí es importante cuidar siempre la confidencialidad y el respeto por cada persona evaluada.
                  </p>
                  <a
                    href="https://wa.me/5554667208?text=Hola%2C%20me%20gustar%C3%ADa%20obtener%20m%C3%A1s%20informaci%C3%B3n%20sobre%20los%20servicios%20de%20terapia%20psicol%C3%B3gica.&lang=es"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block px-8 py-3 rounded-full font-semibold text-white transition-colors hover:opacity-90"
                    style={{backgroundColor: '#25D366'}}
                    onClick={(event) => event.stopPropagation()}
                  >
                    Solicitar información
                  </a>
                </div>
              </div>
            ) : (
              <div className="relative h-64" />
            )}
          </div>
          <div className="p-6">
            <h2 className="text-2xl font-bold text-gray-800 text-center">
              Peritaje psicológico forense
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}
