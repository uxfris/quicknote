import Link from 'next/link';
import { Button } from '../ui/button';
import { Spinner } from '../ui/spinner';
import { useFormStatus } from 'react-dom';

export function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <div className="flex items-center gap-4">
      <Button type="submit">
        {pending && <Spinner />}
        {pending ? 'Saving...' : 'Save Note'}
      </Button>
      <Link href={'/notes'}>
        <Button variant="ghost">Cancel</Button>
      </Link>
    </div>
  );
}
