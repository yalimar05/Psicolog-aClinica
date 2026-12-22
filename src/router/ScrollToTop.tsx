import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const TITLES: Record<string, string> = {
'/': 'Psicóloga en Ciudad de México | Terapia online y presencial — Yalimar Ruiz',
'/servicios': 'Servicios de psicología en Ciudad de México y online — Yalimar Ruiz',
'/servicios/terapia-individual': 'Terapia individual en Ciudad de México y online — Yalimar Ruiz',
'/servicios/terapia-pareja': 'Terapia de pareja en Ciudad de México y online — Yalimar Ruiz',
'/servicios/terapia-familiar': 'Terapia familiar en Ciudad de México y online — Yalimar Ruiz',
'/blog': 'Blog de salud mental — Yalimar Ruiz, psicóloga',
};

const ScrollToTop = () => {
const { pathname } = useLocation();

useEffect(() => {
window.scrollTo(0, 0);
document.title =
TITLES[pathname] ??
(pathname.startsWith('/blog/') ? TITLES['/blog'] : TITLES['/']);
}, [pathname]);

return null;
};

export default ScrollToTop;
