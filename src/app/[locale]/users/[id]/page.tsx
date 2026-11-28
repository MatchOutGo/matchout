/* eslint-disable @typescript-eslint/no-explicit-any */

import { Suspense } from 'react';
import { createClient } from '@/utils/supabase/server';
import { notFound } from 'next/navigation';
import { connection } from 'next/server';
import Link from 'next/link';
import { MapPin, Calendar, Bus, User as UserIcon, CalendarDays } from 'lucide-react';

async function UserProfileContent({ params }: { params: Promise<{ id: string }> }) {
  await connection();
  const { id } = await params;
  const supabase = await createClient();

  const { data: profile } = await supabase.from('profiles').select('*').eq('id', id).single();
  if (!profile) notFound();

  const { data: listings } = await supabase
    .from('listings')
    .select(`*, profiles!user_id (first_name, avatar_url)`)
    .eq('user_id', id)
    .eq('status', 'published')
    .order('created_at', { ascending: false });

  const displayName = profile.nick || profile.first_name || 'Użytkownik';
  const joinDate = new Date(profile.created_at).toLocaleDateString('pl-PL', { month: 'long', year: 'numeric' });

  return (
    <div className="max-w-5xl mx-auto py-12 px-4">
      
      {/* Шапка профиля */}
      <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-[0_8px_30px_rgba(0,0,0,0.06)] border border-gray-100 flex flex-col md:flex-row items-center md:items-start gap-8 mb-12">
        <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-gray-100 overflow-hidden border-4 border-white shadow-lg shrink-0">
          {profile.avatar_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={profile.avatar_url} alt={displayName} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400 text-5xl font-bold bg-[#f5f5f7]">
              {displayName.charAt(0)}
            </div>
          )}
        </div>
        
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            {displayName}
          </h1>
          {(profile.first_name || profile.last_name) && (
            <p className="text-lg text-gray-500 mb-4">
              {profile.first_name} {profile.last_name}
            </p>
          )}

          <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-6">
            {profile.vehicles && (
              <span className="inline-flex items-center gap-2 bg-[#f5f5f7] px-4 py-2 rounded-xl text-sm font-medium text-gray-700">
                <Bus className="w-4 h-4 text-[#0066cc]" /> {profile.vehicles}
              </span>
            )}
            {profile.trip_frequency && (
              <span className="inline-flex items-center gap-2 bg-[#f5f5f7] px-4 py-2 rounded-xl text-sm font-medium text-gray-700">
                <CalendarDays className="w-4 h-4 text-[#0066cc]" /> {profile.trip_frequency}
              </span>
            )}
            <span className="inline-flex items-center gap-2 bg-[#f5f5f7] px-4 py-2 rounded-xl text-sm font-medium text-gray-700">
              <UserIcon className="w-4 h-4 text-[#0066cc]" /> Od: {joinDate}
            </span>
          </div>

          {profile.bio && (
            <div className="bg-gray-50 p-5 rounded-2xl text-gray-600 italic border border-gray-100">
              &quot;{profile.bio}&quot;
            </div>
          )}
        </div>
      </div>

      {/* Список объявлений */}
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Oferty użytkownika {displayName}</h2>
        <span className="bg-indigo-50 text-[#0066cc] px-4 py-1.5 rounded-full text-sm font-bold">
          {listings?.length || 0} ogłoszeń
        </span>
      </div>

      {!listings || listings.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-gray-100 text-gray-500">
          Ten użytkownik nie ma jeszcze aktywnych ogłoszeń.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {listings.map((listing: any) => {
            const dateStartFormatted = listing.date_start ? new Date(listing.date_start).toLocaleDateString('pl-PL', { day: 'numeric', month: 'short' }) : '';
            const dateEndFormatted = listing.date_end ? new Date(listing.date_end).toLocaleDateString('pl-PL', { day: 'numeric', month: 'short' }) : '';

            return (
              <Link 
                href={`/listings/${listing.id}`} 
                key={listing.id} 
                className="bg-white rounded-3xl shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col overflow-hidden group border border-gray-100"
              >
                <div className="relative h-40 w-full bg-gray-100 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={listing.cover_image || `/images/activities/${listing.activity}1.jpg`} alt={listing.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full text-[11px] font-bold text-gray-900 shadow-sm uppercase tracking-wide">
                    {listing.activity}
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 line-clamp-2 group-hover:text-[#0066cc] transition-colors">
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
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function UserProfilePage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<div className="text-center py-20 text-gray-500">Ładowanie profilu...</div>}>
      <UserProfileContent params={params} />
    </Suspense>
  );
}