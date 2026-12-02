'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function saveSettings(formData: FormData) {
  const supabase = await createClient()
  
  // 1. Проверяем, что пользователь - админ
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Brak autoryzacji' }
  
  const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single()
  if (profile?.role !== 'admin') return { error: 'Brak uprawnień administratora' }

  // 2. Собираем данные
  const updates: { key: string, value: string }[] = []
  const showLang = formData.get('show_language_switcher') === 'true' ? 'true' : 'false'
  updates.push({ key: 'show_language_switcher', value: showLang })

  formData.forEach((value, key) => {
    if (key.startsWith('$ACTION') || key === 'show_language_switcher') return
    if (typeof value === 'string') updates.push({ key, value })
  })

  // 3. Сохраняем в базу
  for (const update of updates) {
    const { error } = await supabase.from('site_settings').upsert(
      { key: update.key, value: update.value }, 
      { onConflict: 'key' }
    )
    if (error) {
      console.error("Ошибка сохранения:", error)
      return { error: error.message }
    }
  }

  // 4. Обновляем кэш всех страниц, чтобы изменения применились
  revalidatePath('/', 'layout')
  return { success: true }
}