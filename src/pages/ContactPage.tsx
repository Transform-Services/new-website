import { PageHeading } from '../SiteShell';
import { EMAIL } from '../site-data';
import { Phone, Mail, MapPin } from 'lucide-react';

export function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <PageHeading kicker="Contact" title="Let’s start a dialog" />
      <div className="space-y-5 text-slate-700 leading-relaxed max-w-3xl">
        <p>
          Transform Services serves clients across the United States and Canada. We eat our own dog
          food and so we are an agile, cloud services based company located in the Raleigh, NC area.
        </p>
        <p>
          We welcome the chance to enter into a dialog with you and your organization as to your
          needs and goals and how Transform Services can put our experience to work for you.
        </p>
      </div>
      <div className="mt-10 grid sm:grid-cols-3 gap-4">
        <a
          href={`mailto:${EMAIL}`}
          className="flex items-center gap-3 bg-white rounded-xl ring-1 ring-slate-200 p-5 hover:shadow-md hover:border-teal-500 transition-shadow"
        >
          <Mail className="h-5 w-5 text-teal-700 shrink-0" />
          <span className="text-sm font-medium text-teal-700 break-all">{EMAIL}</span>
        </a>
        <div className="flex items-center gap-3 bg-white rounded-xl ring-1 ring-slate-200 p-5">
          <Phone className="h-5 w-5 text-teal-700 shrink-0" />
          <span className="text-sm font-medium text-slate-700">919.454.1080</span>
        </div>
        <div className="flex items-center gap-3 bg-white rounded-xl ring-1 ring-slate-200 p-5">
          <MapPin className="h-5 w-5 text-teal-700 shrink-0" />
          <span className="text-sm font-medium text-slate-700">Raleigh, NC area</span>
        </div>
      </div>
    </div>
  );
}
