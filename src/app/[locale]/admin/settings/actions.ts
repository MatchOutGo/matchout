'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function saveSettings(formData: FormData) {
  const supabase = await createClient()
  
  const updates: { key: string, value: string }[] = []

  const showLang = formData.get('show_language_switcher') === 'true' ? 'true' : 'false'
  updates.push({ key: 'show_language_switcher', value: showLang })

  formData.forEach((value, key) => {
    if (key.startsWith('$ACTION') || key === 'show_language_switcher') return
    if (typeof value === 'string') {
      updates.push({ key, value })
    }
  })

  for (const update of updates) {
    const { error } = await supabase.from('site_settings').upsert(
      { key: update.key, value: update.value }, 
      { onConflict: 'key' }
    )
    if (error) {
      console.error("Ошибка сохранения:", error)
      return { error: error.message } // <-- Возвращаем ошибку
    }
  }

  revalidatePath('/', 'layout')
  return { success: true }
}