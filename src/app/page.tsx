import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col items-center justify-center gap-6 p-6 text-center">
      <h1 className="text-4xl font-bold">TaskGrid</h1>
      <p className="text-slate-300">An original workspace tool for planning projects with tables, boards, and automations.</p>
      <Link href="/workspaces" className="rounded bg-blue-600 px-4 py-2 font-medium">Open workspace</Link>
    </main>
  );
}
