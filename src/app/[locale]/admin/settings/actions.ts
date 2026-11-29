'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function saveSettings(formData: FormData) {
  const supabase = await createClient()
  
  const contact_email = formData.get('contact_email') as string
  
  // Собираем все поля
  const updates = [
    { key: 'contact_email', value: contact_email },
    { key: 'faq_items_pl', value: formData.get('faq_items_pl') as string },
    { key: 'faq_items_en', value: formData.get('faq_items_en') as string },
    { key: 'faq_items_uk', value: formData.get('faq_items_uk') as string },
    { key: 'contact_hours_pl', value: formData.get('contact_hours_pl') as string },
    { key: 'contact_hours_en', value: formData.get('contact_hours_en') as string },
    { key: 'contact_hours_uk', value: formData.get('contact_hours_uk') as string },
  ]

  // Твои старые поля (лендинг)
  const landing_text_pl = formData.get('landing_text_pl') as string
  const landing_text_en = formData.get('landing_text_en') as string
  const landing_banner_url = formData.get('landing_banner_url') as string

  if (landing_text_pl) updates.push({ key: 'landing_text_pl', value: landing_text_pl })
  if (landing_text_en) updates.push({ key: 'landing_text_en', value: landing_text_en })
  if (landing_banner_url !== null) updates.push({ key: 'landing_banner_url', value: landing_banner_url })

  for (const update of updates) {
    await supabase.from('site_settings').upsert({ key: update.key, value: update.value }, { onConflict: 'key' })
  }

  revalidatePath('/[locale]/admin/settings')
  revalidatePath('/[locale]/faq')
  revalidatePath('/[locale]/contact')
}