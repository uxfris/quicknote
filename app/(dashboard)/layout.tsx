import Navbar from '@/components/shared/navbar';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'QuickNote - Dashboard',
  description: 'Quicknote - Your Personal Note-taking Assistant',
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <div className="mx-auto w-full max-w-xl px-4 py-6">{children}</div>
      </main>
    </>
  );
}
