const Hero = () => {
    const scrollToAppointment = () => {
        const element = document.getElementById('agenda-cita');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section
            id="sobre-mi"
            className="relative min-h-screen flex items-start md:items-center justify-center overflow-hidden bg-[#0b3d22]"
        >
            <div className="absolute inset-0 bg-[url('/consultorio-terapia-movil.webp')] md:bg-[url('/consultorio-terapia.webp')] bg-cover bg-bottom md:bg-center" />
            <div className="absolute inset-0" style={{background:'linear-gradient(180deg, rgba(11,61,34,0.92) 0%, rgba(14,92,51,0.72) 38%, rgba(18,140,74,0.28) 68%, rgba(18,140,74,0.05) 100%)'}}></div>

            <div className="relative z-10 w-full px-6 lg:px-12 items-center">
                <div className="max-w-6xl mx-auto items-center flex flex-col gap-12 lg:gap-24 pt-24 pb-16 md:py-20">
                    <div className="text-center lg:text-left">
                        <h2 className="text-5xl md:text-6xl lg:text-7xl font-light text-white leading-tight tracking-tight mb-6">
                            Cuidarte es la forma más bonita de <span className="font-serif italic font-normal">quererte</span>
                        </h2>
                        <p className="text-lg md:text-xl lg:text-2xl text-emerald-50/95 leading-relaxed mb-8 font-light max-w-2xl">
                            Terapia en español, estés donde estés. Online y presencial en Ciudad de México.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 mb-12 justify-center lg:justify-start">
                            <span onClick={scrollToAppointment} className="bg-emerald-400 hover:bg-emerald-300 text-emerald-950 font-semibold px-8 py-4 rounded-full text-base transition-all duration-300 shadow-lg shadow-emerald-500/25 hover:shadow-emerald-400/40 hover:scale-105 active:scale-95 cursor-pointer inline-flex items-center justify-center gap-2">
                                Agenda tu sesión de contacto gratuita de 15 minutos <i className="ri-arrow-right-line"></i>
                            </span>
                        </div>
                        <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                            <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white px-4 py-2 rounded-full text-sm">
                                <i className="ri-computer-line text-emerald-300"></i>
                                Sesiones Online
                            </span>
                            <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white px-4 py-2 rounded-full text-sm">
                                <i className="ri-building-line text-emerald-300"></i>
                                Consultas Presenciales
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default  Hero;
