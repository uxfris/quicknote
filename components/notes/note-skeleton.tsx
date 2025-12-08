import { Skeleton } from '../ui/skeleton';

export default function NotesSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-4">
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="flex flex-col justify-between px-5 py-3 bg-white rounded-lg shadow-sm"
        >
          {/* Title */}
          <Skeleton className="h-5 w-3/4 mb-4 rounded-md" />

          {/* Content */}
          <Skeleton className="h-4 w-full mb-2 rounded-md" />
          <Skeleton className="h-4 w-5/6 mb-4 rounded-md" />

          {/* Divider */}
          <div className="border-t mb-4" />

          {/* Date */}
          <Skeleton className="h-3 w-1/3 rounded-md" />
        </div>
      ))}
    </div>
  );
}
