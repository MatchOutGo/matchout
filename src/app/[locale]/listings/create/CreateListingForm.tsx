/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/set-state-in-effect */

'use client'

import { useState, useEffect, useRef } from 'react'
import { createListing, updateListing, uploadListingImage } from './actions'
import { Loader2, MapPin, X, MountainSnow, Flame, Check, Upload, AlertCircle } from 'lucide-react'
import { useFormStatus } from 'react-dom'
import { useTranslations } from 'next-intl'
import CustomSelect from '@/components/CustomSelect'
import CitySelect from '@/components/CitySelect'
import CityAutocomplete from '@/components/CityAutocomplete'

type DictItem = { value: string; label_pl: string; parent_value?: string; is_resort?: boolean }

type InitialListingData = {
  max_participants?: number
  date_start?: string
  date_end?: string
  trip_type?: string
  price_type?: string
  fixed_price_no_meals?: number
  fixed_price_with_meals?: number
  countries?: string[]
  cities?: string[]
  ski_days?: number
  origin_city?: string
  pickup_cities?: string[]
  title?: string
  description?: string
  prepayment_required?: boolean
  prepayment_amount?: number
  gender_pref?: string
  children_allowed?: string
  language_pref?: string
  is_special?: boolean
  cover_image?: string
}

// Исключаем картинки беговых лыж (3 и 7)
const AVAILABLE_IMAGES = Array.from({ length: 14 }, (_, i) => `/images/activities/${i + 1}.jpg`)
  .filter((_, index) => ![2, 6].includes(index));

// УБРАЛИ 'bez_znaczenia' ОТСЮДА
const TRIP_TYPE_OPTIONS = [
  { value: 'bus', label: 'Bus' },
  { value: 'osobowy', label: 'Osobowy' },
] as const

// ПО УМОЛЧАНИЮ ТЕПЕРЬ 'bus'
const normalizeTripType = (value?: string) => {
  if (value === 'bus' || value === 'osobowy') return value
  if (value === 'Bus') return 'bus'
  if (value === 'Osobowy' || value === 'car_shared' || value === 'car') return 'osobowy'
  return 'bus' 
}

function SubmitButton({ isEdit }: { isEdit: boolean }) {
  const { pending } = useFormStatus();
  const t = useTranslations('CreateListing');
  
  return (
    <button type="submit" disabled={pending} className="w-full py-4 bg-[#0066cc] text-white text-[17px] rounded-full font-medium hover:bg-[#004c99] transition-colors shadow-lg disabled:opacity-70 flex items-center justify-center gap-2 mt-8">
      {pending && <Loader2 className="w-5 h-5 animate-spin" />}
      {pending ? t('submitting') : (isEdit ? t('submitEdit') : t('submit'))}
    </button>
  );
}

