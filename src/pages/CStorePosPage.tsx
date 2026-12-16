import { Link } from '../Link';
import { PageHeading } from '../SiteShell';
import { IMG } from '../site-data';

export function CStorePosPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <PageHeading kicker="Services" title="C-Store POS / Fuel Migrations" />
      <div className="space-y-5 text-slate-700 leading-relaxed">
        <p>
          Migrating point-of-sale and fuel control systems across a chain of convenience stores is a
          high-stakes endeavor: stores trade around the clock, fuel is a regulated and
          safety-critical environment, and every hour of register downtime is lost revenue.
        </p>
        <p>
          Transform Services leads POS and fuel system migrations with an agile, store-by-store
          approach — pilot first, prove the playbook, then roll out with confidence. We work with
          your store operations teams, vendors and internal IT to plan cutover weekends, train
          cashiers and managers, and make sure forecourt and fuel dispensing keep running smoothly
          throughout.
        </p>
        <p>
          Whether you are consolidating acquired stores onto a common platform, moving off
          end-of-life hardware, or adopting cloud-based back office, we help you define the desired
          outcomes and execute the migration to reach them.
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
        src={IMG.kanbanTop}
        alt="Migration plan board with tasks in progress"
        className="mt-10 w-full h-72 object-cover rounded-2xl shadow"
      />
    </div>
  );
}
