'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import * as Dialog from '@radix-ui/react-dialog'
import {
  FiShoppingBag,
  FiX,
  FiTrash2,
  FiArrowRight,
  FiHeart
} from 'react-icons/fi'
import { Link, useRouter } from '@/src/navigation'
import { useAppSelector, useAppDispatch } from '@/lib/store/hooks'
import {
  removeItemByIndex,
  clearCart,
  updateItemAmountByIndex
} from '@/lib/store/cartSlice'
import { getCartProjectTitle } from '@/lib/campaign-localization'
import type { CartItem } from '@/lib/types/cart'
import { useCartContext } from './CartContext'
import { useCurrency } from './CurrencyContext'
import Button from './Button'

function BasketCard({
  item,
  index,
  ar,
  close
}: {
  item: CartItem
  index: number
  ar: boolean
  close: () => void
}) {
  const title = getCartProjectTitle(item, ar ? 'ar' : 'en')
  const dispatch = useAppDispatch()
  const { currency, fromUsd } = useCurrency()
  const [draft, setDraft] = useState(String(item.amount))
  const [error, setError] = useState('')
  useEffect(() => {
    setDraft(String(item.amount))
    setError('')
  }, [item.amount])
  const minimum =
    item.projectSlug === 'orphan-sponsorship' && !item.label ? 80 : 1
  function update() {
    const amount = Number(draft)
    if (
      !draft ||
      !Number.isFinite(amount) ||
      amount < minimum ||
      amount > 1000000 ||
      !/^\d+(\.\d{1,2})?$/.test(draft)
    ) {
      setError(
        ar
          ? `الحد الأدنى ${minimum} ${item.currency}`
          : `Enter ${minimum}–1,000,000 ${item.currency}, with up to 2 decimals.`
      )
      setDraft(String(item.amount))
      return
    }
    dispatch(updateItemAmountByIndex({ index, amount }))
    setError('')
  }
  return (
    <article className='basket-card'>
      <div className='basket-card-top'>
        <Link
          className='basket-image'
          href={{
            pathname: '/projects/[slug]',
            params: { slug: item.projectSlug }
          }}
          onClick={close}
          aria-label={title}
        >
          {item.projectImageUrl ? (
            <Image src={item.projectImageUrl} alt='' fill sizes='64px' />
          ) : (
            <FiHeart />
          )}
        </Link>
        <div className='basket-card-copy'>
          <span className='basket-card-kind'>
            {item.label
              ? ar
                ? 'إضافة اختيارية'
                : 'Optional add-on'
              : ar
                ? 'تبرع لمرة واحدة'
                : 'One-time donation'}
          </span>
          <Link
            href={{
              pathname: '/projects/[slug]',
              params: { slug: item.projectSlug }
            }}
            onClick={close}
          >
            <h3 title={title}>{title}</h3>
          </Link>
          {item.label && <p>{item.label}</p>}
          <div className='basket-amount-row'>
            <label className='sr-only' htmlFor={`basket-amount-${index}`}>
              {ar ? 'مبلغ التبرع' : 'Donation amount'}
            </label>
            <div className='basket-amount-input'>
              <span>{item.currency}</span>
              <input
                id={`basket-amount-${index}`}
                type='number'
                min={minimum}
                max='1000000'
                step='0.01'
                inputMode='decimal'
                aria-label={`${ar ? 'مبلغ' : 'Amount for'} ${item.label || title} (${item.currency})`}
                value={draft}
                onChange={event => setDraft(event.target.value)}
                onBlur={update}
                onKeyDown={event => {
                  if (event.key === 'Enter') event.currentTarget.blur()
                }}
              />
            </div>
          </div>
        </div>
        <button
          className='basket-remove'
          onClick={() => dispatch(removeItemByIndex(index))}
          aria-label={`${ar ? 'حذف' : 'Remove'} ${item.label || title}`}
        >
          <FiTrash2 />
        </button>
      </div>
      {error && (
        <p className='basket-error' role='alert'>
          {error}
        </p>
      )}
      {currency === 'AUD' && item.currency === 'USD' && (
        <p className='basket-estimate'>
          <bdi>
            ≈{' '}
            {fromUsd(item.amount).toLocaleString(ar ? 'ar' : 'en', {
              maximumFractionDigits: 2
            })}{' '}
            AUD
          </bdi>{' '}
          {ar ? 'تقدير' : 'estimated'}
        </p>
      )}
    </article>
  )
}

