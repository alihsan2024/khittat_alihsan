import { FiMail, FiMapPin, FiClock, FiPhone } from 'react-icons/fi'
import { siteContact, getHomeCopy } from '@/lib/site-content'
import ProjectPartnerForm from './ProjectPartnerForm'

export default function ContactContent({ locale }: { locale: string }) {
  const ar = locale === 'ar'
  const c = getHomeCopy(locale)
  return (
    <div className='info-page contact-page'>
      <section className='contact-intro site-container'>
        <p className='eyebrow'>
          {ar ? 'تواصل معنا' : 'Contact & partnerships'}
        </p>
        <h1>
          {ar ? 'لنصنع الأثر' : 'Let’s make a difference'}
          <br />
          <em>{ar ? 'معاً.' : 'together.'}</em>
        </h1>
        <p>
          {ar
            ? 'لديك سؤال عن التبرعات أو فكرة لمشروع؟ تواصل مع فريقنا في شمال لبنان. وللشراكات، شاركنا خطتك عبر النموذج أدناه.'
            : 'Have a question about giving, or a programme you’d like to bring to life? Reach our team in North Lebanon, or tell us about your partnership below.'}
        </p>
      </section>
      <section
        className='site-container contact-cards'
        aria-label={ar ? 'معلومات التواصل' : 'Contact details'}
      >
        <a href={`mailto:${siteContact.email}`}>
          <FiMail />
          <span>{ar ? 'البريد الإلكتروني' : 'Email our team'}</span>
          <strong>
            <bdi>{siteContact.email}</bdi>
          </strong>
          <small>
            {ar ? 'للاستفسارات والشراكات' : 'Enquiries and partnerships'} ↗
          </small>
        </a>
        <a href={siteContact.phoneHref}>
          <FiPhone />
          <span>{ar ? 'اتصل بنا' : 'Call our office'}</span>
          <strong>
            <bdi>{siteContact.phone}</bdi>
          </strong>
          <small>{ar ? 'يسعدنا التواصل معك' : 'We’re happy to help'} ↗</small>
        </a>
        <a
          href={siteContact.whatsapp}
          target='_blank'
          rel='noopener noreferrer'
        >
          <FiPhone />
          <span>{ar ? 'واتساب' : 'Message on WhatsApp'}</span>
          <strong>
            <bdi>+961 76 482 281</bdi>
          </strong>
          <small>
            {ar ? 'ابدأ محادثة مع الفريق' : 'Start a conversation'} ↗
          </small>
        </a>
      </section>
      <section id='partner' className='contact-partner info-soft'>
        <div className='site-container contact-partner-grid'>
          <div>
            <p className='eyebrow'>{c.partnerEyebrow}</p>
            <h2>
              {c.partnerTitle}
              <br />
              <em>{c.partnerAccent}</em>
            </h2>
            <p>{c.partnerDescription}</p>
            <ol className='contact-steps'>
              {c.steps.map((step, i) => (
                <li key={step}>
                  <span>0{i + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
            <div className='contact-office'>
              <FiMapPin />
              <div>
                <h3>{ar ? 'مكتبنا في طرابلس' : 'Our Tripoli office'}</h3>
                <p>
                  {ar
                    ? 'طرابلس، شارع المئتين، بناية المنتزه، الطابق الأرضي'
                    : 'Meetien Street, Al-Mohntazah Building, Ground Floor, Tripoli'}
                </p>
              </div>
            </div>
            <div className='contact-office'>
              <FiClock />
              <div>
                <h3>{ar ? 'ساعات العمل' : 'Office hours'}</h3>
                <p>
                  {ar
                    ? 'الاثنين – الجمعة، ٨ صباحاً – ٤ مساءً (بتوقيت لبنان)'
                    : 'Monday–Friday, 8 am–4 pm (Lebanon time)'}
                </p>
              </div>
            </div>
          </div>
          <ProjectPartnerForm
            locale={locale}
            title={
              ar ? 'شراكة مع خطة الإحسان' : 'Partner with Khittat Al Ihsan'
            }
          />
        </div>
      </section>
    </div>
  )
}
