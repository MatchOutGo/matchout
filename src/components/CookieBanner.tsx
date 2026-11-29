/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Cookie } from 'lucide-react'

// Вынесли функцию за пределы компонента, чтобы не было проблем с зависимостями useEffect
const loadAnalyticsScripts = () => {
  if (typeof window === 'undefined') return;
  if (document.getElementById('ga4-script')) return;

  const windowAny = window as any;

  // 1. Google Analytics (GA4)
  const gaScript = document.createElement('script')
  gaScript.id = 'ga4-script'
  gaScript.async = true
  gaScript.src = `https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX` // Замени на свой ID
  document.head.appendChild(gaScript)

  windowAny.dataLayer = windowAny.dataLayer || [];
  function gtag(...args: any[]) {
    windowAny.dataLayer.push(args);
  }
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX'); // Замени на свой ID

  // 2. Meta Pixel (Facebook)
  if (!windowAny.fbq) {
    const n: any = function(...args: any[]) {
      if (n.callMethod) {
        n.callMethod(...args);
      } else {
        n.queue.push(args);
      }
    };
    windowAny.fbq = n;
    if (!windowAny._fbq) windowAny._fbq = n;
    n.push = n;
    n.loaded = true;
    n.version = '2.0';
    n.queue = [];
    
    const t = document.createElement('script');
    t.async = true;
    t.src = 'https://connect.facebook.net/en_US/fbevents.js';
    const s = document.getElementsByTagName('script')[0];
    s.parentNode?.insertBefore(t, s);
  }
  windowAny.fbq('init', '123456789012345'); // Замени на свой Pixel ID
  windowAny.fbq('track', 'PageView');
}

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem('cookie_consent')
    
    if (consent === 'true') {
      loadAnalyticsScripts()
    } else if (!consent) {
      const timer = setTimeout(() => setIsVisible(true), 1000)
      return () => clearTimeout(timer)
    }
  }, [])

  const acceptCookies = () => {
    localStorage.setItem('cookie_consent', 'true')
    loadAnalyticsScripts()
    setIsVisible(false)
  }

  if (!isVisible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[100] p-4 md:p-6 animate-in slide-in-from-bottom-10 fade-in duration-500 ease-out">
      <div className="max-w-4xl mx-auto bg-white/90 backdrop-blur-xl border border-gray-200 shadow-[0_8px_30px_rgba(0,0,0,0.12)] rounded-3xl p-5 md:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        
        <div className="flex items-start gap-4">
          <div className="p-3 bg-blue-50 text-[#0071e3] rounded-2xl shrink-0 hidden sm:block">
            <Cookie className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">Szanujemy Twoją prywatność</h3>
            <p className="text-sm text-gray-500 leading-relaxed max-w-2xl">
              Używamy niezbędnych plików cookies, aby zapewnić prawidłowe działanie serwisu (np. utrzymanie sesji logowania). Kontynuując, akceptujesz naszą <Link href="/privacy" className="text-[#0071e3] hover:underline font-medium">Politykę Prywatności</Link>.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto shrink-0 mt-2 md:mt-0">
          <button 
            onClick={acceptCookies}
            className="w-full md:w-auto px-8 py-3 bg-[#0071e3] text-white rounded-full font-medium hover:bg-[#0077ed] transition-colors shadow-sm whitespace-nowrap"
          >
            Akceptuję
          </button>
        </div>

      </div>
    </div>
  )
}