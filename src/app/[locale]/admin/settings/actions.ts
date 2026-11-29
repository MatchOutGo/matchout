'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function saveSettings(formData: FormData) {
  const supabase = await createClient()
  
  // Собираем абсолютно все данные из формы
  const updates: { key: string, value: string }[] = []

  formData.forEach((value, key) => {
    // Пропускаем служебные поля, если они есть (например, $ACTION_ID)
    if (key.startsWith('$ACTION')) return
    
    if (typeof value === 'string') {
      updates.push({ key, value })
    }
  })

  // Отправляем в базу пачкой
  for (const update of updates) {
    await supabase.from('site_settings').upsert(
      { key: update.key, value: update.value }, 
      { onConflict: 'key' }
    )
  }

  revalidatePath('/[locale]/admin/settings')
  revalidatePath('/[locale]/faq')
  revalidatePath('/[locale]/contact')
  revalidatePath('/[locale]')
}