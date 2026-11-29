/* eslint-disable @typescript-eslint/no-explicit-any */

import { Suspense } from 'react';
import { createClient } from '@/utils/supabase/server';
import { connection } from 'next/server';
import { Users, FileText, AlertTriangle, ShieldBan } from 'lucide-react';

// ❌ УДАЛЕНО: export const dynamic = 'force-dynamic';
// При включенных Cache Components эта директива несовместима.
// Динамичность обеспечивается вызовом connection() внутри Suspense.

async function DashboardStats() {
  await connection();
  const supabase = await createClient();

  const [
    { count: usersCount },
    { count: listingsCount },
    { count: complaintsCount },
    { count: bansCount }
  ] = await Promise.all([
    supabase.from('profiles').select('*', { count: 'exact', head: true }),
    supabase.from('listings').select('*', { count: 'exact', head: true }),
    supabase.from('complaints').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
    supabase.from('blacklist_entries').select('*', { count: 'exact', head: true })
  ]);

  const stats = [
    { title: 'Użytkownicy', value: usersCount || 0, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { title: 'Ogłoszenia', value: listingsCount || 0, icon: FileText, color: 'text-green-600', bg: 'bg-green-50' },
    { title: 'Zgłoszenia', value: complaintsCount || 0, icon: AlertTriangle, color: 'text-orange-600', bg: 'bg-orange-50' },
    { title: 'Zablokowani', value: bansCount || 0, icon: ShieldBan, color: 'text-red-600', bg: 'bg-red-50' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, i) => (
        <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${stat.bg} ${stat.color}`}>
            <stat.icon className="w-7 h-7" />
          </div>
          <div>
            <p className="text-gray-500 text-sm font-medium">{stat.title}</p>
            <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function AdminDashboardPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Przegląd statystyk serwisu Snow&Go.</p>
      </div>

      <Suspense fallback={
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 h-28 animate-pulse flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gray-100"></div>
              <div className="space-y-2">
                <div className="h-4 w-20 bg-gray-100 rounded"></div>
                <div className="h-8 w-12 bg-gray-100 rounded"></div>
              </div>
            </div>
          ))}
        </div>
      }>
        <DashboardStats />
      </Suspense>
    </div>
  );
}