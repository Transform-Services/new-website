import { Link } from '../Link';
import { PageHeading } from '../SiteShell';
import { IMG } from '../site-data';

export function OfferingAnalysisPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <PageHeading kicker="Project Example" title="Offering Analysis" />
      <div className="space-y-5 text-slate-700 leading-relaxed">
        <p>
          <strong>Background:</strong> This offering analysis project was a second stage follow up
          to the{' '}
          <Link href="/ideation-process" className="text-teal-700 font-medium hover:underline">
            ideation process
          </Link>
          . Each of the collected ideas was analyzed by Transform Services through its offering
          analysis framework combined with the client’s objectives to score the ideas for agile
          testing.
        </p>
        <p>
          <strong>Client:</strong> Payments Provider to Financial Institutions
        </p>
        <p>
          <strong>The Problem:</strong> Having a set of ideas, which of these should the client
          invest in? What technical viability and market advantages would each idea have?
        </p>
        <p>
          <strong>Project:</strong> Using the business and technical objectives provided by the
          client, Transform Services used its{' '}
          <Link href="/design-thinking" className="text-teal-700 font-medium hover:underline">
            market analysis
          </Link>{' '}
          suite to analyze each idea, developing alternatives and including those in the analysis.
          At the conclusion, a summary workshop with the original ideation participants plus the
          executive sponsor reviewed the recommendations.
        </p>
        <p>
          <strong>Results:</strong> The ideas and alternatives were ranked for technical viability,
          customer value and market potential. The client selected three of the ideas (out of the 22
          evaluated) for further development using agile methods and minimum viable products with
          key customers. One of those was successfully launched.
        </p>
      </div>
      <img
        src={IMG.stockReport}
        alt="Market performance report"
        className="mt-10 w-full h-72 object-cover rounded-2xl shadow"
      />
    </div>
  );
}
