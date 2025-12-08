import { getNotes } from '@/app/actions/note-action';
import { Button } from '@/components/ui/button';
import { formatDate, sleep } from '@/lib/utils';
import Link from 'next/link';

export default async function NoteList() {
  await sleep(2000);
  const notes = await getNotes();
  if (notes.length === 0) {
    return (
      <div>
        <h3>It's a little quiet here…</h3>
        <p>Your notes will show up here once you start writing.</p>
        <Button>Write a note</Button>
      </div>
    );
  }
  return (
    <div className="grid grid-cols-2 gap-4">
      {notes.map((note) => (
        <Link
          href={`/notes/${note.id}`}
          key={note.id}
          className="flex flex-col justify-between px-5 py-3 bg-white rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300 cursor-pointer"
        >
          <h4 className="font-semibold mb-4">{note.title}</h4>
          <p className="mb-4 text-md text-muted-foreground truncate">{note.content}</p>
          <div className="border-t border mb-4" />
          <p className="text-sm ">{formatDate(note.createdAt)}</p>
        </Link>
      ))}
    </div>
  );
  return;
}
