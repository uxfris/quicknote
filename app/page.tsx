'use client';

import { Button } from '@/components/ui/button';
import { SignInButton } from '@clerk/clerk-react';
import { useUser } from '@clerk/nextjs';
import { useRouter } from 'next/router';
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
    <div>
      <section>
        <h1>Capture fast. Think clearly.</h1>
        <p>
          QuickNote helps you write, organize, and find your thoughts instantly — without
          distractions.
        </p>
        <SignInButton mode="modal" fallbackRedirectUrl="/notes">
          <Button>Get Started</Button>
        </SignInButton>
      </section>
    </div>
  );
}
