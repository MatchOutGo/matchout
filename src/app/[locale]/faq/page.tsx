'use client'

import { useState, useEffect } from 'react'
import { ChevronDown } from 'lucide-react'
import { createClient } from '@/utils/supabase/client'
import { useLocale } from 'next-intl'

export default function FAQPage() {
  const [faqs, setFaqs] = useState<{ q: string, a: string }[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const locale = useLocale()

  useEffect(() => {
    const fetchFaqs = async () => {
      const supabase = createClient()
      const { data } = await supabase.from('site_settings').select('value').eq('key', `faq_items_${locale}`).single()
      if (data?.value) {
        try { setFaqs(JSON.parse(data.value)) } catch (e) {}
      }
      setIsLoading(false)
    }
    fetchFaqs()
  }, [locale])

  return (
    <div className="max-w-3xl mx-auto py-12 px-4">
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">FAQ & Pomoc</h1>
      </div>

      {isLoading ? (
        <div className="text-center text-gray-500">Ładowanie...</div>
      ) : faqs.length === 0 ? (
        <div className="text-center text-gray-500">Brak pytań.</div>
      ) : (
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <FAQItem key={index} question={faq.q} answer={faq.a} />
          ))}
        </div>
      )}
    </div>
  )
}

function FAQItem({ question, answer }: { question: string, answer: string }) {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden transition-all">
      <button onClick={() => setIsOpen(!isOpen)} className="w-full flex items-center justify-between p-6 text-left focus:outline-none hover:bg-gray-50 transition-colors">
        <span className="font-semibold text-gray-900 pr-4">{question}</span>
        <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && <div className="px-6 pb-6 text-gray-600 leading-relaxed animate-in slide-in-from-top-2 fade-in duration-200">{answer}</div>}
    </div>
  )
}