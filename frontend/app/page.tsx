import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center gap-8 p-6">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900">
          M&apos;Sila Motel
        </h1>
        <p className="mt-3 text-slate-600">Management System — M&apos;Sila, Algeria</p>
      </div>
      <div className="flex flex-wrap justify-center gap-4">
        <Link
          href="/register"
          className="rounded-md bg-cyan-700 px-6 py-3 text-sm font-semibold text-white hover:bg-cyan-800"
        >
          Client Registration
        </Link>
        <Link
          href="/login"
          className="rounded-md border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          Admin Login
        </Link>
        <Link
          href="/admin/dashboard"
          className="rounded-md border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          Dashboard
        </Link>
      </div>
    </main>
  );
}
