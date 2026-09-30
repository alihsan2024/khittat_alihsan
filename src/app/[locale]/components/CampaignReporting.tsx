import { FiArrowUpRight, FiCheck, FiFileText } from 'react-icons/fi'
import { siteContact } from '@/lib/site-content'
import type { ProjectMedia } from '@/lib/project-media'
export default function CampaignReporting({
  locale,
  title,
  documentsInput,
  kind
}: {
  locale: string
  title: string
  documentsInput?: ProjectMedia['documents']
  kind?: string
}) {
  const ar = locale === 'ar'
  const text = (en: string, arabic: string) => (ar ? arabic : en)
  const documents = documentsInput || []
  const medical = kind === 'health-medical-assistance'
  const orphan = kind === 'orphan-sponsorship'
  const documentNames = ar
    ? [
        'شهادة تسجيل الجمعية',
        'النظام الأساسي ومجلس الإدارة',
        'القوائم المالية المدققة',
        'سياسة الحماية ومنع الاستغلال والاعتداء الجنسي',
        'سياسة مكافحة تمويل الإرهاب',
        'حماية البيانات والموافقة',
        'الهيكل التنظيمي والقدرة الميدانية',
        'خطاب التحقق البنكي'
      ]
    : [
        'NGO registration certificate',
        'Statutes and board information',
        'Audited financial statements',
        'Safeguarding & PSEA policy',
        'Anti-terrorism financing policy',
        'Data protection and consent',
        'Organisation chart & field capacity',
        'Bank verification letter'
      ]
  const enquiry = (subject: string) =>
    `mailto:${siteContact.email}?subject=${encodeURIComponent(`${title} — ${subject}`)}`
  return (
    <section className='project-section'>
      <div className='site-container'>
        <div className='project-section-heading'>
          <div>
            <p className='project-eyebrow'>
              {text('Reporting & compliance', 'التقارير والامتثال')}
            </p>
            <h2>
              {text(
                'Built to survive your due diligence',
                'وثائق تستوفي متطلبات العناية الواجبة'
              )}
            </h2>
          </div>
          <a
            className='site-pill lavender'
            href={enquiry(
              text('Request documentation pack', 'طلب ملف الوثائق')
            )}
          >
            {text('Request the full pack', 'اطلب الملف الكامل')}{' '}
            <FiArrowUpRight />
          </a>
        </div>
        <p className='project-section-intro'>
          {text(
            'International organisations and institutional donors carry reporting obligations to their own funders. We are set up to feed that chain — documented at beneficiary level, screened, audited and delivered on a fixed cadence.',
            'تتحمل المنظمات الدولية والجهات المانحة المؤسسية مسؤوليات إعداد التقارير لمموليها. نوفر التوثيق على مستوى المستفيد والتحقق والتدقيق والتقارير وفق جدول محدد.'
          )}
        </p>
        <div className='project-compliance-grid'>
          {[
            [
              text('Legal status', 'الوضع القانوني'),
              text(
                `Lebanese NGO · ${siteContact.registration}`,
                `جمعية لبنانية · ${siteContact.registration}`
              )
            ],
            [
              text('Financial controls', 'الضوابط المالية'),
              text(
                'Segregated project accounts, dual authorisation on payments, annual independent audit.',
                'حسابات منفصلة للمشاريع واعتماد مزدوج للمدفوعات وتدقيق سنوي مستقل.'
              )
            ],
            [
              text('Safeguarding & PSEA', 'الحماية ومنع الاستغلال'),
              text(
                'Written safeguarding and PSEA policies, staff code of conduct, and a complaints channel.',
                'سياسات حماية مكتوبة ومدونة سلوك للموظفين وقناة للشكاوى.'
              )
            ],
            [
              text('Anti-diversion', 'منع تحويل المساعدات'),
              text(
                'Beneficiary screening, signed distribution sheets and serial-numbered vouchers on every round.',
                'التحقق من المستفيدين وسجلات توزيع موقّعة وقسائم مرقمة في كل جولة.'
              )
            ]
          ].map(([heading, body]) => (
            <article key={heading}>
              <FiCheck />
              <h3>{heading}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
        <div className='project-reporting-grid'>
          <div className='project-reporting-copy'>
            <div className='project-cadence'>
              <p className='project-eyebrow'>
                {text('What you receive, and when', 'ما تتلقونه ومتى')}
              </p>
              <h3>{text('Reporting cadence', 'جدول التقارير')}</h3>
              <dl>
                {[
                  [
                    text('Within 48 hrs', 'خلال ٤٨ ساعة'),
                    medical
                      ? text(
                          'Hospital invoices, receipts and signed case notes for every settlement.',
                          'فواتير المستشفى والإيصالات وملاحظات الحالة الموقّعة لكل تسديد.'
                        )
                      : text(
                          'Signed distribution sheets and raw field photographs from each round.',
                          'سجلات توزيع موقّعة وصور ميدانية أصلية لكل جولة.'
                        )
                  ],
                  [
                    text('Weekly', 'أسبوعياً'),
                    medical
                      ? text(
                          'Cases funded and amounts settled against the agreed target.',
                          'الحالات المموّلة والمبالغ المسددة مقارنة بالهدف المتفق عليه.'
                        )
                      : text(
                          'Delivery counts and beneficiary numbers against the agreed target.',
                          'أعداد التوزيع والمستفيدين مقارنة بالهدف المتفق عليه.'
                        )
                  ],
                  [
                    orphan
                      ? text('Quarterly', 'كل ثلاثة أشهر')
                      : text('Monthly', 'شهرياً'),
                    orphan
                      ? text(
                          'Sponsor reports, school progress, health notes and photographs.',
                          'تقارير الكافل والتقدم الدراسي والملاحظات الصحية والصور.'
                        )
                      : text(
                          'Narrative report, edited footage and a reconciled expenditure summary.',
                          'تقرير سردي ولقطات محررة وملخص نفقات مطابق للحسابات.'
                        )
                  ],
                  [
                    text('End of project', 'نهاية المشروع'),
                    text(
                      'Final report, full beneficiary list, and an audit trail against your log frame.',
                      'تقرير نهائي وقائمة مستفيدين كاملة ومسار تدقيق وفق إطاركم المنطقي.'
                    )
                  ],
                  [
                    text('On request', 'عند الطلب'),
                    text(
                      'Live site visit, remote verification call, or third-party monitoring access.',
                      'زيارة ميدانية أو اتصال للتحقق عن بُعد أو إتاحة المراقبة لطرف ثالث.'
                    )
                  ]
                ].map(([heading, body]) => (
                  <div key={heading}>
                    <dt>{heading}</dt>
                    <dd>{body}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className='project-verify'>
              <p className='project-eyebrow'>
                {text('Verify it yourself', 'تحققوا بأنفسكم')}
              </p>
              <h3>
                {text(
                  'You do not have to take our word for any of it',
                  'يمكنكم التحقق من كل خطوة بأنفسكم'
                )}
              </h3>
              <p>
                {text(
                  'Ask about a site visit, a remote project update, or the documentation you need before partnering with us.',
                  'استفسر عن زيارة ميدانية أو تحديث عن بُعد أو الوثائق اللازمة قبل الشراكة معنا.'
                )}
              </p>
              <a
                className='site-pill yellow'
                href={enquiry(
                  text(
                    'Project verification enquiry',
                    'استفسار عن توثيق المشروع'
                  )
                )}
              >
                {text('Arrange a visit', 'رتّب زيارة')} <FiArrowUpRight />
              </a>
            </div>
          </div>
          <div className='project-documents'>
            <h3>{text('Due diligence pack', 'ملف العناية الواجبة')}</h3>
            {documents.length
              ? documents.map(doc => (
                  <a
                    href={doc.url}
                    key={doc.url}
                    target='_blank'
                    rel='noopener noreferrer'
                  >
                    <FiFileText />
                    <span>{ar ? doc.titleAr || doc.title : doc.title}</span>
                    <FiArrowUpRight />
                  </a>
                ))
              : documentNames.map(name => (
                  <a href={enquiry(name)} key={name}>
                    <FiFileText />
                    <span>
                      {name}
                      <small>
                        {text('Request by email', 'اطلب عبر البريد')}
                      </small>
                    </span>
                    <FiArrowUpRight />
                  </a>
                ))}
          </div>
        </div>
      </div>
    </section>
  )
}
