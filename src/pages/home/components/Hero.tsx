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
            <div className="absolute inset-0 md:hidden" style={{backgroundImage:"url('/consultorio-terapia-movil.webp')", backgroundSize:'cover', backgroundPosition:'bottom'}} />
            <div className="absolute inset-0 hidden md:block" style={{backgroundImage:"url('/consultorio-terapia.webp')", backgroundSize:'cover', backgroundPosition:'center'}} />
            <div className="absolute inset-0" style={{background:'linear-gradient(180deg, rgba(11,61,34,0.92) 0%, rgba(14,92,51,0.72) 38%, rgba(18,140,74,0.28) 68%, rgba(18,140,74,0.05) 100%)'}}></div>

            <div className="relative z-10 w-full px-6 lg:px-12 items-center">
                <div className="max-w-6xl mx-auto items-center flex flex-col gap-12 lg:gap-24 pt-24 pb-16 md:py-20">
                    <div className="text-center lg:text-left lg:max-w-2xl">
                        <h2
                            className="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight"
                            style={{ textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)' }}
                        >
                            Cuidarte es la forma más bonita de quererte
                        </h2>
                        <p
                            className="text-xl text-white mb-8 leading-relaxed"
                            style={{ textShadow: '0 1px 3px rgba(0, 0, 0, 0.3)' }}
                        >
                            Terapia en español, estés donde estés. Online y presencial en Ciudad de México.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center gap-4 mb-8">
                            <div className="flex items-center text-white">
                                <div className="w-5 h-5 flex items-center justify-center mr-3">
                                    <i className="ri-computer-line text-lg"></i>
                                </div>
                                <span
                                    onClick={scrollToAppointment}
                                    className="font-medium cursor-pointer"
                                    style={{ textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)' }}
                                >
                                    Sesiones Online
                                </span>
                            </div>
                            <div className="flex items-center text-white">
                                <div className="w-5 h-5 flex items-center justify-center mr-3">
                                    <i className="ri-building-line text-lg"></i>
                                </div>
                                <span
                                    onClick={scrollToAppointment}
                                    className="font-medium cursor-pointer"
                                    style={{ textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)' }}
                                >
                                    Consultas Presenciales
                                </span>
                            </div>
                        </div>
                        <button
                            onClick={scrollToAppointment}
                            className="bg-[#25D366] text-white hover:bg-[#1EBE5D] px-8 py-4 rounded-full text-lg font-semibold shadow-lg transition-all duration-300 hover:scale-105"
                        >
                            Agenda tu sesión de contacto gratuita de 15 minutos
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
