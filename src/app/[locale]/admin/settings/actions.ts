'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function saveSettings(formData: FormData) {
  const supabase = await createClient()
  
  const updates: { key: string, value: string }[] = []

  // Если галочка стоит, отправляем 'true', если нет - 'false'
  const showLang = formData.get('show_language_switcher') === 'true' ? 'true' : 'false'
  updates.push({ key: 'show_language_switcher', value: showLang })

  formData.forEach((value, key) => {
    if (key.startsWith('$ACTION') || key === 'show_language_switcher') return
    if (typeof value === 'string') {
      updates.push({ key, value })
    }
  })

  for (const update of updates) {
    await supabase.from('site_settings').upsert(
      { key: update.key, value: update.value }, 
      { onConflict: 'key' }
    )
  }

  // Обновляем кэш страниц
  revalidatePath('/[locale]/admin/settings')
  revalidatePath('/[locale]/faq')
  revalidatePath('/[locale]/contact')
  revalidatePath('/[locale]')
}