/* eslint-disable @typescript-eslint/no-explicit-any */
'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'

type ParsedCost = {
  title: string
  amount: number
  isShared: boolean
}

// РЕГУЛЯРКИ ДЛЯ ОЧИСТКИ (Убрали проверку на телефон)
const URL_REGEX = /(https?:\/\/[^\s]+)|(www\.[^\s]+)/gi;
const DOMAIN_REGEX = /\b[a-zA-Z0-9-]+\.[a-zA-Z]{2,4}\b/gi;
const LONG_DIGITS_REGEX = /\b\d{8,}\b/g;

// --- ЗАГРУЗКА ФОТО ---
export async function uploadListingImage(formData: FormData) {
  const supabase = await createClient()
  const file = formData.get('file') as File
  
  if (!file) return { error: 'Brak pliku' }

  const fileExt = file.name.split('.').pop()
  const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`
  const filePath = `covers/${fileName}`

  const { error: uploadError } = await supabase.storage
    .from('listings')
    .upload(filePath, file)

  if (uploadError) {
    console.error("Błąd przesyłania:", uploadError)
    return { error: 'Wystąpił błąd podczas przesyłania zdjęcia.' }
  }

  const { data: { publicUrl } } = supabase.storage
    .from('listings')
    .getPublicUrl(filePath)

  return { success: true, url: publicUrl }
}

// --- СОЗДАНИЕ ОБЪЯВЛЕНИЯ ---
export async function createListing(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return redirect('/login')

  const { data: profile } = await supabase.from('profiles').select('is_banned').eq('id', user.id).single()
  if (profile?.is_banned) {
    return redirect('/?message=' + encodeURIComponent('Twoje konto jest zablokowane. Nie możesz tworzyć ogłoszeń.'))
  }

  const title = formData.get('title') as string
  
  let rawDescription = formData.get('description') as string || '';
  rawDescription = rawDescription.replace(URL_REGEX, '[ukryty link]');
  rawDescription = rawDescription.replace(DOMAIN_REGEX, '[ukryty link]');
  rawDescription = rawDescription.replace(LONG_DIGITS_REGEX, '[ukryty numer]');
  const description = rawDescription;

  const trip_type = formData.get('trip_type') as string
  const price_type = formData.get('price_type') as string
  
  const fixed_price_no_meals = price_type.includes('fixed_no_meals') ? Number(formData.get('fixed_price_no_meals')) || 0 : null
  const fixed_price_with_meals = price_type.includes('fixed_with_meals') ? Number(formData.get('fixed_price_with_meals')) || 0 : null
  const is_special = formData.get('is_special') === 'true'

  const cover_image = formData.get('cover_image') as string || '/images/activities/1.jpg'

  const countriesJson = formData.get('countries') as string
  const countries = countriesJson ? JSON.parse(countriesJson) : []
  const citiesJson = formData.get('cities') as string
  const cities = citiesJson ? JSON.parse(citiesJson) : []

  const date_start = formData.get('date_start') as string || null
  const date_end = formData.get('date_end') as string || null
  const ski_days = Number(formData.get('ski_days')) || 1
  const origin_city = formData.get('origin_city') as string || null
  
  const max_participants = Number(formData.get('max_participants')) || 4
  const gender_pref = formData.get('gender_pref') as string
  const children_allowed = formData.get('children_allowed') as string
  const language_pref = formData.get('language_pref') as string
  
  const prepayment_required = formData.get('prepayment_required') === 'true'
  const prepayment_amount = prepayment_required ? (Number(formData.get('prepayment_amount')) || 0) : null

  const pickupCitiesJson = formData.get('pickup_cities') as string
  const pickupCities = pickupCitiesJson ? JSON.parse(pickupCitiesJson) : []

  const activity = 'narty';
  
  const { data: listing, error: listingError } = await supabase
    .from('listings')
    .insert({
      user_id: user.id,
      type: 'offer',
      activity,
      title,
      description, 
      trip_type,
      price_type,
      fixed_price_no_meals,
      fixed_price_with_meals,
      is_special,
      countries,
      cities,
      date_start,
      date_end,
      ski_days,
      origin_city,
      pickup_cities: pickupCities,
      max_participants,
      current_participants: 1,
      gender_pref,
      children_allowed,
      language_pref,
      prepayment_required,
      prepayment_amount,
      cover_image
    } as any)
    .select()
    .single()

  if (listingError) {
    console.error("Listing error:", listingError)
    return redirect('/listings/create?message=' + encodeURIComponent(listingError.message))
  }

  if (price_type.includes('shared')) {
    const costsJson = formData.get('costs') as string
    if (costsJson) {
      const costs = JSON.parse(costsJson) as ParsedCost[]
      if (costs.length > 0) {
        const { error: costsError } = await supabase.from('listing_costs').insert(
          costs.map((c) => ({
            listing_id: listing.id,
            title: c.title,
            amount: Number(c.amount),
            is_shared: c.isShared
          }))
        )
        if (costsError) return redirect('/listings/create?message=' + encodeURIComponent("DB Error: " + costsError.message))
      }
    }
  }

  await supabase.from('listing_participants').insert({
    listing_id: listing.id,
    user_id: user.id,
    status: 'approved'
  })

  revalidatePath('/')
  redirect('/')
}

// --- РЕДАКТИРОВАНИЕ ---
export async function updateListing(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return redirect('/login')

  const { data: profile } = await supabase.from('profiles').select('is_banned').eq('id', user.id).single()
  if (profile?.is_banned) {
    return redirect('/?message=' + encodeURIComponent('Twoje konto jest zablokowane.'))
  }

  const listingId = formData.get('listingId') as string;
  if (!listingId) {
    return redirect('/?message=' + encodeURIComponent('Brak ID ogłoszenia.'));
  }

  const title = formData.get('title') as string
  
  let rawDescription = formData.get('description') as string || '';
  rawDescription = rawDescription.replace(URL_REGEX, '[ukryty link]');
  rawDescription = rawDescription.replace(DOMAIN_REGEX, '[ukryty link]');
  rawDescription = rawDescription.replace(LONG_DIGITS_REGEX, '[ukryty numer]');
  const description = rawDescription;

  const trip_type = formData.get('trip_type') as string
  const price_type = formData.get('price_type') as string
  
  const fixed_price_no_meals = price_type.includes('fixed_no_meals') ? Number(formData.get('fixed_price_no_meals')) || 0 : null
  const fixed_price_with_meals = price_type.includes('fixed_with_meals') ? Number(formData.get('fixed_price_with_meals')) || 0 : null
  const is_special = formData.get('is_special') === 'true'
  
  const cover_image = formData.get('cover_image') as string || '/images/activities/1.jpg'

  const countriesJson = formData.get('countries') as string
  const countries = countriesJson ? JSON.parse(countriesJson) : []
  const citiesJson = formData.get('cities') as string
  const cities = citiesJson ? JSON.parse(citiesJson) : []

  const date_start = formData.get('date_start') as string || null
  const date_end = formData.get('date_end') as string || null
  const ski_days = Number(formData.get('ski_days')) || 1
  const origin_city = formData.get('origin_city') as string || null
  
  const max_participants = Number(formData.get('max_participants')) || 4
  const gender_pref = formData.get('gender_pref') as string
  const children_allowed = formData.get('children_allowed') as string
  const language_pref = formData.get('language_pref') as string
  
  const prepayment_required = formData.get('prepayment_required') === 'true'
  const prepayment_amount = prepayment_required ? (Number(formData.get('prepayment_amount')) || 0) : null

  const pickupCitiesJson = formData.get('pickup_cities') as string
  const pickupCities = pickupCitiesJson ? JSON.parse(pickupCitiesJson) : []

  const { error: updateError } = await supabase
    .from('listings')
    .update({
      type: 'offer',
      title, 
      description, 
      trip_type, 
      price_type, 
      fixed_price_no_meals,
      fixed_price_with_meals,
      is_special,
      countries, 
      cities, 
      date_start, 
      date_end, 
      ski_days, 
      origin_city, 
      pickup_cities: pickupCities, 
      max_participants, 
      gender_pref, 
      children_allowed, 
      language_pref, 
      prepayment_required, 
      prepayment_amount,
      cover_image
    } as any)
    .eq('id', listingId)
    .eq('user_id', user.id)

  if (updateError) {
    return redirect(`/listings/${listingId}/edit?message=` + encodeURIComponent(updateError.message))
  }

  await supabase.from('listing_costs').delete().eq('listing_id', listingId)
  
  if (price_type.includes('shared')) {
    const costsJson = formData.get('costs') as string
    if (costsJson) {
      const costs = JSON.parse(costsJson) as ParsedCost[]
      if (costs.length > 0) {
        const { error: costsError } = await supabase.from('listing_costs').insert(
          costs.map((c) => ({ listing_id: listingId, title: c.title, amount: Number(c.amount), is_shared: c.isShared }))
        )
        if (costsError) return redirect(`/listings/${listingId}/edit?message=` + encodeURIComponent("DB Error: " + costsError.message))
      }
    }
  }

  revalidatePath('/listings/' + listingId)
  revalidatePath('/')
  redirect('/listings/' + listingId)
}