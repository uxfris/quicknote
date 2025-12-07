import { Button } from '@/components/ui/button';
import { currentUser } from '@clerk/nextjs/server';
import Link from 'next/link';
import { redirect } from 'next/navigation';

export default async function Home() {
  const user = await currentUser();

  if (user) {
    redirect('/notes');
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-6 -mt-20">
      <div className="mx-auto max-w-3xl text-center">
        {/* Badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-white px-4 py-1 text-sm to-gray-600 shadow-sm">
          {' '}
          ⚡ Fast. Simple. Focused.
        </div>
        <h1 className="mb-6 text-4xl font-bold tracking-tight text-gray-900 md:text-6xl">
          Capture fast. <br className="hidden md:block" /> Think clearly.
        </h1>
        <p className="mb-10 text-lg leading-relaxed text-gray-600 md:text-xl">
          QuickNote helps you write, organize, and find your thoughts instantly — without
          distractions.
        </p>
        <Link href={'/sign-in'}>
          <Button size="lg">Get Started</Button>
        </Link>
      </div>
    </main>
  );
}
