import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AppShell } from '@/components/AppShell';
import { HomeView } from '@/components/HomeView';
import {
  CulturaView,
  EventosView,
  GastronomiaView,
  NaturalezaView,
  ServiciosView,
} from '@/components/SubPageViews';
import { GrillaView } from '@/components/GrillaView';

const PAGE_META: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Turismo en Gualeguay',
    description:
      'Descubrí Gualeguay, Entre Ríos. Guía turística oficial con lo mejor en naturaleza, gastronomía, cultura y eventos. ¡Planificá tu escapada perfecta hoy!',
  },
  '/naturaleza': {
    title: 'Naturaleza — Turismo en Gualeguay',
    description:
      'Explorá la naturaleza en Gualeguay. Disfrutá de la costanera, el río y paisajes serenos ideales para descansar y reconectar en el centro de Entre Ríos.',
  },
  '/gastronomia': {
    title: 'Gastronomía en Gualeguay',
    description:
      'Disfrutá la gastronomía de Gualeguay. Sabores auténticos: asado, pescados de río y galleta entrerriana. Un recorrido culinario por el corazón de Entre Ríos.',
  },
  '/servicios': {
    title: 'Servicios — Turismo en Gualeguay',
    description:
      'Encontrá los mejores servicios turísticos en Gualeguay. Hoteles, campings, guías y transporte para que tu visita sea cómoda y sin preocupaciones.',
  },
  '/eventos': {
    title: 'Eventos en Gualeguay',
    description:
      'Viví los mejores eventos en Gualeguay. Desde los vibrantes carnavales hasta ferias y fiestas tradicionales. ¡Enterate de todo lo que pasa en la ciudad!',
  },
  '/cultura': {
    title: 'Cultura en Gualeguay',
    description:
      'Sumergite en la cultura de Gualeguay. Descubrí museos, artesanías tradicionales y la música que late en Entre Ríos. Historia y arte en cada rincón.',
  },
  '/grilla': {
    title: 'Grilla de Artistas — Turismo en Gualeguay',
    description:
      'Conocé la cartelera de artistas en Gualeguay: rock, folclore, cumbia y carnaval. Agendá los próximos shows y viví la música entrerriana en vivo.',
  },
};

function RouteMetaAndScroll() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const meta = PAGE_META[pathname] ?? PAGE_META['/'];
    document.title = meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', meta.description);

    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <AppShell>
      <RouteMetaAndScroll />
      <Routes>
        <Route path="/" element={<HomeView />} />
        <Route path="/naturaleza" element={<NaturalezaView />} />
        <Route path="/gastronomia" element={<GastronomiaView />} />
        <Route path="/servicios" element={<ServiciosView />} />
        <Route path="/eventos" element={<EventosView />} />
        <Route path="/cultura" element={<CulturaView />} />
        <Route path="/grilla" element={<GrillaView />} />
        <Route path="*" element={<HomeView />} />
      </Routes>
    </AppShell>
  );
}
