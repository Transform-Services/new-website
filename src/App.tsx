import { SiteShell } from './SiteShell';
import { useLocation } from './Link';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { CStorePosPage } from './pages/CStorePosPage';
import { CStoreIntegrationsPage } from './pages/CStoreIntegrationsPage';
import { AgenticAiPage } from './pages/AgenticAiPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { IdeationProcessPage } from './pages/IdeationProcessPage';
import { OfferingAnalysisPage } from './pages/OfferingAnalysisPage';
import { AgileProductMgmtProjectPage } from './pages/AgileProductMgmtProjectPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { NewsPage } from './pages/NewsPage';
import { NotFoundPage } from './pages/NotFoundPage';

const ROUTES: Record<string, { title: string; element: JSX.Element }> = {
  '/': { title: 'Transform Services - Agile Business and Development', element: <HomePage /> },
  '/services': { title: 'Services for Transformational Outcomes', element: <ServicesPage /> },
  '/cstore-pos-fuel-migrations': {
    title: 'C-Store POS / Fuel Migrations',
    element: <CStorePosPage />,
  },
  '/cstore-integrations-advising': {
    title: 'C-Store Integrations Advising',
    element: <CStoreIntegrationsPage />,
  },
  '/agentic-ai-business-transformation': {
    title: 'Agentic AI Business Transformation',
    element: <AgenticAiPage />,
  },
  '/projects': { title: 'Example Projects from Transform Services', element: <ProjectsPage /> },
  '/ideation-process': {
    title: 'Transform Services - Ideation Process Example',
    element: <IdeationProcessPage />,
  },
  '/offering-analysis': {
    title: 'Transform Services - Offering Analysis Example',
    element: <OfferingAnalysisPage />,
  },
  '/agile-product-management': {
    title: 'Agile Product Management',
    element: <AgileProductMgmtProjectPage />,
  },
  '/about': { title: 'About Transform Services', element: <AboutPage /> },
  '/contact': { title: 'Contact Transform Services', element: <ContactPage /> },
  '/news': { title: 'News - Transform Services', element: <NewsPage /> },
};

export default function App() {
  const path = useLocation();
  const route = ROUTES[path] ?? {
    title: 'Page Not Found',
    element: <NotFoundPage />,
  };

  return (
    <>
      <title>{route.title}</title>
      <SiteShell path={path}>{route.element}</SiteShell>
    </>
  );
}
