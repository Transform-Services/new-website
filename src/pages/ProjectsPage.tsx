import { Link } from '../Link';
import { PageHeading } from '../SiteShell';
import { IMG } from '../site-data';

const PROJECTS = [
  {
    href: '/agile-product-management',
    img: IMG.kanban,
    alt: 'Agile task board',
    title: 'Agile PM',
    text: 'Joining product managers and marketing specialists with the scrum methods used by the development team, to increase the overall effectiveness of the client’s agile processes.',
  },
  {
    href: '/ideation-process',
    img: IMG.stickyNotes,
    alt: 'Structured brainstorming with sticky notes',
    title: 'Ideation Process',
    text: 'A structured brainstorming approach that creates many alternative ideas for evaluation as new offerings — started here with a meta trends workshop to stretch attendees’ thinking.',
  },
  {
    href: '/offering-analysis',
    img: IMG.chart,
    alt: 'Market analysis charts',
    title: 'Offering Analysis',
    text: 'A second stage follow-up to the ideation process: each collected idea was analyzed through our market analysis framework and scored for agile testing.',
  },
];

export function ProjectsPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
      <PageHeading kicker="Projects" title="Project Examples" />
      <div className="space-y-4 text-slate-700 leading-relaxed max-w-3xl">
        <p>
          Words are fine — but examples help us put context to what people say. The example
          highlights below — and the example detail pages they link to — are from customer
          engagements. As most clients do not wish their activities to be known to their
          competitors, specifics as to client names, locations, products and the like have been
          omitted.
        </p>
        <p>
          Please use these examples as just that — examples. Each engagement we do is customized to
          the specific objectives and environment of the client.
        </p>
      </div>
      <div className="mt-10 grid md:grid-cols-3 gap-6">
        {PROJECTS.map((p) => (
          <Link
            key={p.href}
            href={p.href}
            className="group bg-white rounded-2xl shadow-sm ring-1 ring-slate-200 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
          >
            <div className="h-40 overflow-hidden">
              <img
                src={p.img}
                alt={p.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-6">
              <h2 className="text-lg font-semibold text-slate-900 group-hover:text-teal-700 transition-colors">
                {p.title}
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{p.text}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
