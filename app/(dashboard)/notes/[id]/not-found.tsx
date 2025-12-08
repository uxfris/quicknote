import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex flex-col min-h-screen items-center justify-center gap-4 -m-36">
      <h2 className="text-xl font-bold">Not Found</h2>
      <p>Could not find the requested note to edit.</p>
      <Link href="/notes">
        <Button>Return to Notes</Button>
      </Link>
    </main>
  );
}
