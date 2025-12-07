import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

import { format, formatDistanceToNow } from 'date-fns';

export function formatDate(date: Date) {
  return format(new Date(date), 'MMM d, yyyy');
}

export function fromNow(date: Date) {
  return formatDistanceToNow(new Date(date), {
    addSuffix: true,
  });
}
