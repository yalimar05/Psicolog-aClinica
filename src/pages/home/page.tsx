import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Appointment from './components/Appointment';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import WhatsAppButton from '../../components/base/WhatsAppButton';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-white font-['Poppins']">
      <Header />
      <Hero />
      <Services />
      <section className="bg-[#f2fbf5] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl rounded-3xl border-2 border-[#bfe8cd] bg-white px-6 py-12 text-center shadow-sm sm:px-12">
          <h2 className="text-4xl font-bold text-[#0b3d22] sm:text-5xl">Inversión en tu bienestar</h2>
          <p className="mt-8 text-lg text-gray-600">Sesiones desde</p>
          <p className="mt-2 text-6xl font-extrabold text-[#128c4a] sm:text-7xl">$600 MXN</p>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-gray-700">El costo final depende del servicio que necesites: terapia individual · de pareja · familiar o evaluación psicológica forense e informe pericial.</p>
          <p className="mx-auto mt-6 max-w-2xl text-lg font-bold text-[#0b3d22]">En tu sesión de contacto gratuita de 15 minutos te confirmo el precio exacto, sin compromiso.</p>
          <a href="https://wa.me/5554667208?text=Hola%2C%20me%20gustar%C3%ADa%20obtener%20m%C3%A1s%20informaci%C3%B3n%20sobre%20los%20servicios%20de%20terapia%20psicol%C3%B3gica" target="_blank" rel="noopener noreferrer" className="mt-8 inline-block rounded-full bg-[#25D366] px-8 py-4 text-lg font-bold text-white shadow-md transition hover:bg-[#128c4a]">Agenda tu sesión de contacto gratuita</a>
        </div>
      </section>
      <Appointment />
      <About />
      <Testimonials />
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default HomePage;
