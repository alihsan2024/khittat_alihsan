'use client'

import { useEffect, useRef, useState } from 'react'
import { useLocale } from 'next-intl'
import { useAppDispatch } from '@/lib/store/hooks'
import { addItem } from '@/lib/store/cartSlice'
import type { Project } from '@/lib/types/project'
import {
  getCampaignPresentation,
  getCartTitles
} from '@/lib/campaign-localization'
import { projectMedia } from '@/lib/project-media'
import { getHomeCopy } from '@/lib/site-content'
import { useRouter } from '@/src/navigation'
import { useCartContext } from './CartContext'
import Button from './Button'
import { useCurrency } from './CurrencyContext'
import { AUD_TO_USD } from '@/lib/utils'
import LinkButton from './LinkButton'
import CampaignDropdown from './CampaignDropdown'

export default function QuickDonate({ projects }: { projects: Project[] }) {
  const locale = useLocale()
  const { currency, fromUsd, toUsd } = useCurrency()
  const c = getHomeCopy(locale)
  const dispatch = useAppDispatch()
  const router = useRouter()
  const { setIsCartOpen } = useCartContext()
  const [projectId, setProjectId] = useState(projects[0]?.id ?? '')
  const [amount, setAmount] = useState('80')
  const [custom, setCustom] = useState(false)
  const [error, setError] = useState('')
  const previousCurrency = useRef(currency)
  useEffect(() => {
    if (previousCurrency.current === currency) return
    const oldCurrency = previousCurrency.current
    previousCurrency.current = currency
    if (custom) {
      setAmount(current => {
        if (!current) return current
        const usd =
          oldCurrency === 'AUD' ? Number(current) * AUD_TO_USD : Number(current)
        const converted = currency === 'AUD' ? usd / AUD_TO_USD : usd
        return String(Math.round(converted * 100) / 100)
      })
    }
    setError('')
  }, [currency, custom])
  const project = projects.find(item => item.id === projectId)
  // Checkout currently supports USD manual transfers, not recurring billing.
  const presets =
    project?.prices
      ?.filter(price => !price.currency || price.currency === 'USD')
      .map(price => price.amount)
      .filter(value => value > 0) ?? []
  const amounts = presets.length
    ? Array.from(new Set(presets)).slice(0, 5)
    : [6, 25, 80, 180, 800]

  function donate(checkout: boolean) {
    const value = Number(amount)
    if (
      !project ||
      !Number.isFinite(value) ||
      value < 1 ||
      value > 1000000 ||
      !/^\d+(\.\d{1,2})?$/.test(amount)
    ) {
      setError(c.invalid)
      return
    }
    dispatch(
      addItem({
        projectId: project.id,
        projectSlug: project.slug,
        projectTitle: getCampaignPresentation(project, locale).title,
        ...getCartTitles(project),
        projectImageUrl:
          projectMedia[project.slug]?.heroImage || project.image_url,
        amount: custom ? toUsd(value) : value,
        currency: 'USD'
      })
    )
    setError('')
    if (checkout) router.push('/checkout')
    else setIsCartOpen(true)
  }

  return (
    <section id='donate' className='quick-donate' aria-label={c.donate}>
      <div className='site-container'>
        <div className='donate-heading'>
          <div>
            <p className='eyebrow'>{c.quick}</p>
            <CampaignDropdown
              projects={projects}
              value={projectId}
              locale={locale}
              label={c.chooseCampaign}
              onChange={value => {
                setProjectId(value)
                setError('')
              }}
            />
          </div>
          <span className='frequency-pill'>{c.once}</span>
        </div>
        {projects.length > 0 ? (
          <>
            <fieldset className='donate-amounts'>
              <legend className='sr-only'>{c.amount}</legend>
              {amounts.map(value => (
                <button
                  type='button'
                  key={value}
                  aria-pressed={!custom && amount === String(value)}
                  className={
                    !custom && amount === String(value) ? 'selected' : ''
                  }
                  onClick={() => {
                    setAmount(String(value))
                    setCustom(false)
                    setError('')
                  }}
                >
                  <bdi>
                    $
                    {fromUsd(value).toLocaleString(locale, {
                      maximumFractionDigits: 2
                    })}
                  </bdi>
                  <small>{currency}</small>
                </button>
              ))}
              <div className={`custom-amount ${custom ? 'selected' : ''}`}>
                <label htmlFor='custom-donation'>{c.other}</label>
                <input
                  id='custom-donation'
                  type='number'
                  inputMode='decimal'
                  min='1'
                  max='1000000'
                  step='0.01'
                  placeholder={`$ ${currency}`}
                  value={custom ? amount : ''}
                  onFocus={() => {
                    if (!custom) setAmount('')
                    setCustom(true)
                  }}
                  onChange={e => {
                    setCustom(true)
                    setAmount(e.target.value)
                    setError('')
                  }}
                />
              </div>
            </fieldset>
            <div className='donate-bottom'>
              <p>
                {currency === 'AUD'
                  ? locale === 'ar'
                    ? 'تقديرات بالدولار الأسترالي بسعر 1 AUD = 0.65 USD. الدفع بالدولار الأمريكي.'
                    : 'AUD estimates use 1 AUD = 0.65 USD. Checkout is in USD.'
                  : c.transferNote}
              </p>
              <div className='button-row'>
                <Button className='quiet-button' onClick={() => donate(false)}>
                  {c.add}
                </Button>
                <Button variant='yellow' onClick={() => donate(true)}>
                  {c.proceed}
                  <span className='direction-arrow' aria-hidden='true'>
                    →
                  </span>
                </Button>
              </div>
            </div>
            {error && (
              <p role='alert' className='donate-error'>
                {error}
              </p>
            )}
          </>
        ) : (
          <div className='donate-bottom'>
            <p>{c.noProjects}</p>
            <LinkButton href='/contact' variant='yellow'>
              {c.unavailable}
            </LinkButton>
          </div>
        )}
      </div>
    </section>
  )
}
