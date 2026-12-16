import { PageHeading } from '../SiteShell';
import { IMG } from '../site-data';

export function AgileProductMgmtProjectPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <PageHeading kicker="Project Example" title="Agile Product Management" />
      <div className="space-y-5 text-slate-700 leading-relaxed">
        <p>
          <strong>Project Background:</strong> Often, support processes for offerings continue to
          use traditional waterfall processes even as the development team becomes increasingly
          agile by using processes like scrum. In this project the client wanted to increase the
          overall effectiveness of their agile processes by joining product managers and marketing
          specialists with the scrum methods used by the development team.
        </p>
        <p>
          <strong>Client:</strong> Self-Service Provider to Financial Institutions
        </p>
        <p>
          <strong>Problem:</strong> As the development team became increasingly proficient at scrum,
          the gap with product management became a gulf. A development manager was filling the role
          of product owner and the result was development being increasingly efficient at bypassing
          valid product management input. Overall product lifecycle management was not synced up
          with actual processes, resulting in budget, funding and deliverable confusion.
        </p>
        <p>
          <strong>Project:</strong> Transform Services acted as advisor and consultant to the
          leaders and participants in this change effort, including some short initial workshops. We
          let the client participants make the decisions (especially the scrum master) while
          providing support and advice from our experience along the way. As one example, the team
          used their user story tools and agile scoring processes without the legacy documents — and
          then generated the documents to meet the other groups’ needs — allowing the agile process
          to work the way it was intended.
        </p>
        <p>
          <strong>Results:</strong> The selected "demonstration" project showed it was possible to
          integrate product management and development into one scrum process with appropriate role
          assignments. The process was adopted on other projects subsequently.
        </p>
      </div>
      <img
        src={IMG.meetingDocs}
        alt="Team reviewing project documents together"
        className="mt-10 w-full h-72 object-cover rounded-2xl shadow"
      />
    </div>
  );
}
