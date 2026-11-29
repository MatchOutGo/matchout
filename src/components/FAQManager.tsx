'use client'

import { useState, useEffect } from 'react'
import { Plus, Trash2 } from 'lucide-react'

type FAQItem = { q: string, a: string }

export default function FAQManager({ initialFaqs, lang }: { initialFaqs: FAQItem[], lang: string }) {
  const [faqs, setFaqs] = useState<FAQItem[]>(initialFaqs || [])

  const addFaq = () => setFaqs([...faqs, { q: '', a: '' }])
  const removeFaq = (index: number) => setFaqs(faqs.filter((_, i) => i !== index))
  const updateFaq = (index: number, field: 'q' | 'a', value: string) => {
    const newFaqs = [...faqs]
    newFaqs[index][field] = value
    setFaqs(newFaqs)
  }

  return (
    <div className="space-y-4">
      {/* Скрытый инпут с привязкой к языку */}
      <input type="hidden" name={`faq_items_${lang}`} value={JSON.stringify(faqs)} />
      
      {faqs.map((faq, index) => (
        <div key={index} className="bg-gray-50 p-4 rounded-xl border border-gray-200 relative">
          <button 
            type="button" 
            onClick={() => removeFaq(index)}
            className="absolute top-2 right-2 p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
          
          <div className="space-y-3 pr-8">
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Pytanie ({lang.toUpperCase()})</label>
              <input 
                value={faq.q} 
                onChange={(e) => updateFaq(index, 'q', e.target.value)} 
                className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#0066cc]" 
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Odpowiedź ({lang.toUpperCase()})</label>
              <textarea 
                rows={2}
                value={faq.a} 
                onChange={(e) => updateFaq(index, 'a', e.target.value)} 
                className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#0066cc]" 
              />
            </div>
          </div>
        </div>
      ))}
      
      <button 
        type="button" 
        onClick={addFaq}
        className="w-full py-3 border-2 border-dashed border-gray-300 rounded-xl text-gray-600 font-medium hover:border-[#0066cc] hover:text-[#0066cc] transition-colors flex items-center justify-center gap-2"
      >
        <Plus className="w-4 h-4" /> Dodaj nowe pytanie
      </button>
    </div>
  )
}