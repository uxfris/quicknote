import { SignIn } from '@clerk/nextjs';

export default function SignUp() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <SignIn fallbackRedirectUrl="/notes" />
    </div>
  );
}
