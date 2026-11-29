/* eslint-disable @typescript-eslint/no-explicit-any */

import { Suspense } from 'react';
import { createClient } from '@/utils/supabase/server';
import { connection } from 'next/server';
import { getLocale, getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { Search, PlusCircle, ArrowRight, MapPin, Calendar, User } from 'lucide-react';

type ExtraLine = { id: string, text: string, isActive: boolean, animation: string };
type DictItem = { value: string; label_pl: string };

async function LandingContent() {
  await connection();
  const supabase = await createClient();
  const locale = await getLocale();
  const t = await getTranslations('Landing');
  
  const { data: settings } = await supabase.from('site_settings').select('*');
  
  const textKey = locale === 'pl' ? 'landing_text_pl' : 'landing_text_en';
  const landingText = settings?.find(s => s.key === textKey)?.value || t('defaultTitle');
  
  const customBannerUrl = settings?.find(s => s.key === 'landing_banner_url')?.value;
  
  const isVideo = customBannerUrl?.match(/\.(mp4|webm|ogg)$/i);

  const extraLinesKey = locale === 'pl' ? 'landing_extra_lines' : 'landing_extra_lines_en';
  let extraLines: ExtraLine[] = [];
  try {
    const rawExtra = settings?.find(s => s.key === extraLinesKey)?.value;
    if (rawExtra) extraLines = JSON.parse(rawExtra);
  } catch (e) {
    console.error("Ошибка парсинга JSON строк", e);
  }

  const activeLines = extraLines.filter(l => l.isActive);

  const { data: activitiesData } = await supabase.from('dictionaries').select('*').eq('category', 'activity').eq('is_active', true);
  const activities = (activitiesData as DictItem[]) || [];

  const { data: recentListings } = await supabase
    .from('listings')
    .select(`*, profiles!user_id (first_name)`)
    .eq('status', 'published')
    .order('created_at', { ascending: false })
    .limit(3);

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4 overflow-hidden py-4 md:py-8">
      
      {/* БАННЕР */}
      <div className="w-full max-w-4xl mb-6 overflow-hidden rounded-[1.5rem] shadow-xl anim-fade-in bg-gray-100">
        {customBannerUrl ? (
          isVideo ? (
            <video 
              src={customBannerUrl} 
              autoPlay 
              loop 
              muted 
              playsInline 
              className="w-full h-[180px] md:h-[260px] object-cover object-center"
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img 
              src={customBannerUrl} 
              alt="Snow&Go Banner" 
              className="w-full h-[180px] md:h-[260px] object-cover object-center" 
            />
          )
        ) : (
          <video 
            src="/images/activities/banner.mp4"
            autoPlay 
            loop 
            muted 
            playsInline 
            className="w-full h-[180px] md:h-[260px] object-cover object-center"
          />
        )}
      </div>

      <h1 className="text-2xl md:text-4xl font-black text-[#0066cc] tracking-tighter leading-tight max-w-3xl mb-6 anim-fade-in" style={{ animationDelay: '0.2s' }}>
        {landingText}
      </h1>

      {/* КНОПКИ С ОБМЕНЯННЫМИ ЦВЕТАМИ */}
      <div className="flex flex-col sm:flex-row gap-4 w-full max-w-2xl justify-center mb-6 anim-fade-in" style={{ animationDelay: '0.4s' }}>
        
        {/* SZUKAM (Теперь синяя) */}
        <Link href="/search" className="flex-1 flex flex-col items-center justify-center gap-2 bg-[#0066cc] border-2 border-[#0066cc] hover:bg-[#004c99] p-5 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 group">
          <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white group-hover:scale-110 transition-transform">
            <Search className="w-6 h-6" />
          </div>
          <span className="text-xl font-bold text-white">{t('btnSearch')}</span>
          <span className="text-sm text-blue-100 font-medium">{t('btnSearchSub')}</span>
        </Link>

        {/* OFERUJĘ (Теперь светло-голубая) */}
        <Link href="/listings/create" className="flex-1 flex flex-col items-center justify-center gap-2 bg-[#eef4fc] border-2 border-[#0066cc] hover:bg-[#e2eefb] p-5 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 group">
          <div className="w-12 h-12 rounded-full bg-[#0066cc] flex items-center justify-center text-white group-hover:scale-110 transition-transform shadow-sm">
            <PlusCircle className="w-6 h-6" />
          </div>
          <span className="text-xl font-bold text-[#0066cc]">{t('btnOffer')}</span>
          <span className="text-sm text-[#0066cc]/80 font-medium">{t('btnOfferSub')}</span>
        </Link>
      </div>

      <div className="mb-8 anim-fade-in" style={{ animationDelay: '0.5s' }}>
        <Link href="/listings" className="inline-flex items-center justify-center gap-2 bg-white text-[#0066cc] border-2 border-[#0066cc] hover:bg-[#0066cc] hover:text-white px-8 py-3 rounded-full font-bold transition-all shadow-sm w-full sm:w-auto">
          {t('seeMore')} <ArrowRight className="w-5 h-5" />
        </Link>
      </div>

      {activeLines.length > 0 && (
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 max-w-4xl mx-auto mb-10">
          <div className="flex flex-col gap-2 flex-1 md:text-right">
            {activeLines.map((line, index) => {
              let animClass = 'anim-fade-in';
              if (line.animation === 'slide-left') animClass = 'anim-slide-left';
              if (line.animation === 'slide-right') animClass = 'anim-slide-right';

              return (
                <div 
                  key={line.id}
                  className={`text-sm md:text-base text-gray-700 font-medium ${animClass}`}
                  style={{ animationDelay: `${0.6 + index * 0.2}s` }} 
                >
                  {line.text}
                </div>
              );
            })}
          </div>

          <div className="hidden md:block w-[2px] h-24 bg-gray-300 rounded-full shrink-0 anim-fade-in" style={{ animationDelay: '1.2s' }}></div>

          <div className="flex-1 text-center md:text-left anim-fade-in" style={{ animationDelay: '1.4s' }}>
            <p className="text-lg md:text-xl font-bold text-gray-900 leading-tight">
              W Snow&Go znajdziesz wszystko w jednym miejscu.
            </p>
          </div>
        </div>
      )}

      {/* ИЗМЕНЕННЫЙ БЛОК QR (PWA) */}
      <div 
        className="flex flex-col sm:flex-row items-center gap-4 bg-white p-4 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.05)] border border-gray-100 mb-12 anim-fade-in hover:shadow-lg transition-shadow duration-300"
        style={{ animationDelay: '1.6s' }}
      >
        <div className="bg-white p-1.5 rounded-xl border border-gray-100 shadow-sm shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://snowandgo.pl"
            alt="QR Code"
            className="w-16 h-16 rounded-lg"
          />
        </div>
        <div className="text-center sm:text-left pr-2">
          <p className="text-base font-bold text-gray-900 mb-0.5">Dodaj do ekranu głównego</p>
          <p className="text-xs text-gray-500 leading-tight">Zeskanuj kod telefonem i korzystaj z Snow&Go jak z aplikacji!</p>
        </div>
      </div>

      {recentListings && recentListings.length > 0 && (
        <div className="w-full max-w-5xl anim-fade-in" style={{ animationDelay: '1.8s' }}>
          <div className="flex flex-col md:flex-row justify-between items-center mb-6 border-b border-gray-200 pb-4 gap-4">
            <h2 className="text-2xl font-bold text-gray-900">{t('recentOffers')}</h2>
            <Link href="/listings" className="text-[#0066cc] font-semibold hover:text-[#004c99] transition-colors flex items-center gap-2 bg-indigo-50 px-5 py-2.5 rounded-full">
              {t('seeMore')} <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {recentListings.map((listing: any) => {
              const activityLabel = activities.find(a => a.value === listing.activity)?.label_pl || listing.activity;
              const author = Array.isArray(listing.profiles) ? listing.profiles[0] : listing.profiles;
              
              // ДОБАВЛЕН ГОД
              const dateStartFormatted = listing.date_start ? new Date(listing.date_start).toLocaleDateString(locale === 'pl' ? 'pl-PL' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '';
              const dateEndFormatted = listing.date_end ? new Date(listing.date_end).toLocaleDateString(locale === 'pl' ? 'pl-PL' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '';

              return (
                <Link 
                  href={`/listings/${listing.id}`} 
                  key={listing.id} 
                  className="bg-white rounded-3xl shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.08)] transition-all duration-300 cursor-pointer flex flex-col overflow-hidden group border border-gray-100"
                >
                  <div className="relative h-40 w-full bg-gray-100 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={listing.cover_image || `/images/activities/${listing.activity}1.jpg`} alt={listing.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full text-[11px] font-bold text-gray-900 shadow-sm uppercase tracking-wide">
                      {activityLabel}
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3 line-clamp-2 tracking-tight group-hover:text-[#0066cc] transition-colors">
                      {listing.title}
                    </h3>
                    
                    <div className="space-y-2 text-[13px] text-gray-500 flex-1">
                      {listing.cities && listing.cities.length > 0 && (
                        <div className="flex items-center gap-2">
                          <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                          <span className="truncate">{listing.cities.join(', ')}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                        <span>{dateStartFormatted} — {dateEndFormatted}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <User className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                        <span>{author?.first_name || t('userFallback')}</span>
                      </div>
                    </div>

                    {/* ДОБАВЛЕНЫ МЕСТА И ЦЕНА */}
                    <div className="pt-3 mt-4 border-t border-gray-100 flex items-center justify-between">
                      <span className="text-[12px] font-semibold text-[#0066cc] bg-indigo-50 px-2.5 py-1 rounded-md">
                        {listing.current_participants} / {listing.max_participants} osób
                      </span>
                      {(listing.fixed_price_no_meals || listing.fixed_price_with_meals) && (
                        <span className="text-sm font-bold text-gray-900">
                          {listing.fixed_price_no_meals || listing.fixed_price_with_meals} zł
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}

    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<div className="min-h-[80vh] flex items-center justify-center text-gray-500">Ładowanie...</div>}>
      <LandingContent />
    </Suspense>
  );
}