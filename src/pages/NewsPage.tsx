import { PageHeading } from '../SiteShell';

const POSTS: { date: string; title: string; text: string }[] = [];

export function NewsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <PageHeading kicker="News" title="Recent posts" />
      {POSTS.length === 0 ? (
        <p className="text-slate-600 leading-relaxed">
          News and recent posts will appear here as they are written. Please check back soon.
        </p>
      ) : (
        <div className="space-y-4">
          {POSTS.map((p) => (
            <article key={p.title} className="bg-white rounded-xl ring-1 ring-slate-200 p-5 hover:shadow-md transition-shadow">
              <h2 className="font-semibold text-slate-900">{p.title}</h2>
              <p className="text-xs text-slate-500 mt-1">{p.date}</p>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{p.text}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
