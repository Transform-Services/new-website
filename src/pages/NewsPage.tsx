import { useEffect, useState } from 'react';
import { PageHeading } from '../SiteShell';
import { Trash2, Send, FileText, ArrowUpRight } from 'lucide-react';

type PostStatus = 'draft' | 'published';

interface NewsPost {
  id: string;
  title: string;
  date: string;
  body: string;
  status: PostStatus;
}

const STORAGE_KEY = 'tsl-news-posts';

function loadPosts(): NewsPost[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function savePosts(posts: NewsPost[]) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
}

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  return new Date(y, m - 1, d).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function NewsPage() {
  const [posts, setPosts] = useState<NewsPost[]>([]);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [date, setDate] = useState(today());

  useEffect(() => {
    setPosts(loadPosts());
  }, []);

  const update = (next: NewsPost[]) => {
    setPosts(next);
    savePosts(next);
  };

  const resetForm = () => {
    setTitle('');
    setBody('');
    setDate(today());
  };

  const addPost = (status: PostStatus) => {
    if (!title.trim() || !body.trim()) return;
    const post: NewsPost = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      title: title.trim(),
      date,
      body: body.trim(),
      status,
    };
    update([post, ...posts]);
    resetForm();
  };

  const publishDraft = (id: string) => {
    update(posts.map((p) => (p.id === id ? { ...p, status: 'published' } : p)));
  };

  const deletePost = (id: string) => {
    update(posts.filter((p) => p.id !== id));
  };

  const published = posts.filter((p) => p.status === 'published');
  const drafts = posts.filter((p) => p.status === 'draft');

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <PageHeading kicker="News" title="Recent posts" />

      {published.length === 0 ? (
        <p className="text-slate-600 leading-relaxed">
          News and recent posts will appear here as they are written. Please check back soon.
        </p>
      ) : (
        <div className="space-y-4">
          {published.map((p) => (
            <article
              key={p.id}
              className="bg-white rounded-xl ring-1 ring-slate-200 p-5 hover:shadow-md transition-shadow"
            >
              <h2 className="font-semibold text-slate-900">{p.title}</h2>
              <p className="text-xs text-slate-500 mt-1">{formatDate(p.date)}</p>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed whitespace-pre-line">{p.body}</p>
            </article>
          ))}
        </div>
      )}

      <section className="mt-12 bg-slate-100 rounded-2xl p-6 sm:p-8">
        <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
          <FileText className="h-5 w-5 text-teal-700" />
          Write a new post
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          Posts are saved in this browser. Publishing makes the post appear in the list above on
          this device.
        </p>
        <form
          className="mt-5 space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            addPost('published');
          }}
        >
          <div>
            <label htmlFor="news-title" className="block text-sm font-medium text-slate-700 mb-1">
              Title
            </label>
            <input
              id="news-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Post title"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
            />
          </div>
          <div>
            <label htmlFor="news-date" className="block text-sm font-medium text-slate-700 mb-1">
              Date
            </label>
            <input
              id="news-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
            />
          </div>
          <div>
            <label htmlFor="news-body" className="block text-sm font-medium text-slate-700 mb-1">
              Post
            </label>
            <textarea
              id="news-body"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={6}
              placeholder="Write your post here…"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
            />
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={!title.trim() || !body.trim()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-teal-700 text-white text-sm font-medium hover:bg-teal-800 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Send className="h-4 w-4" />
              Publish
            </button>
            <button
              type="button"
              onClick={() => addPost('draft')}
              disabled={!title.trim() || !body.trim()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-700 text-sm font-medium hover:border-teal-600 hover:text-teal-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <FileText className="h-4 w-4" />
              Save Draft
            </button>
          </div>
        </form>
      </section>

      {drafts.length > 0 && (
        <section className="mt-8">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Drafts</h2>
          <div className="space-y-3">
            {drafts.map((p) => (
              <div
                key={p.id}
                className="bg-white rounded-xl ring-1 ring-amber-200 p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
              >
                <div>
                  <h3 className="font-semibold text-slate-900">{p.title}</h3>
                  <p className="text-xs text-slate-500 mt-1">{formatDate(p.date)} · draft</p>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed whitespace-pre-line line-clamp-3">
                    {p.body}
                  </p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button
                    onClick={() => publishDraft(p.id)}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-teal-700 text-white text-xs font-medium hover:bg-teal-800 transition-colors"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" />
                    Publish
                  </button>
                  <button
                    onClick={() => deletePost(p.id)}
                    aria-label={`Delete draft ${p.title}`}
                    className="inline-flex items-center px-3 py-2 rounded-lg border border-slate-300 text-slate-500 text-xs font-medium hover:border-red-400 hover:text-red-600 transition-colors"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
