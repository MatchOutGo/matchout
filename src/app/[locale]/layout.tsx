/* eslint-disable @typescript-eslint/no-explicit-any */

import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { createClient } from "@/utils/supabase/server";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import HeaderClient from "./HeaderClient";
import BanBanner from "@/components/BanBanner";
import type { Metadata } from "next";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Metadata' });

  return {
    metadataBase: new URL('https://www.snowandgo.pl'), 
    title: t('title'),
    description: t('description'),
    // --- ДОБАВЛЯЕМ КАНОНИЧЕСКИЙ URL ---
    alternates: {
      canonical: '/',
    },
    openGraph: {
      title: t('title'),
      description: t('description'),
      url: 'https://www.snowandgo.pl',
      siteName: 'Snow&Go',
      images: [
        {
          url: '/og-image.jpg', 
          width: 1200,
          height: 630,
          alt: 'Snow&Go Logo',
        },
      ],
      locale: locale === 'pl' ? 'pl_PL' : locale === 'uk' ? 'uk_UA' : 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: t('title'),
      description: t('description'),
      images: ['/og-image.jpg'],
    },
  };
}

async function Header() {
  await connection();
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  let profile = null;
  let unreadCount = 0;
  let notifCount = 0;
  let activeBan = null;

  if (user) {
    const { data } = await supabase.from('profiles').select('first_name, avatar_url, phone, role, is_banned').eq('id', user.id).single();
    profile = data;

    if (profile?.is_banned) {
      const { data: ban } = await supabase.from('blacklist').select('reason, expires_at').eq('user_id', user.id).order('created_at', { ascending: false }).limit(1).maybeSingle();
      activeBan = ban || { reason: "Naruszenie regulaminu (szczegóły u administratora)", expires_at: null };
    }

    const { data: count } = await supabase.rpc('get_unread_messages_count');
    unreadCount = count || 0;

    const { count: nCount } = await supabase.from('notifications').select('*', { count: 'exact', head: true }).eq('user_id', user.id).eq('is_read', false);
    notifCount = nCount || 0;
  }

  const isProfileIncomplete = !!(user && (!profile?.first_name || profile?.phone === 'BRAK' || !profile?.phone));

  return (
    <>
      {activeBan && <BanBanner reason={activeBan.reason} expiresAt={activeBan.expires_at} />}
      <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-xl border-b border-gray-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-xl font-bold text-gray-900 group-hover:text-[#0066cc] transition-colors">Snow&Go</span>
          </Link>
          <HeaderClient
            user={user}
            profile={profile}
            unreadCount={unreadCount}
            notifCount={notifCount}
            isProfileIncomplete={isProfileIncomplete}
          />
        </div>
      </header>
    </>
  );
}

function HeaderSkeleton() {
  return <header className="h-16 bg-white/70 border-b border-gray-200/50"></header>;
}

async function LocaleLayoutContent({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  const messages = await getMessages();
  const t = await getTranslations('Footer');

  return (
    <NextIntlClientProvider messages={messages} locale={locale}>
      <Suspense fallback={<HeaderSkeleton />}>
        <Header />
      </Suspense>
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-[calc(100vh-16rem)]">
        {children}
      </main>

      <footer className="border-t border-gray-200/50 bg-white mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row justify-between items-center gap-8 text-sm text-gray-500">
          
          <div className="flex flex-col items-center md:items-start gap-2">
            <p className="font-semibold text-gray-900 text-lg">Snow&Go</p>
            <p>© 2026 Snow&Go. {t('rights')}</p>
          </div>

          <div className="flex flex-wrap justify-center md:justify-end gap-x-8 gap-y-3 font-medium">
            <Link href="/contact" className="hover:text-[#0066cc] transition-colors">{t('contact')}</Link>
            <Link href="/faq" className="hover:text-[#0066cc] transition-colors">{t('faq')}</Link>
            <Link href="/terms" className="hover:text-[#0066cc] transition-colors">{t('terms')}</Link>
            <Link href="/privacy" className="hover:text-[#0066cc] transition-colors">{t('privacy')}</Link>
            <button 
              onClick={() => {
                document.cookie = "cookie_consent=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
                window.location.reload();
              }} 
              className="hover:text-[#0066cc] transition-colors"
            >
              {t('cookieSettings')}
            </button>
          </div>
          
        </div>
      </footer>
    </NextIntlClientProvider>
  );
}

export default function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-gray-500">Ładowanie...</div>}>
      <LocaleLayoutContent params={params}>
        {children}
      </LocaleLayoutContent>
    </Suspense>
  );
}