export default function CreateListingForm({ 
  cities, countries, initialData, listingId, showGender = false, showChildren = false
}: { 
  cities: DictItem[], 
  countries: DictItem[],
  initialData?: InitialListingData,
  listingId?: string,
  showGender?: boolean,
  showChildren?: boolean
}) {
  const t = useTranslations('CreateListing')
  const [today, setToday] = useState('') 
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setToday(new Date().toLocaleDateString('sv-SE'))
  }, [])

  const [dateStart, setDateStart] = useState(initialData?.date_start ? initialData.date_start.split('T')[0] : '')
  const [dateEnd, setDateEnd] = useState(initialData?.date_end ? initialData.date_end.split('T')[0] : '')
  
  const [tripType, setTripType] = useState(normalizeTripType(initialData?.trip_type))
  
  const [selectedPriceTypes, setSelectedPriceTypes] = useState<string[]>(
    initialData?.price_type ? initialData.price_type.split(',') : []
  );
  const [priceError, setPriceError] = useState(false);
  const [priceNoMeals, setPriceNoMeals] = useState(initialData?.fixed_price_no_meals?.toString() || '')
  const [priceWithMeals, setPriceWithMeals] = useState(initialData?.fixed_price_with_meals?.toString() || '')

  const [coverImage, setCoverImage] = useState(initialData?.cover_image || AVAILABLE_IMAGES[0])
  const [isUploading, setIsUploading] = useState(false)
  
  const [destCountry, setDestCountry] = useState<string>('')
  const [destCity, setDestCity] = useState<string>('')
  const [originCity, setOriginCity] = useState(initialData?.origin_city || '')
  
  const [skiDays, setSkiDays] = useState(initialData?.ski_days || 1)
  const [pickupCities, setPickupCities] = useState<string[]>(initialData?.pickup_cities || [])
  const [pickupInput, setPickupInput] = useState('')
  const [showPickupSuggestions, setShowPickupSuggestions] = useState(false)

  const [title, setTitle] = useState(initialData?.title || '')
  const [description, setDescription] = useState(initialData?.description || '')
  const [prepaymentRequired, setPrepaymentRequired] = useState(initialData?.prepayment_required || false)
  const [prepaymentAmount, setPrepaymentAmount] = useState(initialData?.prepayment_amount?.toString() || '')
  const [isSpecial, setIsSpecial] = useState(initialData?.is_special || false)
  
  const [formErrors, setFormErrors] = useState<Record<string, boolean>>({})
  const [descriptionError, setDescriptionError] = useState(false);

  const polandValue = countries.find(c => c.label_pl === 'Polska')?.value || 'PL'
  const availableDestCities = cities.filter(c => c.is_resort && (!destCountry || c.parent_value === destCountry))
  const availableOriginCities = cities.filter(c => c.parent_value === polandValue && !c.is_resort).sort((a, b) => a.label_pl.localeCompare(b.label_pl))

  const filteredPickupCities = cities.filter(city => 
    city.label_pl.toLowerCase().includes(pickupInput.toLowerCase()) && 
    pickupInput.length > 1 && 
    !pickupCities.includes(city.label_pl) &&
    city.parent_value === polandValue &&
    !city.is_resort
  )

  const addPickupCity = (cityName: string) => {
    if (!pickupCities.includes(cityName)) setPickupCities([...pickupCities, cityName])
    setPickupInput('')
    setShowPickupSuggestions(false)
  }
  const removePickupCity = (cityName: string) => setPickupCities(pickupCities.filter(c => c !== cityName))

  const togglePriceType = (type: string) => {
    setPriceError(false);
    setSelectedPriceTypes(prev => {
      if (type === 'shared') {
        return prev.includes('shared') ? [] : ['shared'];
      } else {
        const withoutShared = prev.filter(t => t !== 'shared');
        return withoutShared.includes(type) ? withoutShared.filter(t => t !== type) : [...withoutShared, type];
      }
    });
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (file.size > 5 * 1024 * 1024) {
      alert(t('fileTooLarge'))
      return
    }

    setIsUploading(true)
    const formData = new FormData()
    formData.append('file', file)

    const result = await uploadListingImage(formData)

    if (result.error) {
      alert(result.error)
    } else if (result.url) {
      setCoverImage(result.url)
    }
    setIsUploading(false)
  }

  const baseInputClass = "w-full bg-[#f5f5f7] border rounded-xl px-4 py-3 text-[15px] text-gray-900 placeholder-gray-400 focus:bg-white focus:ring-2 transition-all outline-none"
  const getInputClass = (fieldName: string, extraClasses = "") => {
    const hasError = formErrors[fieldName];
    return `${baseInputClass} ${extraClasses} ${hasError 
      ? 'border-red-500 bg-red-50 focus:ring-red-500/50 focus:border-red-500' 
      : 'border-transparent focus:ring-[#0066cc]/50 focus:border-transparent'
    }`;
  };

  const labelClass = "block text-[11px] font-semibold text-gray-500 uppercase tracking-wide mb-1"
  const cardClass = "bg-white p-6 md:p-8 rounded-3xl shadow-[0_4px_24px_rgba(0,0,0,0.04)] space-y-6"
  const titleClass = "text-xl font-semibold tracking-tight border-b border-gray-100 pb-4"

  const formAction = listingId ? updateListing : createListing;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    let hasError = false;
    const newErrors: Record<string, boolean> = {};

    if (!title.trim()) newErrors.title = true;
    if (!dateStart) newErrors.dateStart = true;
    if (!dateEnd) newErrors.dateEnd = true;
    if (!destCountry) newErrors.destCountry = true;
    if (!destCity) newErrors.destCity = true;
    if (!originCity.trim()) newErrors.originCity = true;
    if (!description.trim()) newErrors.description = true;
    
    // ПРОВЕРКА ЗАЛОГА: Если галочка стоит, сумма обязательна
    if (prepaymentRequired && !selectedPriceTypes.includes('shared') && (!prepaymentAmount || Number(prepaymentAmount) <= 0)) {
      newErrors.prepaymentAmount = true;
      hasError = true;
    }

    if (selectedPriceTypes.length === 0) {
      setPriceError(true);
      hasError = true;
    }

    if (Object.keys(newErrors).length > 0) {
      setFormErrors(newErrors);
      hasError = true;
    } else {
      setFormErrors({});
    }

    const urlRegex = /(https?:\/\/[^\s]+)|(www\.[^\s]+)/gi;
    const domainRegex = /\b[a-zA-Z0-9-]+\.[a-zA-Z]{2,4}\b/gi;
    
    if (urlRegex.test(description) || domainRegex.test(description)) {
      setDescriptionError(true); 
      hasError = true;
    } else {
      setDescriptionError(false);
    }

    if (hasError) {
      e.preventDefault();
      const firstErrorField = document.querySelector('.border-red-500');
      if (firstErrorField) {
        firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  };

  return (
    <form action={formAction} onSubmit={handleSubmit} noValidate className="space-y-6 w-full">
      {listingId && <input type="hidden" name="listingId" value={listingId} />}
      <input type="hidden" name="type" value="offer" />
      <input type="hidden" name="costs" value="[]" />
      <input type="hidden" name="max_participants" value="4" />
      
      <input type="hidden" name="is_special" value={isSpecial.toString()} />
      <input type="hidden" name="cover_image" value={coverImage} />
      
      {!showGender && <input type="hidden" name="gender_pref" value={initialData?.gender_pref || 'any'} />}
      {!showChildren && <input type="hidden" name="children_allowed" value={initialData?.children_allowed || 'yes'} />}
      <input type="hidden" name="language_pref" value="pl" />

      <input type="hidden" name="countries" value={destCountry ? JSON.stringify([destCountry]) : '[]'} />
      <input type="hidden" name="cities" value={destCity ? JSON.stringify([destCity]) : '[]'} />
      
      <input type="hidden" name="pickup_cities" value={JSON.stringify(pickupCities)} />
      <input type="hidden" name="prepayment_required" value={selectedPriceTypes.includes('shared') ? 'false' : prepaymentRequired.toString()} />
      <input type="hidden" name="price_type" value={selectedPriceTypes.join(',')} />

      <div className={cardClass}>
        <h2 className={titleClass}>{t('basicInfo')}</h2>
        <div>
          <label className={labelClass}>{t('title')} <span className="text-red-500">*</span></label>
          <input 
            name="title" 
            value={title} 
            onChange={(e) => { setTitle(e.target.value); setFormErrors(prev => ({...prev, title: false})) }} 
            placeholder={t('titlePlaceholder')} 
            className={getInputClass('title')} 
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">{t('tripType')} <span className="text-red-500">*</span></label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 bg-[#f5f5f7] p-4 rounded-2xl">
            {TRIP_TYPE_OPTIONS.map((type) => (
              <label key={type.value} className="flex items-center gap-3 cursor-pointer">
                <input type="radio" name="trip_type" value={type.value} checked={tripType === type.value} onChange={(e) => setTripType(e.target.value)} className="w-4 h-4 text-[#0066cc] focus:ring-[#0066cc]" />
                <span className="text-sm font-medium text-gray-700">{type.label}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-gray-100">
          <div>
            <label className={labelClass}>{t('dateStart')} <span className="text-red-500">*</span></label>
            <input 
              name="date_start" 
              type="date" 
              min={today} 
              value={dateStart} 
              onChange={(e) => { setDateStart(e.target.value); setFormErrors(prev => ({...prev, dateStart: false})); if (dateEnd && e.target.value > dateEnd) setDateEnd('') }} 
              className={getInputClass('dateStart')} 
            />
          </div>
          <div>
            <label className={labelClass}>{t('dateEnd')} <span className="text-red-500">*</span></label>
            <input 
              name="date_end" 
              type="date" 
              value={dateEnd} 
              min={dateStart || today} 
              onChange={(e) => { setDateEnd(e.target.value); setFormErrors(prev => ({...prev, dateEnd: false})) }} 
              disabled={!dateStart} 
              className={getInputClass('dateEnd', !dateStart ? 'opacity-50 cursor-not-allowed bg-gray-100' : '')} 
            />
          </div>
          <div>
            <label className={labelClass}>{t('skiDays')} <span className="text-red-500">*</span></label>
            <input name="ski_days" type="number" min="1" max="30" value={skiDays} onChange={(e) => setSkiDays(Number(e.target.value))} className={getInputClass('skiDays')} />
          </div>
        </div>
      </div>

      <div className={cardClass}>
        <h2 className={titleClass}>{t('whereTo')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>{t('country')} <span className="text-red-500">*</span></label>
            <select 
              value={destCountry} 
              onChange={(e) => { setDestCountry(e.target.value); setDestCity(''); setFormErrors(prev => ({...prev, destCountry: false, destCity: false})) }} 
              className={getInputClass('destCountry')}
            >
              <option value="">{t('selectCountry')}</option>
              {[...countries]
                .sort((a, b) => a.label_pl.localeCompare(b.label_pl))
                .map(c => <option key={c.value} value={c.value}>{c.label_pl}</option>)
              }
            </select>
          </div>
          <div>
            <label className={`${labelClass} flex items-center gap-1.5`}>
              <MountainSnow className="w-3.5 h-3.5 text-[#0066cc]" /> {t('cityResort')} <span className="text-red-500">*</span>
            </label>
            <div className={formErrors.destCity ? 'border border-red-500 rounded-xl bg-red-50' : ''}>
              <CitySelect 
                value={destCity} 
                onChange={(val) => { setDestCity(val); setFormErrors(prev => ({...prev, destCity: false})) }} 
                options={availableDestCities} 
                placeholder={t('selectCity')} 
                disabled={!destCountry} 
              />
            </div>
          </div>
        </div>
      </div>

      <div className={cardClass}>
        <h2 className={titleClass}>{t('whereFrom')}</h2>
        <div>
          <label className={labelClass}>{t('city')} <span className="text-red-500">*</span></label>
          <div className={formErrors.originCity ? 'border border-red-500 rounded-xl bg-red-50' : ''}>
            <CityAutocomplete 
              value={originCity} 
              onChange={(val) => { setOriginCity(val); setFormErrors(prev => ({...prev, originCity: false})) }} 
              options={availableOriginCities} 
              placeholder={t('typeCity')} 
            />
          </div>
          <input type="hidden" name="origin_city" value={originCity} />
        </div>
        <div className="pt-4 border-t border-gray-100">
          <label className={labelClass}>{t('pickup')}</label>
          <div className="relative">
            <input placeholder={t('typeCity')} className={getInputClass('pickupInput')} value={pickupInput} onChange={(e) => { setPickupInput(e.target.value); setShowPickupSuggestions(true) }} onBlur={() => setTimeout(() => setShowPickupSuggestions(false), 200)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); if (pickupInput.trim()) addPickupCity(pickupInput.trim()); } }} />
            {showPickupSuggestions && filteredPickupCities.length > 0 && (
              <ul className="absolute z-10 w-full mt-2 bg-white rounded-xl shadow-lg border border-gray-100 max-h-48 overflow-y-auto">
                {filteredPickupCities.map((city) => (
                  <li key={city.value} className="px-4 py-2.5 text-[15px] text-gray-700 hover:bg-gray-50 cursor-pointer" onClick={() => addPickupCity(city.label_pl)}><span>{city.label_pl}</span></li>
                ))}
              </ul>
            )}
          </div>
          {pickupCities.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {pickupCities.map(city => (
                <span key={city} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 text-[#0066cc] rounded-lg text-sm font-medium">
                  <MapPin className="w-3.5 h-3.5" /> {city}
                  <button type="button" onClick={() => removePickupCity(city)} className="hover:text-red-500 transition-colors ml-1"><X className="w-3.5 h-3.5" /></button>
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className={cardClass}>
        <h2 className={titleClass}>{t('costs')} <span className="text-red-500">*</span></h2>
        <div>
          <div className={`space-y-3 p-2 rounded-2xl border-2 transition-colors ${priceError ? 'border-red-200 bg-red-50' : 'border-transparent'}`}>
            {[{ value: 'shared', label: t('sharedCosts') }, { value: 'fixed_no_meals', label: t('fixedNoMeals') }, { value: 'fixed_with_meals', label: t('fixedWithMeals') }].map((type) => (
              <div key={type.value} className={`flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-3 rounded-xl transition-colors ${selectedPriceTypes.includes(type.value) ? 'bg-[#f5f5f7] border border-gray-200' : 'bg-white border border-gray-100 hover:bg-gray-50'}`}>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" checked={selectedPriceTypes.includes(type.value)} onChange={() => togglePriceType(type.value)} className="w-5 h-5 rounded text-[#0066cc] focus:ring-[#0066cc]" />
                  <span className="font-medium text-gray-900">{type.label}</span>
                </label>
                {type.value === 'fixed_no_meals' && selectedPriceTypes.includes('fixed_no_meals') && (
                  <div className="flex items-center gap-2 animate-in fade-in w-full sm:w-auto">
                    <input name="fixed_price_no_meals" type="number" min="0" required value={priceNoMeals} onChange={(e) => setPriceNoMeals(e.target.value)} placeholder={t('amount')} className={getInputClass('priceNoMeals', 'bg-white sm:w-32')} />
                    <span className="text-gray-500 text-sm font-medium">zł</span>
                  </div>
                )}
                {type.value === 'fixed_with_meals' && selectedPriceTypes.includes('fixed_with_meals') && (
                  <div className="flex items-center gap-2 animate-in fade-in w-full sm:w-auto">
                    <input name="fixed_price_with_meals" type="number" min="0" required value={priceWithMeals} onChange={(e) => setPriceWithMeals(e.target.value)} placeholder={t('amount')} className={getInputClass('priceWithMeals', 'bg-white sm:w-32')} />
                    <span className="text-gray-500 text-sm font-medium">zł</span>
                  </div>
                )}
              </div>
            ))}
          </div>
          {priceError && <p className="text-red-500 text-sm mt-3 font-medium flex items-center gap-1"><AlertCircle className="w-4 h-4"/> {t('selectCostError')}</p>}
        </div>

        {(showGender || showChildren) && (
          <div className={`grid grid-cols-1 ${showGender && showChildren ? 'md:grid-cols-2' : 'md:grid-cols-1'} gap-6 pt-2`}>
            {showGender && <div><label className={labelClass}>{t('forWhom')}</label><CustomSelect name="gender_pref" options={[{ value: 'any', label: t('everyone') }, { value: 'men', label: t('men') }, { value: 'women', label: t('women') }]} defaultValue={initialData?.gender_pref || 'any'} /></div>}
            {showChildren && <div><label className={labelClass}>{t('children')}</label><CustomSelect name="children_allowed" options={[{ value: 'yes', label: t('yes') }, { value: 'no', label: t('no') }, { value: 'family', label: t('family') }]} defaultValue={initialData?.children_allowed || 'yes'} /></div>}
          </div>
        )}

        {/* БЛОК ЗАЛОГА: ВАЛИДАЦИЯ ПОЛЯ СУММЫ */}
        {!selectedPriceTypes.includes('shared') && (
          <div className="bg-[#f5f5f7] p-5 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-4">
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" checked={prepaymentRequired} onChange={(e) => setPrepaymentRequired(e.target.checked)} className="w-5 h-5 rounded text-[#0066cc]" />
              <span className="font-medium text-gray-900">{t('deposit')}</span>
            </label>
            {prepaymentRequired && (
              <div className="flex items-center gap-2">
                <input 
                  name="prepayment_amount" 
                  type="number" 
                  min="0" 
                  value={prepaymentAmount} 
                  onChange={(e) => { setPrepaymentAmount(e.target.value); setFormErrors(prev => ({...prev, prepaymentAmount: false})) }} 
                  placeholder={t('depositAmount')} 
                  className={getInputClass('prepaymentAmount', 'w-32 bg-white')} 
                />
                <span className="text-gray-500">zł</span>
              </div>
            )}
          </div>
        )}

        <div className="bg-orange-50 p-5 rounded-2xl border border-orange-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-4">
          <div>
            <p className="font-semibold text-orange-900 flex items-center gap-2"><Flame className="w-5 h-5 text-orange-500" /> {t('lastMinute')}</p>
            <p className="text-sm text-orange-700/80 mt-1">{t('lastMinuteDesc')}</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" checked={isSpecial} onChange={(e) => setIsSpecial(e.target.checked)} className="sr-only peer" />
            <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-500"></div>
          </label>
        </div>
      </div>

      <div className={cardClass}>
        <h2 className={titleClass}>{t('coverImage')}</h2>
        
        <div className="bg-[#f5f5f7] p-4 rounded-2xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center text-center relative overflow-hidden">
          <input type="file" accept="image/jpeg, image/png, image/webp" onChange={handleFileUpload} className="hidden" id="custom-upload" ref={fileInputRef} />
          
          {isUploading ? (
            <div className="flex flex-col items-center text-[#0066cc]">
              <Loader2 className="w-8 h-8 animate-spin mb-2" />
              <p className="text-sm font-medium">{t('uploading')}</p>
            </div>
          ) : (
            <>
              <Upload className="w-8 h-8 text-gray-400 mb-2" />
              <p className="text-sm font-semibold text-gray-700 mb-1">{t('addOwnPhoto')}</p>
              <p className="text-xs text-gray-500 mb-4">{t('photoLimits')}</p>
              <button type="button" onClick={() => fileInputRef.current?.click()} className="bg-[#0066cc] text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-[#004c99] transition-colors">
                {t('selectFile')}
              </button>
            </>
          )}
        </div>

        <div className="relative flex items-center py-4">
          <div className="flex-grow border-t border-gray-200"></div>
          <span className="flex-shrink-0 mx-4 text-gray-400 text-xs font-semibold uppercase">{t('orSelectFromReady')}</span>
          <div className="flex-grow border-t border-gray-200"></div>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
          {AVAILABLE_IMAGES.map((img, index) => (
            <button key={index} type="button" onClick={() => setCoverImage(img)} className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all ${coverImage === img ? 'border-[#0066cc] shadow-md scale-[1.02]' : 'border-transparent hover:opacity-80'}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img} alt={`Zdjęcie ${index + 1}`} className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).src = 'https://placehold.co/400x400/f5f5f7/a1a1aa?text=Brak+zdjęcia'; }} />
              {coverImage === img && (
                <div className="absolute inset-0 bg-[#0066cc]/20 flex items-center justify-center">
                  <div className="bg-[#0066cc] text-white rounded-full p-1"><Check className="w-4 h-4" /></div>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className={cardClass}>
        <div>
          <label className={labelClass}>{t('description')} <span className="text-red-500">*</span></label>
          <textarea 
            name="description" 
            rows={4} 
            value={description} 
            onChange={(e) => { setDescription(e.target.value); setFormErrors(prev => ({...prev, description: false})); setDescriptionError(false); }} 
            placeholder={t('descriptionPlaceholder')}
            className={`${getInputClass('description')} ${descriptionError ? 'ring-2 ring-red-500 border-red-500' : ''}`} 
          />
          
          <p className="text-xs text-gray-500 mt-2 font-medium">{t('descriptionWarning')}</p>
          
          {descriptionError && (
            <p className="text-red-500 text-sm mt-2 font-medium flex items-center gap-1">
              <AlertCircle className="w-4 h-4"/> {t('descriptionError')}
            </p>
          )}
        </div>
      </div>

      {Object.keys(formErrors).length > 0 && (
        <div className="p-4 bg-red-50 text-red-600 rounded-2xl border border-red-100 flex items-center gap-2 font-medium">
          <AlertCircle className="w-5 h-5" /> {t('fillAllFields')}
        </div>
      )}

      <div className="pt-4">
        <SubmitButton isEdit={!!listingId} />
      </div>
    </form>
  )
}