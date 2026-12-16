import { Link } from '../Link';
import { PageHeading } from '../SiteShell';
import { IMG } from '../site-data';

const PANELS = [
  {
    href: '/cstore-pos-fuel-migrations',
    img: IMG.kanban,
    alt: 'Project plan board tracking a store systems migration',
    title: 'C-Store POS / Fuel Migrations',
    text: 'Point-of-sale and fuel control system migrations for convenience store operators — executed with minimal disruption to stores in operation.',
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

export function HomePage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <section className="grid lg:grid-cols-5 gap-10 items-center">
        <div className="lg:col-span-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-teal-600 mb-3">
            Transform Services LLC
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-slate-900 leading-tight">
            Convenience store technology migrations, integrations advising and Agentic AI
            transformation services.
          </h1>
          <p className="mt-6 text-lg text-slate-600 leading-relaxed">
            We help your teams and organization achieve the most valuable defined outcomes.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/services"
              className="inline-flex items-center px-6 py-3 rounded-lg bg-teal-700 text-white font-medium hover:bg-teal-800 transition-colors shadow-sm"
            >
              Explore Our Services
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center px-6 py-3 rounded-lg border border-slate-300 bg-white text-slate-700 font-medium hover:border-teal-600 hover:text-teal-700 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
        <div className="lg:col-span-2">
          <img
            src={IMG.boardroom}
            alt="Business team collaborating in a strategy meeting"
            className="w-full h-72 lg:h-96 object-cover rounded-2xl shadow-lg"
          />
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-bold text-slate-900 mb-8">Where we can help</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {PANELS.map((panel) => (
            <Link
              key={panel.href}
              href={panel.href}
              className="group bg-white rounded-2xl shadow-sm ring-1 ring-slate-200 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
            >
              <div className="h-44 overflow-hidden">
                <img
                  src={panel.img}
                  alt={panel.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-slate-900 group-hover:text-teal-700 transition-colors">
                  {panel.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{panel.text}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-16 bg-teal-800 rounded-2xl px-8 py-10 text-white">
        <h2 className="text-xl sm:text-2xl font-semibold">
          Where are you now? Who do you want to be? How will you execute?
        </h2>
        <p className="mt-4 text-teal-100 leading-relaxed max-w-3xl">
          Whether as a person or as an organization, transformational change is the difference
          between what you are now and what you will be. Finding the defined outcomes that best meet
          your organizational goals — and then determining the best processes and technology to make
          that so — is what Transform Services is all about.
        </p>
        <Link
          href="/about"
          className="mt-6 inline-flex px-5 py-2.5 rounded-lg bg-white/10 border border-white/30 text-white text-sm font-medium hover:bg-white/20 transition-colors"
        >
          Learn more about us
        </Link>
      </section>
    </div>
  );
}
