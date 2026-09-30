'use client'

import * as DropdownMenu from '@radix-ui/react-dropdown-menu'
import { FiCheck, FiChevronDown } from 'react-icons/fi'
import { useCurrency } from './CurrencyContext'

export default function CurrencySwitcher({ locale }: { locale: string }) {
  const { currency, setCurrency } = useCurrency()
  const isArabic = locale === 'ar'
  const label = isArabic ? 'عملة العرض' : 'Display currency'

  return (
    <div className='currency-switcher'>
      <DropdownMenu.Root dir={isArabic ? 'rtl' : 'ltr'} modal={false}>
        <DropdownMenu.Trigger
          className='currency-trigger'
          aria-label={`${label}: ${currency}`}
        >
          <span>{currency}</span>
          <FiChevronDown aria-hidden='true' />
        </DropdownMenu.Trigger>
        <DropdownMenu.Portal>
          <DropdownMenu.Content
            className='currency-menu'
            align='end'
            sideOffset={8}
            collisionPadding={12}
          >
            <DropdownMenu.Label className='currency-menu-label'>
              {label}
            </DropdownMenu.Label>
            <DropdownMenu.RadioGroup
              value={currency}
              onValueChange={value => {
                if (value === 'USD' || value === 'AUD') setCurrency(value)
              }}
            >
              {(
                [
                  ['USD', isArabic ? 'دولار أمريكي' : 'US dollar'],
                  ['AUD', isArabic ? 'دولار أسترالي' : 'Australian dollar']
                ] as const
              ).map(([code, name]) => (
                <DropdownMenu.RadioItem
                  key={code}
                  value={code}
                  className='currency-option'
                >
                  <span className='currency-code'>{code}</span>
                  <span className='currency-name'>{name}</span>
                  <span className='currency-check'>
                    <DropdownMenu.ItemIndicator>
                      <FiCheck aria-hidden='true' />
                    </DropdownMenu.ItemIndicator>
                  </span>
                </DropdownMenu.RadioItem>
              ))}
            </DropdownMenu.RadioGroup>
            <p className='currency-menu-note'>
              {isArabic
                ? 'الدفع بالدولار الأمريكي. مبالغ AUD تقديرية.'
                : 'Checkout in USD. AUD amounts are estimates.'}
            </p>
          </DropdownMenu.Content>
        </DropdownMenu.Portal>
      </DropdownMenu.Root>
    </div>
  )
}
