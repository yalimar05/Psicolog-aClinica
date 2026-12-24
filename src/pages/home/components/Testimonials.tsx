export default function Testimonials() {
  const testimonios = [
    {
      src: '/testimonio-1.jpg',
      alt: 'Testimonio de paciente por WhatsApp (1 de 3)',
    },
    {
      src: '/testimonio-2.jpg',
      alt: 'Testimonio de paciente por WhatsApp (2 de 3)',
    },
    {
      src: '/testimonio-3.jpg',
      alt: 'Testimonio de paciente por WhatsApp (3 de 3)',
    },
  ];

  return (
    <section
      className="py-20"
      style={{
        background:
          'linear-gradient(160deg,#0b3d22,#0e5c33 60%,#128c4a)',
      }}
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">
            Lo que dicen mis pacientes
          </h2>
          <p className="text-white/90 text-lg">
            Mensajes reales, compartidos con autorización y sin datos personales
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {testimonios.map((testimonio) => (
            <figure
              key={testimonio.src}
              className="bg-white rounded-3xl p-4 shadow-xl"
            >
              <img
                src={testimonio.src}
                alt={testimonio.alt}
                className="w-full h-auto rounded-2xl"
                loading="lazy"
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
