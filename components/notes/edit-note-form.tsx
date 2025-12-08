'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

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
import { formSchema } from '@/lib/note-schema';
import { MAX_CHARS } from '@/lib/constants';
import { useActionState, useEffect } from 'react';
import { toast } from 'sonner';

const initialState = { success: false, message: '' };

export function EditNoteForm({
  note,
}: {
  note: { id: string; title: string; content: string | null };
}) {
  const updateNoteWithId = updateNote.bind(null, note.id);
  const [state, formAction] = useActionState(updateNoteWithId, initialState);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: note.title ?? '',
      content: note.content ?? '',
    },
  });

  useEffect(() => {
    if (!state.success && state.message) {
      toast.error(state.message);
    }
  }, [state]);

  return (
    <Form {...form}>
      <form action={formAction} className="space-y-8">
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
