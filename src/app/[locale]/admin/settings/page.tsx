import { Suspense } from 'react';
import { createClient } from '@/utils/supabase/server';
import { connection } from 'next/server';
import SettingsForm from './SettingsForm';

async function SettingsContent() {
  await connection();
  const supabase = await createClient();

  // Сервер безопасно скачивает настройки (без 401 ошибок)
  const { data: settings } = await supabase.from('site_settings').select('*');
  
  const initialSettings: Record<string, string> = {};
  settings?.forEach(item => { initialSettings[item.key] = item.value || ''; });

  return <SettingsForm initialSettings={initialSettings} />;
}

export default function AdminSettingsPage() {
  return (
    <Suspense fallback={<div className="text-center py-20 text-gray-500">Ładowanie ustawień...</div>}>
      <SettingsContent />
    </Suspense>
  );
}