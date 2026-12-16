import { Link } from '../Link';
import { PageHeading } from '../SiteShell';
import { IMG } from '../site-data';

export function IdeationProcessPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <PageHeading kicker="Project Example" title="Ideation Process" />
      <div className="space-y-5 text-slate-700 leading-relaxed">
        <p>
          <strong>Background:</strong> The process of ideation is a structured brainstorming
          approach that creates many alternative ideas that can be evaluated and tested as new
          offerings. In this project, the client had some specific market targets in terms of
          leapfrogging competitive offers. So the process started with a meta trends workshop to
          stretch attendees’ thoughts toward more formerly out of bounds possibilities.
        </p>
        <p>
          <strong>Client:</strong> Payments Provider to Financial Institutions
        </p>
        <p>
          <strong>The Problem:</strong> A mix of payment mechanisms and infrastructure exists that
          could be extended via mobile or other access points. What targets and combinations of
          these would be potential offerings in a retail consumer or financial institution
          environment?
        </p>
        <p>
          <strong>Project:</strong> This was a two part workshop composed of a meta trends
          introduction then followed by a structured brainstorming of potential offers. Attendees
          were business unit leaders and technical team members.
        </p>
        <p>
          The <strong>meta trends section</strong> helps to focus attendees’ minds on the trends of
          the future rather than on their day to day experience. The <strong>structured
          brainstorming</strong> establishes the context for ideas and then moves through the
          ecosystem of current participants and offerings trying to prompt alternatives. No attempt
          at validation is made — it is the flow of ideas that matters most here.
        </p>
        <p>
          <strong>Results:</strong> The client now has a set of ideas — though unevaluated — for
          further analysis. We provided a detailed set of all of the content and results from the
          workshop, and continued in a subsequent{' '}
          <Link href="/offering-analysis" className="text-teal-700 font-medium hover:underline">
            analysis project
          </Link>
          .
        </p>
      </div>
      <img
        src={IMG.whiteboard}
        alt="Team brainstorming at a whiteboard"
        className="mt-10 w-full h-72 object-cover rounded-2xl shadow"
      />
    </div>
  );
}
