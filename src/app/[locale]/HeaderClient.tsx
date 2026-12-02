'use client'

import { useEffect, useMemo, useTransition } from 'react'
import { useRouter, usePathname, Link } from '@/i18n/routing'
import { useLocale, useTranslations } from 'next-intl'
import { createClient } from '@/utils/supabase/client'
import { MessageCircle, Bell, LogOut, ChevronDown } from 'lucide-react'
import { User } from '@supabase/supabase-js'

type Profile = {
  first_name: string | null
  avatar_url: string | null
  phone: string | null
  role: string | null
  is_banned: boolean | null
}

export default function HeaderClient({ 
  user, profile, unreadCount, notifCount, isProfileIncomplete, showLanguageSwitcher = true
}: { 
  user: User | null, 
  profile: Profile | null, 
  unreadCount: number, 
  notifCount: number,
  isProfileIncomplete: boolean,
  showLanguageSwitcher?: boolean
}) {
  const router = useRouter()
  const pathname = usePathname()
  const locale = useLocale()
  const t = useTranslations('Nav')
  const [isPending, startTransition] = useTransition()
  
  // БЕЗОПАСНОЕ СОЗДАНИЕ КЛИЕНТА
  const supabase = useMemo(() => {
    try {
      return createClient()
    } catch (error) {
      console.error("Ошибка инициализации Supabase на клиенте:", error)
      return null
    }
  }, [])

  useEffect(() => {
    if (!user || !supabase) return;
    const channel = supabase.channel('global_messages')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages' }, (payload) => {
        if (payload.new.sender_id !== user.id) router.refresh()
      })
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'notifications' }, (payload) => {
        if (payload.new.user_id === user.id) router.refresh()
      })
      .subscribe()
    return () => { supabase.removeChannel(channel) }
  }, [user, supabase, router])

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const nextLocale = e.target.value;
    startTransition(() => {
      router.replace(pathname, { locale: nextLocale });
    });
  }

  const handleLogout = async () => {
    if (supabase) {
      await supabase.auth.signOut()
    }
    router.refresh()
    router.push('/')
  }

  return (
    <nav className="flex items-center gap-3 sm:gap-5">
      {user ? (
        <>
          {profile?.is_banned ? (
            <span className="hidden sm:block text-[13px] font-bold text-red-600 bg-red-50 px-3 py-1.5 rounded-full border border-red-100">
              {t('blocked')}
            </span>
          ) : isProfileIncomplete ? (
            <Link href="/profile" className="hidden sm:flex items-center gap-2 text-[13px] font-medium text-red-600 bg-red-50 px-3 py-1.5 rounded-full animate-pulse border border-red-100">
              {t('completeProfile')}
            </Link>
          ) : null}
          
          <Link href="/chats" className="relative text-gray-500 hover:text-gray-900 transition-colors">
            <MessageCircle className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white ring-2 ring-white animate-in zoom-in">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </Link>

          <Link href="/notifications" className="relative text-gray-500 hover:text-gray-900 transition-colors">
            <Bell className="w-5 h-5" />
            {notifCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white ring-2 ring-white animate-in zoom-in">
                {notifCount > 9 ? '9+' : notifCount}
              </span>
            )}
          </Link>

          {showLanguageSwitcher && (
            <div className="relative">
              <select 
                value={locale} 
                onChange={handleLanguageChange}
                disabled={isPending}
                className="appearance-none text-[13px] font-bold text-gray-500 hover:text-gray-900 uppercase border border-gray-200 pl-2.5 pr-7 py-1 rounded-md bg-white shadow-sm cursor-pointer outline-none transition-colors disabled:opacity-50"
              >
                <option value="pl">PL</option>
                <option value="en">EN</option>
                <option value="uk">UA</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-1.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          )}

          <Link href="/profile" className="flex items-center gap-2 hover:opacity-70 transition-opacity">
            <span className="text-[14px] font-medium text-gray-900 hidden sm:block">
              {profile?.first_name || t('profile')}
            </span>
            <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center font-medium text-gray-600 overflow-hidden ring-2 ring-transparent hover:ring-[#0066cc] transition-all">
              {profile?.avatar_url ? (
                <img src={profile.avatar_url} alt="Avatar" className="w-full h-full object-cover" />
              ) : (
                profile?.first_name?.charAt(0) || user.email?.charAt(0)
              )}
            </div>
          </Link>

          <button onClick={handleLogout} className="text-gray-400 hover:text-red-500 transition-colors p-1" title="Wyloguj">
            <LogOut className="w-5 h-5" />
          </button>
        </>
      ) : (
        <>
          {showLanguageSwitcher && (
            <div className="relative">
              <select 
                value={locale} 
                onChange={handleLanguageChange}
                disabled={isPending}
                className="appearance-none text-[13px] font-bold text-gray-500 hover:text-gray-900 uppercase border border-gray-200 pl-2.5 pr-7 py-1 rounded-md bg-white shadow-sm cursor-pointer outline-none transition-colors disabled:opacity-50"
              >
                <option value="pl">PL</option>
                <option value="en">EN</option>
                <option value="uk">UA</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-1.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          )}

          <Link href="/login" className="text-[14px] font-medium text-white bg-[#0066cc] hover:bg-[#004c99] px-6 py-2.5 rounded-full transition-colors shadow-sm">
            {t('login')}
          </Link>
        </>
      )}
    </nav>
  )
}