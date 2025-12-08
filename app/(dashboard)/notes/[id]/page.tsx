import { getDetailNote } from '@/app/actions/note-action';
import { DeleteConfirm } from '@/components/notes/delete-confirm';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export default async function DetailNote({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const note = await getDetailNote(id);

  if (!note) {
    notFound();
  }
  return (
    <div className="space-y-6">
      <div className="space-y-2 border border-border px-6 py-4 rounded-lg">
        <h1 className="font-bold text-xl">{note?.title}</h1>
        <p>{note?.content}</p>
      </div>
      <div className="flex items-center justify-end gap-4">
        <Link href={`/notes/${id}/edit`}>
          <Button>Edit</Button>
        </Link>
        <DeleteConfirm id={id} />
      </div>
    </div>
  );
}
