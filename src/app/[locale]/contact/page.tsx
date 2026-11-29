import { createClient } from '@/utils/supabase/server';
import { connection } from 'next/server';
import { getLocale } from 'next-intl/server';

export default async function ContactPage() {
  await connection();
  const supabase = await createClient();
  const locale = await getLocale();
  
  const { data: settings } = await supabase.from('site_settings').select('*');
  
  const email = settings?.find(s => s.key === 'contact_email')?.value || 'contact@snowandgo.pl';
  const hours = settings?.find(s => s.key === `contact_hours_${locale}`)?.value || 'Codziennie od 12:00 do 18:00';

  return (
    <div className="max-w-3xl mx-auto py-12 px-4">
      <div className="bg-white p-8 md:p-12 rounded-3xl shadow-[0_4px_24px_rgba(0,0,0,0.04)] border border-gray-100 text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Kontakt</h1>
        
        <div className="bg-[#f5f5f7] p-8 rounded-2xl inline-block text-left w-full max-w-md">
          <div className="mb-4">
            <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-1">Email</p>
            <a href={`mailto:${email}`} className="text-xl font-medium text-[#0066cc] hover:underline">
              {email}
            </a>
          </div>
          
          <div>
            <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-1">Godziny wsparcia</p>
            <p className="text-lg font-medium text-gray-900">
              {hours}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}