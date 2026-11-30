import { Suspense } from 'react';
import { createClient } from '@/utils/supabase/server';
import { connection } from 'next/server';
import { unstable_noStore as noStore } from 'next/cache';
import { Link } from '@/i18n/routing';
import { ArrowLeft } from 'lucide-react';
import SearchFilters from './SearchFilters';

async function SearchPageContent() {
  noStore();
  await connection();
  const supabase = await createClient();
  
  // Сортируем страны по алфавиту прямо в запросе
  const { data: countries } = await supabase
    .from('dictionaries')
    .select('*')
    .eq('category', 'country')
    .eq('is_active', true)
    .order('label_pl', { ascending: true }); // <-- СОРТИРОВКА

  const { data: cities } = await supabase
    .from('dictionaries')
    .select('*')
    .eq('category', 'city')
    .eq('is_active', true)
    .range(0, 2000) 
    .order('label_pl');

  return (
    // ИЗМЕНИЛИ ШИРИНУ С max-w-3xl НА max-w-4xl
    <div className="max-w-4xl mx-auto py-12">
      <Link href="/" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4 mr-2" /> Wróć
      </Link>
      
      <SearchFilters 
        countries={countries || []} 
        cities={cities || []} 
      />
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-gray-500">Ładowanie...</div>}>
      <SearchPageContent />
    </Suspense>
  );
}