'use client';

import { Button } from '@/components/ui/button';
import { SignInButton } from '@clerk/clerk-react';
import { useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function Home() {
  const { isSignedIn } = useUser();

  const router = useRouter();
  useEffect(() => {
    if (isSignedIn) {
      router.push('/notes');
    }
  }, [isSignedIn, router]);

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
        <SignInButton mode="modal" fallbackRedirectUrl="/notes">
          <Button size="lg">Get Started</Button>
        </SignInButton>
      </div>
    </main>
  );
}
