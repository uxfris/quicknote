import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Link from 'next/link';
import { currentUser } from '@clerk/nextjs/server';
import { SignOutButton } from '@clerk/nextjs';
import { Button } from '../ui/button';

export default async function Navbar() {
  const user = await currentUser();

  function getInitials(name?: string | null) {
    if (!name) return '?';

    const letters = name
      .trim()
      .split(/\s+/)
      .map((word) => word[0])
      .join('')
      .slice(0, 2);

    return letters.toUpperCase() || '?';
  }

  return (
    <nav className="border-b px-6 py-4 bg-white">
      <div className="flex items-center justify-between w-full">
        <Link href="/" className="text-lg font-bold">
          QuickNote
        </Link>
        <div className="flex items-center justify-center gap-4">
          <div className="flex items-center justify-center gap-2">
            <Avatar className="size-6">
              <AvatarImage src={user?.imageUrl} />
              <AvatarFallback>{getInitials(user?.fullName)}</AvatarFallback>
            </Avatar>
            <p>{user?.fullName}</p>
          </div>
          <SignOutButton>
            <Button variant="outline">Sign out</Button>
          </SignOutButton>
        </div>
      </div>
    </nav>
  );
}
