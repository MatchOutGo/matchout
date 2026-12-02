import { createClient } from '@/utils/supabase/server';
import { connection } from 'next/server';
import { getLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { ArrowLeft } from 'lucide-react';

export default async function PrivacyPage() {
  await connection();
  const supabase = await createClient();
  const locale = await getLocale();

  const { data: settings } = await supabase.from('site_settings').select('*');
  const content = settings?.find(s => s.key === `privacy_content_${locale}`)?.value 
    || settings?.find(s => s.key === 'privacy_content_pl')?.value 
    || '<p>Treść w przygotowaniu.</p>';

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <Link href="/" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4 mr-2" /> Wróć
      </Link>
      
      <div className="bg-white p-8 md:p-12 rounded-3xl shadow-[0_4px_24px_rgba(0,0,0,0.04)] border border-gray-100">
        <div 
          className="prose prose-lg max-w-none text-gray-700 prose-headings:text-gray-900 prose-a:text-[#0066cc]"
          dangerouslySetInnerHTML={{ __html: content }} 
        />
      </div>
    </div>
  );
}