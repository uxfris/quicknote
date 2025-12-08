import { getDetailNote } from '@/app/actions/note-action';
import { EditNoteForm } from '@/components/notes/edit-note-form';
import { notFound } from 'next/navigation';

export default async function EditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const note = await getDetailNote(id);

  if (!note) {
    notFound();
  }
  return (
    <div className="space-y-6">
      <h1 className="font-bold text-xl">Edit Note</h1>
      <EditNoteForm note={note} />
    </div>
  );
}
