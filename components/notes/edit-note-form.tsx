'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

const MAX_CHARS = 2000;

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { updateNote } from '@/app/actions/note-action';
import { SubmitButton } from './submit-button';

const formSchema = z.object({
  title: z.string().min(2, {
    message: 'Title must be at least 2 characters.',
  }),
  content: z
    .string()
    .min(2, {
      message: 'Title must be at least 2 characters.',
    })
    .max(MAX_CHARS),
});

export function EditNoteForm({
  note,
}: {
  note: { id: string; title: string; content: string | null };
}) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: note.title ?? '',
      content: note.content ?? '',
    },
  });

  const updateNoteWithId = updateNote.bind(null, note.id);

  return (
    <Form {...form}>
      <form action={updateNoteWithId} className="space-y-8">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Title</FormLabel>
              <FormControl>
                <Input placeholder="What's on your mind?" {...field} />
              </FormControl>
              {/* <FormDescription>Add a title.</FormDescription> */}
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="content"
          render={({ field }) => {
            const length = field.value?.length ?? 0;
            return (
              <FormItem>
                <FormLabel>Content</FormLabel>
                <FormControl>
                  <textarea
                    maxLength={MAX_CHARS}
                    placeholder="Let the ideas flow. No pressure."
                    className="min-h-[200px] resize-none border border-border p-2 rounded-lg text-sm"
                    {...field}
                  />
                </FormControl>
                <div className={cn('text-right text-xs', length > MAX_CHARS * 0.9 && 'text-red')}>
                  {length}/{MAX_CHARS}
                </div>

                {/* <FormDescription>Add content.</FormDescription> */}
                <FormMessage />
              </FormItem>
            );
          }}
        />
        <SubmitButton />
      </form>
    </Form>
  );
}
