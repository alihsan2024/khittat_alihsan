'use client'
import { useState, type FormEvent } from 'react'
import { FiArrowRight, FiEye, FiEyeOff, FiLock } from 'react-icons/fi'

export default function MaintenanceAccess({
  locale,
  enabled
}: {
  locale: string
  enabled: boolean
}) {
  const ar = locale === 'ar'
  const [password, setPassword] = useState('')
  const [visible, setVisible] = useState(false)
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending) return
    setPending(true)
    setError('')
    try {
      const response = await fetch('/api/maintenance/unlock', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      })
      const data = await response.json()
      if (!response.ok) {
        setError(
          data.error === 'limited'
            ? ar
              ? 'محاولات كثيرة. حاول مجدداً بعد ١٥ دقيقة.'
              : 'Too many attempts. Please try again in 15 minutes.'
            : data.error === 'incorrect'
              ? ar
                ? 'كلمة المرور غير صحيحة. حاول مجدداً.'
                : 'That password isn’t correct. Please try again.'
              : ar
                ? 'تعذّر فتح المعاينة. يرجى التواصل مع الفريق.'
                : 'Preview access is unavailable. Please contact the team.'
        )
        return
      }
      setPassword('')
      const path = window.location.pathname
      window.location.assign(
        /^\/(en|ar)\/maintenance\/?$/.test(path)
          ? `/${locale}`
          : path + window.location.search + window.location.hash
      )
    } catch {
      setError(
        ar
          ? 'تعذّر الاتصال. حاول مجدداً.'
          : 'Unable to connect. Please try again.'
      )
    } finally {
      setPending(false)
    }
  }
  return (
    <details className='maintenance-access'>
      <summary>
        <FiLock aria-hidden='true' />
        {ar ? 'الدخول إلى المعاينة' : 'Preview access'}
        <span aria-hidden='true'>+</span>
      </summary>
      {enabled ? (
        <form onSubmit={submit}>
          <label htmlFor='maintenance-password'>
            {ar ? 'كلمة مرور الموقع' : 'Website password'}
          </label>
          <div className='maintenance-password'>
            <input
              id='maintenance-password'
              name='password'
              type={visible ? 'text' : 'password'}
              autoComplete='current-password'
              required
              maxLength={256}
              value={password}
              onChange={e => setPassword(e.target.value)}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'maintenance-error' : undefined}
            />
            <button
              type='button'
              onClick={() => setVisible(!visible)}
              aria-label={
                visible
                  ? ar
                    ? 'إخفاء كلمة المرور'
                    : 'Hide password'
                  : ar
                    ? 'إظهار كلمة المرور'
                    : 'Show password'
              }
            >
              {visible ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>
          {error && (
            <p
              id='maintenance-error'
              className='maintenance-error'
              role='alert'
            >
              {error}
            </p>
          )}
          <button className='site-pill yellow' type='submit' disabled={pending}>
            {pending
              ? ar
                ? 'جارٍ التحقق…'
                : 'Checking…'
              : ar
                ? 'الدخول إلى الموقع'
                : 'Enter website'}
            <FiArrowRight aria-hidden='true' />
          </button>
          <p className='maintenance-access-note'>
            {ar
              ? 'تبقى المعاينة متاحة في هذا المتصفح لمدة ٧ أيام.'
              : 'Preview access lasts for 7 days in this browser.'}
          </p>
        </form>
      ) : (
        <p>
          {ar
            ? 'تواصل مع الفريق للحصول على صلاحية الدخول.'
            : 'Contact the team to arrange preview access.'}
        </p>
      )}
    </details>
  )
}
