'use client'

import { useState } from 'react'
import { useAppDispatch } from '@/lib/store/hooks'
import { getCartTitles } from '@/lib/campaign-localization'
import { addItem } from '@/lib/store/cartSlice'
import { useCartContext } from '../../components/CartContext'
import { useCurrency } from '../../components/CurrencyContext'
import { AUD_TO_USD } from '@/lib/utils'
import type { Project } from '@/lib/types/project'
import Button from '../../components/Button'
import AddOns from './AddOns'

export default function DonationSidebar({
  project,
  isArabic
}: {
  project: Project
  isArabic: boolean
}) {
  const dispatch = useAppDispatch()
  const { setIsCartOpen } = useCartContext()
  const { currency, fromUsd, toUsd } = useCurrency()
  const minimum = project.slug === 'orphan-sponsorship' ? 80 : 1
  const configured = (project.prices || [])
    .filter(
      p => p.amount > 0 && (!p.currency || ['USD', 'AUD'].includes(p.currency))
    )
    .map(p => ({
      ...p,
      amount:
        p.currency === 'AUD'
          ? Math.round(p.amount * AUD_TO_USD * 100) / 100
          : p.amount
    }))
    .filter(p => p.amount >= minimum)
  const prices = configured.length
    ? configured
    : (minimum === 80
        ? [80, 100, 150, 200]
        : project.slug === 'lck'
          ? [6, 30, 60, 150]
          : [50, 100, 150, 200]
      ).map(amount => ({ amount, description: '' }))
  const [amount, setAmount] = useState(prices[0].amount)
  const [custom, setCustom] = useState(false)
  const [error, setError] = useState('')
  function donate() {
    if (!Number.isFinite(amount) || amount < minimum || amount > 1000000) {
      setError(
        isArabic
          ? `يرجى إدخال مبلغ بين ${minimum} و1,000,000 دولار أمريكي.`
          : `Enter an amount between ${minimum} and 1,000,000 USD.`
      )
      return
    }
    dispatch(
      addItem({
        projectId: project.id,
        projectSlug: project.slug,
        projectTitle: project.title,
        ...getCartTitles(project),
        projectImageUrl: project.image_url,
        amount: Math.round(amount * 100) / 100,
        currency: 'USD'
      })
    )
    setError('')
    setIsCartOpen(true)
  }
  return (
    <div id='project-donate' className='project-donation'>
      <p className='project-eyebrow'>
        {isArabic ? 'اصنع فرقاً اليوم' : 'Make a difference today'}
      </p>
      <h3>{isArabic ? 'ادعم هذا المشروع' : 'Support this project'}</h3>
      <p className='project-donation-frequency'>
        {isArabic ? 'تبرع لمرة واحدة' : 'One-time donation'}
      </p>
      <fieldset className='project-amounts'>
        <legend className='sr-only'>
          {isArabic ? 'اختر المبلغ' : 'Choose donation amount'}
        </legend>
        {prices.map((price, index) => (
          <button
            type='button'
            key={index}
            aria-pressed={!custom && amount === price.amount}
            onClick={() => {
              setAmount(price.amount)
              setCustom(false)
              setError('')
            }}
          >
            <bdi>
              {fromUsd(price.amount).toLocaleString(isArabic ? 'ar' : 'en', {
                maximumFractionDigits: 2
              })}
            </bdi>
            <small>{currency}</small>
            {price.description && <span>{price.description}</span>}
          </button>
        ))}
      </fieldset>
      <label className='project-custom-amount'>
        {isArabic ? 'مبلغ آخر' : 'Other amount'} <span>{currency}</span>
        <input
          type='number'
          inputMode='decimal'
          min={fromUsd(minimum)}
          max={fromUsd(1000000)}
          step='0.01'
          value={custom && Number.isFinite(amount) ? fromUsd(amount) : ''}
          placeholder={`${fromUsd(minimum)} ${currency}`}
          onChange={event => {
            setCustom(true)
            setAmount(
              event.target.value ? toUsd(Number(event.target.value)) : NaN
            )
            setError('')
          }}
        />
      </label>
      {error && (
        <p role='alert' className='project-error'>
          {error}
        </p>
      )}
      <Button variant='yellow' onClick={donate}>
        {isArabic ? 'أضف إلى سلة التبرع' : 'Add to donation basket'}{' '}
        <span aria-hidden='true'>→</span>
      </Button>
      <p className='project-fine-print'>
        {isArabic
          ? 'الدفع بالدولار الأمريكي عبر تحويل Wise. لا توجد خصومات تلقائية متكررة.'
          : 'Checkout in USD by Wise transfer. No automatic recurring charges.'}
        {currency === 'AUD' &&
          (isArabic
            ? ' مبالغ AUD تقديرية بسعر 1 AUD = 0.65 USD.'
            : ' AUD estimates use 1 AUD = 0.65 USD.')}
      </p>
      {['sadaqah-sacrifice', 'aqeeqah'].includes(project.slug) && (
        <AddOns
          project={project}
          isArabic={isArabic}
          className='project-addons'
        />
      )}
    </div>
  )
}
