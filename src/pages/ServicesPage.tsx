import { Link } from '../Link';
import { PageHeading } from '../SiteShell';
import { IMG } from '../site-data';

const SERVICES = [
  {
    href: '/cstore-pos-fuel-migrations',
    img: IMG.kanban,
    alt: 'Project plan board tracking a store systems migration',
    title: 'C-Store POS / Fuel Migrations',
    text: 'Point-of-sale and fuel control system migrations for convenience store operators — planned and executed with minimal disruption to stores in operation.',
  },
  {
    href: '/cstore-integrations-advising',
    img: IMG.meetingDocs,
    alt: 'Advisors reviewing integration architecture documents',
    title: 'C-Store Integrations Advising',
    text: 'Advice on integrating POS, fuel, back office, loyalty and payment systems across your convenience store technology stack.',
  },
  {
    href: '/agentic-ai-business-transformation',
    img: IMG.stickyWall,
    alt: 'Team collaborating on transformation planning',
    title: 'Agentic AI Business Transformation',
    text: 'Applying agentic AI to your business processes and workflows — from opportunity assessment through pilot, adoption and scale.',
  },
];

export function ServicesPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <PageHeading kicker="Services" title="Where are you now? Who do you want to be? How will you execute?" />
      <div className="space-y-5 text-slate-700 leading-relaxed">
        <p>
          Whether as a person or as an organization, transformational change is the difference
          between what you are now and what you will be. Finding the defined outcomes that best meet
          your organizational goals — and then determining the best processes and technology to make
          that so — is what Transform Services is all about.
        </p>
        <p>Transform Services provides services within these areas:</p>
      </div>
      <div className="mt-8 grid md:grid-cols-3 gap-6">
        {SERVICES.map((s) => (
          <Link
            key={s.href}
            href={s.href}
            className="group bg-white rounded-2xl shadow-sm ring-1 ring-slate-200 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
          >
            <div className="h-40 overflow-hidden">
              <img
                src={s.img}
                alt={s.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-6">
              <h2 className="text-lg font-semibold text-slate-900 group-hover:text-teal-700 transition-colors">
                {s.title}
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{s.text}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