export default function CartSidebar({ isArabic: ar }: { isArabic: boolean }) {
  const { isCartOpen, setIsCartOpen } = useCartContext()
  const items = useAppSelector(state => state.cart.items)
  const dispatch = useAppDispatch()
  const router = useRouter()
  const { currency, fromUsd } = useCurrency()
  const [confirmClear, setConfirmClear] = useState(false)
  const totals = items.reduce<Record<string, number>>((result, item) => {
    result[item.currency] = (result[item.currency] || 0) + item.amount
    return result
  }, {})
  const supportsCheckout = items.every(item => item.currency === 'USD')
  useEffect(() => {
    if (!isCartOpen || !items.length) setConfirmClear(false)
  }, [isCartOpen, items.length])
  return (
    <Dialog.Root open={isCartOpen} onOpenChange={setIsCartOpen}>
      <Dialog.Trigger asChild>
        <button
          className='basket-trigger'
          aria-label={ar ? 'سلة التبرع' : 'Donation basket'}
        >
          <FiShoppingBag aria-hidden='true' />
          {items.length > 0 && (
            <span>{items.length > 9 ? '9+' : items.length}</span>
          )}
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className='basket-overlay' />
        <Dialog.Content className='basket-drawer' dir={ar ? 'rtl' : 'ltr'}>
          <header className='basket-header'>
            <div className='basket-heading-icon'>
              <FiShoppingBag />
            </div>
            <div>
              <Dialog.Title>
                {ar ? 'سلة تبرعاتك' : 'Your donation basket'}
              </Dialog.Title>
              <Dialog.Description>
                {ar
                  ? `${items.length} تبرعات · معاً نصنع الفرق`
                  : `${items.length} donation${items.length === 1 ? '' : 's'} · Every contribution matters`}
              </Dialog.Description>
            </div>
            <Dialog.Close
              className='basket-close'
              aria-label={ar ? 'إغلاق السلة' : 'Close basket'}
            >
              <FiX />
            </Dialog.Close>
          </header>
          <div className='basket-scroll'>
            {items.length ? (
              <>
                <p className='basket-intro'>
                  {ar
                    ? 'راجع تبرعاتك وعدّل المبالغ قبل المتابعة.'
                    : 'Review your donations and adjust any amount before continuing.'}
                </p>
                <div className='basket-cards'>
                  {items.map((item, index) => (
                    <BasketCard
                      key={`${item.projectId}-${item.label || 'base'}-${index}`}
                      item={item}
                      index={index}
                      ar={ar}
                      close={() => setIsCartOpen(false)}
                    />
                  ))}
                </div>
                <div className='basket-clear-row'>
                  {confirmClear ? (
                    <>
                      <span>
                        {ar ? 'حذف جميع التبرعات؟' : 'Remove all donations?'}
                      </span>
                      <button
                        onClick={() => {
                          dispatch(clearCart())
                          setConfirmClear(false)
                        }}
                      >
                        {ar ? 'حذف الكل' : 'Remove all'}
                      </button>
                      <button onClick={() => setConfirmClear(false)}>
                        {ar ? 'إلغاء' : 'Cancel'}
                      </button>
                    </>
                  ) : (
                    <button onClick={() => setConfirmClear(true)}>
                      <FiTrash2 />
                      {ar ? 'إفراغ السلة' : 'Clear basket'}
                    </button>
                  )}
                </div>
              </>
            ) : (
              <div className='basket-empty'>
                <div>
                  <FiHeart />
                </div>
                <h3>
                  {ar ? 'ابدأ أثراً طيباً' : 'Start something meaningful'}
                </h3>
                <p>
                  {ar
                    ? 'اختر مشروعاً وأضف تبرعك هنا. كل مساهمة تصنع فرقاً.'
                    : 'Choose a project and add your donation here. Every contribution makes a difference.'}
                </p>
                <Link
                  href='/projects'
                  className='site-pill yellow'
                  onClick={() => setIsCartOpen(false)}
                >
                  {ar ? 'استكشف المشاريع' : 'Explore projects'} <FiArrowRight />
                </Link>
              </div>
            )}
          </div>
          {items.length > 0 && (
            <footer className='basket-summary'>
              <div className='basket-total'>
                <span>{ar ? 'المجموع' : 'Total donation'}</span>
                <div>
                  {Object.entries(totals).map(([code, value]) => (
                    <strong key={code}>
                      <bdi>
                        {value.toLocaleString(ar ? 'ar' : 'en', {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2
                        })}{' '}
                        <small>{code}</small>
                      </bdi>
                    </strong>
                  ))}
                  {currency === 'AUD' && supportsCheckout && (
                    <p>
                      <bdi>
                        ≈{' '}
                        {fromUsd(totals.USD || 0).toLocaleString(
                          ar ? 'ar' : 'en',
                          { maximumFractionDigits: 2 }
                        )}{' '}
                        AUD
                      </bdi>
                    </p>
                  )}
                </div>
              </div>
              <p className='basket-payment-note'>
                {ar
                  ? 'تحويل يدوي عبر Wise بالدولار الأمريكي. لا توجد خصومات متكررة تلقائية.'
                  : 'Manual Wise transfer in USD. No automatic recurring charges.'}
              </p>
              {!supportsCheckout && (
                <p className='basket-error'>
                  {ar
                    ? 'يرجى إعادة إضافة التبرعات القديمة بالعملة الحالية قبل الدفع.'
                    : 'Please remove and re-add older non-USD donations before checkout.'}
                </p>
              )}
              <Button
                variant='yellow'
                disabled={!supportsCheckout}
                onClick={() => {
                  setIsCartOpen(false)
                  router.push('/checkout')
                }}
              >
                {ar ? 'متابعة التبرع' : 'Continue to checkout'} <FiArrowRight />
              </Button>
              <Dialog.Close className='basket-continue'>
                {ar ? 'متابعة استكشاف المشاريع' : 'Continue exploring projects'}
              </Dialog.Close>
            </footer>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
