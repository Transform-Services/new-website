import { Link } from '../Link';
import { PageHeading } from '../SiteShell';
import { IMG } from '../site-data';

export function AgenticAiPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <PageHeading kicker="Services" title="Agentic AI Business Transformation" />
      <div className="space-y-5 text-slate-700 leading-relaxed">
        <p>
          Agentic AI — AI systems that can plan, use tools, and carry out multi-step work — is
          changing what teams can accomplish. But turning that potential into real business results
          takes more than access to a model: it takes a clear view of where the work actually
          happens, and a disciplined approach to change.
        </p>
        <p>
          Transform Services helps you identify the processes where agentic AI delivers the most
          value, run focused pilots that prove the case, and scale what works into daily operations.
          We bring the same agile, outcomes-first discipline we apply to technology migrations:
          start small, learn quickly, build on proven success.
        </p>
        <p>
          From assessment through adoption, we work alongside your people — so the transformation
          sticks and your team owns the result.
        </p>
        <p>
          For more information, please{' '}
          <Link href="/contact" className="text-teal-700 font-medium hover:underline">
            contact us
          </Link>
          .
        </p>
      </div>
      <img
        src={IMG.stickyWall}
        alt="Team collaborating on transformation planning"
        className="mt-10 w-full h-72 object-cover rounded-2xl shadow"
      />
    </div>
  );
}
