/* eslint-disable @typescript-eslint/no-explicit-any */

import { Suspense } from 'react';
import { createClient } from '@/utils/supabase/server';
import { redirect } from 'next/navigation';
import { connection } from 'next/server';
import Link from 'next/link'; 
import { LayoutDashboard, Users, FileText, AlertTriangle, Settings2, Settings } from 'lucide-react';

async function AdminAuthGuard({ children }: { children: React.ReactNode }) {
  await connection();
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect('/login');

  const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single();

  if (profile?.role !== 'admin') {
    redirect('/');
  }

  return <>{children}</>;
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col md:flex-row gap-8">
      <aside className="w-full md:w-64 shrink-0">
        <nav className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100 space-y-1 sticky top-24">
          <Link href="/admin" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 text-gray-700 font-medium transition-colors">
            <LayoutDashboard className="w-5 h-5 text-gray-400" /> Dashboard
          </Link>
          <Link href="/admin/users" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 text-gray-700 font-medium transition-colors">
            <Users className="w-5 h-5 text-gray-400" /> Użytkownicy
          </Link>
          <Link href="/admin/listings" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 text-gray-700 font-medium transition-colors">
            <FileText className="w-5 h-5 text-gray-400" /> Ogłoszenia
          </Link>
          <Link href="/admin/complaints" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 text-gray-700 font-medium transition-colors">
            <AlertTriangle className="w-5 h-5 text-gray-400" /> Zgłoszenia
          </Link>
          <Link href="/admin/dictionaries" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 text-gray-700 font-medium transition-colors">
            <Settings2 className="w-5 h-5 text-gray-400" /> Słowniki
          </Link>
          <Link href="/admin/settings" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 text-gray-700 font-medium transition-colors">
            <Settings className="w-5 h-5 text-gray-400" /> Ustawienia
          </Link>
        </nav>
      </aside>

      <main className="flex-1 min-w-0">
        <Suspense fallback={<div className="text-center py-20 text-gray-500">Sprawdzanie uprawnień...</div>}>
          <AdminAuthGuard>
            {children}
          </AdminAuthGuard>
        </Suspense>
      </main>
    </div>
  );
}