'use client'

import type { FormEvent } from 'react'
import { siteContact } from '@/lib/site-content'
import Button from './Button'

export default function ProjectPartnerForm({
  locale,
  title
}: {
  locale: string
  title: string
}) {
  const ar = locale === 'ar'
  const fields = [
    ['organisation', ar ? 'المنظمة' : 'Organisation', 'text'],
    [
      'country',
      ar ? 'الدولة / المقر الرئيسي' : 'Country / headquarters',
      'text'
    ],
    ['name', ar ? 'اسم المسؤول' : 'Contact name', 'text'],
    ['role', ar ? 'المنصب' : 'Role', 'text'],
    ['email', ar ? 'البريد الإلكتروني للعمل' : 'Work email', 'email'],
    ['phone', ar ? 'الهاتف / واتساب' : 'Phone / WhatsApp', 'tel']
  ]
  const selects = [
    [
      'lebanonOffice',
      ar ? 'مكتب في لبنان' : 'Country office present in Lebanon',
      ar ? ['نعم', 'لا'] : ['Yes', 'No']
    ],
    [
      'funding',
      ar ? 'مصدر التمويل' : 'Funding source',
      ar
        ? ['تمويل ذاتي', 'جهة مانحة مؤسسية', 'قيد التأكيد']
        : ['Own funds', 'Institutional donor', 'To be confirmed']
    ],
    [
      'type',
      ar ? 'نوع المنظمة' : 'Organisation type',
      ar
        ? ['منظمة غير حكومية', 'وكالة أممية', 'مؤسسة', 'جهة مانحة', 'أخرى']
        : [
            'NGO / INGO',
            'UN agency',
            'Foundation',
            'Institutional donor',
            'Other'
          ]
    ],
    [
      'engagement',
      ar ? 'نوع الشراكة' : 'Engagement type',
      ar
        ? ['شريك منفّذ', 'اتفاقية خدمات', 'استجابة طارئة', 'برنامج مشترك']
        : [
            'Implementing partner',
            'Service agreement',
            'Emergency response',
            'Co-branded programme'
          ]
    ],
    [
      'budget',
      ar ? 'الميزانية التقديرية' : 'Indicative budget (USD)',
      ['< 5,000', '5,000–25,000', '25,000–100,000', '100,000+']
    ],
    [
      'timeline',
      ar ? 'الجدول الزمني' : 'Timeline',
      ar
        ? ['خلال شهر', '١–٣ أشهر', '٣–٦ أشهر', 'قيد التخطيط']
        : ['Within a month', '1–3 months', '3–6 months', 'Still planning']
    ]
  ] as const
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const lines = [...fields, ...selects].map(
      ([key, label]) => `${label}: ${data.get(key) || '—'}`
    )
    lines.push(
      `${ar ? 'النطاق المطلوب' : 'Scope required'}: ${data.getAll('scope').join(', ') || '—'}`,
      `${ar ? 'المتطلبات' : 'Requirements'}: ${data.getAll('requirements').join(', ') || '—'}`,
      String(data.get('message') || '')
    )
    window.location.href = `mailto:${siteContact.email}?subject=${encodeURIComponent(`${ar ? 'طلب شراكة' : 'Partnership enquiry'} — ${title}`)}&body=${encodeURIComponent(lines.join('\n'))}`
  }
  return (
    <form className='project-partner-form' onSubmit={submit}>
      <h3>{ar ? 'اطلب ملف الشراكة' : 'Request a partnership pack'}</h3>
      <p>
        {ar
          ? 'أخبرنا عن مشروعك واحتياجاتك لمناقشة التكاليف والتنفيذ والتقارير.'
          : 'Tell us about your programme to discuss costs, delivery capacity and reporting.'}
      </p>
      <div className='project-form-grid'>
        {[
          'organisation',
          'type',
          'country',
          'lebanonOffice',
          'name',
          'role',
          'email',
          'phone',
          'funding',
          'engagement',
          'budget',
          'timeline'
        ].map(key => {
          const field = fields.find(item => item[0] === key)
          const select = selects.find(item => item[0] === key)
          if (field)
            return (
              <label key={key}>
                {field[1]}
                <input
                  name={key}
                  type={field[2]}
                  required={['organisation', 'name', 'email'].includes(key)}
                  maxLength={150}
                  autoComplete={
                    key === 'email'
                      ? 'email'
                      : key === 'name'
                        ? 'name'
                        : key === 'phone'
                          ? 'tel'
                          : key === 'organisation'
                            ? 'organization'
                            : undefined
                  }
                />
              </label>
            )
          if (select)
            return (
              <label key={key}>
                {select[1]}
                <select name={key} defaultValue=''>
                  <option value=''>{ar ? 'اختر' : 'Select an option'}</option>
                  {select[2].map(option => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </label>
            )
          return null
        })}
      </div>
      <fieldset>
        <legend>
          {ar
            ? 'النطاق المطلوب (اختر كل ما ينطبق)'
            : 'Scope required (select all)'}
        </legend>
        <div className='project-scope-options'>
          {(ar
            ? [
                'وجبات ساخنة',
                'حصص غذائية',
                'استجابة طارئة',
                'قوائم مستفيدين',
                'مراقبة مستقلة',
                'هوية مشتركة'
              ]
            : [
                'Hot meals',
                'Food parcels',
                'Emergency surge',
                'Beneficiary lists',
                'Third-party monitoring',
                'Co-branding'
              ]
          ).map(label => (
            <label key={label}>
              <input type='checkbox' name='scope' value={label} />
              <span>{label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend>
          {ar ? 'متطلبات العناية الواجبة' : 'Your due diligence requirements'}
        </legend>
        {(ar
          ? [
              'استكمال نموذج تقييم الشريك',
              'سياسات الحماية',
              'زيارة ميدانية قبل الاتفاق',
              'إتاحة المراقبة لطرف ثالث'
            ]
          : [
              'Complete our partner assessment form',
              'Safeguarding documentation',
              'Site visit before agreement',
              'Third-party monitoring access'
            ]
        ).map(label => (
          <label className='project-check' key={label}>
            <input name='requirements' type='checkbox' value={label} />
            {label}
          </label>
        ))}
      </fieldset>
      <label>
        {ar ? 'أخبرنا عن البرنامج' : 'Tell us about the programme'}
        <textarea
          name='message'
          rows={4}
          maxLength={2000}
          placeholder={
            ar
              ? 'المواقع والفئات المستهدفة والاحتياجات…'
              : 'Locations, target communities, scope and reporting requirements…'
          }
        />
      </label>
      <Button variant='yellow' type='submit'>
        {ar ? 'فتح طلب الشراكة بالبريد' : 'Open partnership email'}{' '}
        <span aria-hidden='true'>→</span>
      </Button>
      <p className='project-form-note'>
        {ar
          ? 'يفتح مسودة في تطبيق البريد. لن يُرسل الطلب حتى ترسله بنفسك.'
          : 'Opens a draft in your email app. Nothing is sent until you send the email.'}
      </p>
    </form>
  )
}
