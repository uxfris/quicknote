import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Link from 'next/link';
import { SignOutButton, useUser } from '@clerk/nextjs';

export default function Navbar() {
  const { user } = useUser();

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
    <nav className="border-b bg-white">
      <div className="flex items-center justify-between w-full">
        <Link href="/" className="text-lg font-bold">
          QuickNote
        </Link>
        <div className="flex items-center justify-center gap-2">
          <Avatar>
            <AvatarImage src={user?.imageUrl} />
            <AvatarFallback>{getInitials(user?.fullName)}</AvatarFallback>
          </Avatar>
          <p>{user?.fullName}</p>
          {/* <Button variant="outline">Sign Out</Button>
           */}
          <SignOutButton />
        </div>
      </div>
    </nav>
  );
}
