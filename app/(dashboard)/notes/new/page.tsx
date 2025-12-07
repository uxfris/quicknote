import { NoteForm } from '@/components/notes/notes-form';

export default function NewNote() {
  return (
    <div className="space-y-6">
      <h1 className="text-xl font-bold">Add a new note</h1>
      <NoteForm />
    </div>
  );
}
