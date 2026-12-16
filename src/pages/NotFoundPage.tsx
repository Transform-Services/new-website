import { Link } from '../Link';

export function NotFoundPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-24 text-center">
      <h1 className="text-3xl font-bold text-slate-900">Page not found</h1>
      <p className="mt-4 text-slate-600">
        The page you are looking for does not exist. Try the{' '}
        <Link href="/" className="text-teal-700 font-medium hover:underline">
          home page
        </Link>
        .
      </p>
    </div>
  );
}
