import { Link } from '../Link';
import { PageHeading } from '../SiteShell';
import { IMG } from '../site-data';

export function CStoreIntegrationsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <PageHeading kicker="Services" title="C-Store Integrations Advising" />
      <div className="space-y-5 text-slate-700 leading-relaxed">
        <p>
          The convenience store technology stack is a web of interconnected systems: point-of-sale,
          fuel control, price book, back office, loyalty, food service, payment processing and
          emerging self-checkout options. Making these systems work together — and making the data
          flow between them trustworthy — is where many operators struggle.
        </p>
        <p>
          Transform Services advises operators on integration strategy and execution: which systems
          should be the source of truth, where interfaces are fragile or duplicated, and how to
          evaluate vendor claims before you sign. We help you map your current ecosystem, define the
          target architecture, and sequence the integration work so each step delivers value on its
          own.
        </p>
        <p>
          The result is a store systems environment that costs less to operate, changes more easily,
          and gives your teams data they can act on.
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
        src={IMG.meetingDocs}
        alt="Team reviewing integration architecture documents"
        className="mt-10 w-full h-72 object-cover rounded-2xl shadow"
      />
    </div>
  );
}
