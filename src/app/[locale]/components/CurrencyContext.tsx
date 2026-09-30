'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { AUD_TO_USD } from '@/lib/utils'

type Currency = 'USD' | 'AUD'
const CurrencyContext = createContext<{
  currency: Currency
  setCurrency: (currency: Currency) => void
}>({ currency: 'USD', setCurrency: () => {} })

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, updateCurrency] = useState<Currency>('USD')
  useEffect(() => {
    try {
      if (localStorage.getItem('display-currency') === 'AUD')
        updateCurrency('AUD')
    } catch {
      /* Storage can be unavailable in private browsing. */
    }
    function sync(event: StorageEvent) {
      if (event.key === 'display-currency')
        updateCurrency(event.newValue === 'AUD' ? 'AUD' : 'USD')
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])
  function setCurrency(value: Currency) {
    updateCurrency(value)
    try {
      localStorage.setItem('display-currency', value)
    } catch {
      /* Keep the in-memory preference. */
    }
  }
  return (
    <CurrencyContext.Provider value={{ currency, setCurrency }}>
      {children}
    </CurrencyContext.Provider>
  )
}

export function useCurrency() {
  const context = useContext(CurrencyContext)
  return {
    ...context,
    fromUsd: (amount: number) =>
      context.currency === 'AUD'
        ? Math.round((amount / AUD_TO_USD) * 100) / 100
        : amount,
    toUsd: (amount: number) =>
      context.currency === 'AUD'
        ? Math.round(amount * AUD_TO_USD * 100) / 100
        : amount
  }
}
