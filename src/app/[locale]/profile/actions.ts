'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function updateProfile(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return redirect('/login')

  const firstName = formData.get('firstName') as string
  const lastName = formData.get('lastName') as string
  const phone = formData.get('phone') as string
  const bio = formData.get('bio') as string
  const nick = formData.get('nick') as string
  const vehicles = formData.get('vehicles') as string
  const tripFrequency = formData.get('tripFrequency') as string

  const { error } = await supabase
    .from('profiles')
    .update({ 
      first_name: firstName, 
      last_name: lastName,
      phone, 
      bio,
      nick,
      vehicles,
      trip_frequency: tripFrequency
    })
    .eq('id', user.id)

  if (error) {
    return redirect('/profile?message=' + encodeURIComponent('Błąd zapisu: ' + error.message))
  }

  revalidatePath('/profile')
  revalidatePath('/', 'layout')
  redirect('/profile?message=' + encodeURIComponent('Profil został zaktualizowany.'))
}

export async function uploadAvatar(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return redirect('/login')

  const file = formData.get('avatar') as File
  if (!file) return redirect('/profile')

  const fileExt = file.name.split('.').pop()
  const fileName = `${user.id}-${Math.random()}.${fileExt}`
  const filePath = `${fileName}`

  const { error: uploadError } = await supabase.storage.from('avatars').upload(filePath, file)
  if (uploadError) return redirect('/profile?message=' + encodeURIComponent('Błąd przesyłania avatara.'))

  const { data: { publicUrl } } = supabase.storage.from('avatars').getPublicUrl(filePath)

  await supabase.from('profiles').update({ avatar_url: publicUrl }).eq('id', user.id)
  
  revalidatePath('/profile')
  revalidatePath('/', 'layout')
  redirect('/profile?message=' + encodeURIComponent('Zdjęcie zostało zaktualizowane.'))
}