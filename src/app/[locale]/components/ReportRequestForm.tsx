'use client'

import { FormEvent } from 'react'
import { useLocale } from 'next-intl'
import { getHomeCopy, siteContact } from '@/lib/site-content'
import Button from './Button'

export default function ReportRequestForm() {
  const c = getHomeCopy(useLocale())
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const body = `${c.name}: ${data.get('name')}\n${c.email}: ${data.get('email')}\n${c.organisation}: ${data.get('organisation') || '—'}\n${c.country}: ${data.get('country')}\n\n${c.formTitle}\n${data.get('updates') ? c.consent : ''}`
    window.location.href = `mailto:${siteContact.email}?subject=${encodeURIComponent(c.formTitle)}&body=${encodeURIComponent(body)}`
  }
  return (
    <form className='report-form' onSubmit={submit}>
      <h3>{c.formTitle}</h3>
      {[
        {
          key: 'name',
          label: c.name,
          placeholder: c.namePlaceholder,
          auto: 'name'
        },
        {
          key: 'email',
          label: c.email,
          placeholder: c.emailPlaceholder,
          auto: 'email'
        },
        {
          key: 'organisation',
          label: c.organisation,
          placeholder: c.organisationPlaceholder,
          auto: 'organization'
        },
        {
          key: 'country',
          label: c.country,
          placeholder: c.countryPlaceholder,
          auto: 'country-name'
        }
      ].map(field => (
        <label key={field.key} htmlFor={`report-${field.key}`}>
          {field.label}
          <input
            id={`report-${field.key}`}
            name={field.key}
            type={field.key === 'email' ? 'email' : 'text'}
            autoComplete={field.auto}
            required={field.key !== 'organisation'}
            maxLength={200}
            placeholder={field.placeholder}
          />
        </label>
      ))}
      <label className='consent-row'>
        <input type='checkbox' name='updates' />
        <span>{c.consent}</span>
      </label>
      <Button variant='yellow' type='submit'>
        {c.send}
        <span className='direction-arrow' aria-hidden='true'>
          →
        </span>
      </Button>
      <p className='form-note'>{c.formNote}</p>
    </form>
  )
}
