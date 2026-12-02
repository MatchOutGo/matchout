/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { useState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { saveSettings } from './actions'; 
import FAQManager from '@/components/FAQManager';
import { Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button 
      type="submit" 
      disabled={pending} 
      className="w-full py-4 bg-[#0066cc] text-white text-[17px] rounded-full font-medium hover:bg-[#004c99] transition-colors shadow-lg disabled:opacity-70 flex justify-center items-center gap-2"
    >
      {pending && <Loader2 className="w-5 h-5 animate-spin" />}
      {pending ? 'Zapisywanie...' : 'Zapisz ustawienia'}
    </button>
  );
}

export default function SettingsForm({ initialSettings }: { initialSettings: Record<string, string> }) {
  const [activeTab, setActiveTab] = useState<'pl' | 'en' | 'uk'>('pl');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const getVal = (key: string) => initialSettings[key] || '';
  
  const getFaqs = (lang: string) => {
    try { return JSON.parse(getVal(`faq_items_${lang}`)) || []; } catch { return []; }
  };

  const handleAction = async (formData: FormData) => {
    setStatus('idle');
    const result = await saveSettings(formData);
    if (result?.error) {
      setStatus('error');
      setErrorMessage(result.error);
    } else {
      setStatus('success');
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-gray-900">Ustawienia serwisu</h1>
          <p className="text-gray-500 mt-1">Zarządzaj treściami, banerem, FAQ i dokumentami prawnymi.</p>
        </div>
        
        <div className="flex bg-gray-100 p-1 rounded-xl">
          {(['pl', 'en', 'uk'] as const).map((lang) => (
            <button 
              key={lang}
              type="button"
              onClick={() => setActiveTab(lang)}
              className={`px-6 py-2 rounded-lg text-sm font-bold uppercase transition-all ${activeTab === lang ? 'bg-white text-[#0066cc] shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
            >
              {lang}
            </button>
          ))}
        </div>
      </div>

      {status === 'error' && (
        <div className="p-4 bg-red-50 text-red-700 rounded-2xl border border-red-100 flex items-center gap-2">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <p className="text-sm font-medium">Błąd zapisu: {errorMessage}</p>
        </div>
      )}

      {status === 'success' && (
        <div className="p-4 bg-green-50 text-green-700 rounded-2xl border border-green-100 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <p className="text-sm font-medium">Ustawienia zostały zapisane pomyślnie!</p>
        </div>
      )}

      <form action={handleAction} className="space-y-8">
        
        {/* БЛОК ГЛАВНОЙ СТРАНИЦЫ */}
        <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-1">Strona główna ({activeTab.toUpperCase()})</h2>
            <p className="text-sm text-gray-500">Tekst powitalny i baner.</p>
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Główny nagłówek</label>
            <textarea 
              name={`landing_text_${activeTab}`}
              defaultValue={getVal(`landing_text_${activeTab}`)} 
              rows={3}
              className="w-full bg-[#f5f5f7] border-none rounded-xl px-4 py-3 text-[15px] outline-none focus:ring-2 focus:ring-[#0066cc]/50" 
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">URL Banera (wideo lub zdjęcie)</label>
            <input 
              name="landing_banner_url"
              defaultValue={getVal('landing_banner_url')} 
              placeholder="/images/activities/banner.mp4"
              className="w-full bg-[#f5f5f7] border-none rounded-xl px-4 py-3 text-[15px] outline-none focus:ring-2 focus:ring-[#0066cc]/50" 
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Dodatkowe linie tekstu (JSON)</label>
            <textarea 
              name={`landing_extra_lines_${activeTab}`}
              defaultValue={getVal(`landing_extra_lines_${activeTab}`)} 
              rows={4}
              className="w-full font-mono text-sm bg-[#f5f5f7] border-none rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-[#0066cc]/50" 
            />
          </div>

          <div className="pt-4 border-t border-gray-100">
            <label className="flex items-center gap-3 cursor-pointer">
              <input 
                type="checkbox" 
                name="show_language_switcher" 
                value="true"
                defaultChecked={getVal('show_language_switcher') === 'true'}
                className="w-5 h-5 rounded text-[#0066cc] focus:ring-[#0066cc]" 
              />
              <span className="font-medium text-gray-900">Pokaż przełącznik języka w nagłówku</span>
            </label>
          </div>
        </div>

        {/* БЛОК FAQ */}
        <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-1">FAQ ({activeTab.toUpperCase()})</h2>
            <p className="text-sm text-gray-500">Dodawaj, edytuj i usuwaj pytania.</p>
          </div>
          <FAQManager key={activeTab} lang={activeTab} initialFaqs={getFaqs(activeTab)} />
        </div>

        {/* БЛОК ДОКУМЕНТОВ (TERMS & PRIVACY) */}
        <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-1">Dokumenty prawne ({activeTab.toUpperCase()})</h2>
            <p className="text-sm text-gray-500">Wklej tekst w formacie HTML (np. &lt;h2&gt;Nagłówek&lt;/h2&gt;&lt;p&gt;Treść...&lt;/p&gt;).</p>
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Regulamin serwisu</label>
            <textarea 
              name={`terms_content_${activeTab}`}
              defaultValue={getVal(`terms_content_${activeTab}`)} 
              rows={12}
              className="w-full font-mono text-sm bg-[#f5f5f7] border-none rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-[#0066cc]/50" 
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Polityka Prywatności</label>
            <textarea 
              name={`privacy_content_${activeTab}`}
              defaultValue={getVal(`privacy_content_${activeTab}`)} 
              rows={12}
              className="w-full font-mono text-sm bg-[#f5f5f7] border-none rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-[#0066cc]/50" 
            />
          </div>
        </div>

        {/* БЛОК КОНТАКТОВ */}
        <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-1">Dane kontaktowe</h2>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Adres e-mail</label>
            <input name="contact_email" defaultValue={getVal('contact_email')} className="w-full bg-[#f5f5f7] border-none rounded-xl px-4 py-3 text-[15px] outline-none focus:ring-2 focus:ring-[#0066cc]/50" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Godziny pracy ({activeTab.toUpperCase()})</label>
            <input name={`contact_hours_${activeTab}`} defaultValue={getVal(`contact_hours_${activeTab}`)} className="w-full bg-[#f5f5f7] border-none rounded-xl px-4 py-3 text-[15px] outline-none focus:ring-2 focus:ring-[#0066cc]/50" />
          </div>
        </div>

        <SubmitButton />
      </form>
    </div>
  );
}