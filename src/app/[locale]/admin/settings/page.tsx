/* eslint-disable @typescript-eslint/no-explicit-any */

'use client'

import { useState, useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';
import { saveSettings } from './actions'; 
import FAQManager from '@/components/FAQManager';
import { Loader2 } from 'lucide-react';

function SettingsForm() {
  const [activeTab, setActiveTab] = useState<'pl' | 'en' | 'uk'>('pl');
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchSettings = async () => {
      const supabase = createClient();
      const { data } = await supabase.from('site_settings').select('*');
      const s: Record<string, string> = {};
      data?.forEach(item => { s[item.key] = item.value || ''; });
      setSettings(s);
      setIsLoading(false);
    };
    fetchSettings();
  }, []);

  const getVal = (key: string) => settings[key] || '';
  
  const getFaqs = (lang: string) => {
    try { return JSON.parse(getVal(`faq_items_${lang}`)) || []; } catch { return []; }
  };

  if (isLoading) return <div className="text-center py-20 text-gray-500"><Loader2 className="w-8 h-8 animate-spin mx-auto mb-2"/> Ładowanie ustawień...</div>;

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-gray-900">Ustawienia serwisu</h1>
          <p className="text-gray-500 mt-1">Zarządzaj treściami na stronie głównej, kontaktem i FAQ.</p>
        </div>
        
        {/* ТАБЫ ЯЗЫКОВ */}
        <div className="flex bg-gray-100 p-1 rounded-xl">
          {['pl', 'en', 'uk'].map((lang) => (
            <button 
              key={lang}
              type="button"
              onClick={() => setActiveTab(lang as any)}
              className={`px-6 py-2 rounded-lg text-sm font-bold uppercase transition-all ${activeTab === lang ? 'bg-white text-[#0066cc] shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
            >
              {lang}
            </button>
          ))}
        </div>
      </div>

      <form action={saveSettings} className="space-y-8">
        
        <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-1">FAQ ({activeTab.toUpperCase()})</h2>
            <p className="text-sm text-gray-500">Dodawaj, edytuj i usuwaj pytania dla języka: {activeTab.toUpperCase()}.</p>
          </div>
          <FAQManager 
            key={activeTab} 
            lang={activeTab}
            initialFaqs={getFaqs(activeTab)} 
          />
        </div>

        <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-1">Dane kontaktowe</h2>
            <p className="text-sm text-gray-500">Informacje wyświetlane na stronie /contact.</p>
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Adres e-mail (wspólny dla wszystkich)</label>
            <input 
              name="contact_email" 
              defaultValue={getVal('contact_email')} 
              placeholder="contact@snowandgo.pl"
              className="w-full bg-[#f5f5f7] border-none rounded-xl px-4 py-3 text-[15px] outline-none focus:ring-2 focus:ring-[#0066cc]/50" 
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Godziny pracy ({activeTab.toUpperCase()})</label>
            <input 
              name={`contact_hours_${activeTab}`}
              defaultValue={getVal(`contact_hours_${activeTab}`)} 
              placeholder="np. Codziennie od 12:00 do 18:00"
              className="w-full bg-[#f5f5f7] border-none rounded-xl px-4 py-3 text-[15px] outline-none focus:ring-2 focus:ring-[#0066cc]/50" 
            />
          </div>
        </div>

        <button type="submit" className="w-full py-4 bg-[#0066cc] text-white text-[17px] rounded-full font-medium hover:bg-[#004c99] transition-colors shadow-lg">
          Zapisz ustawienia
        </button>
      </form>
    </div>
  );
}

export default function AdminSettingsPage() {
  return <SettingsForm />;
}