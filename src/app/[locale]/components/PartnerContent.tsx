import Image from 'next/image'
import Link from 'next/link'
import { FiArrowUpRight, FiCheck, FiMail, FiPhone } from 'react-icons/fi'
import { getHomeCopy, siteContact, siteMedia } from '@/lib/site-content'
import { designMedia } from '@/lib/design-media'
import CampaignReporting from './CampaignReporting'
import ProjectPartnerForm from './ProjectPartnerForm'

export default function PartnerContent({ locale }: { locale: string }) {
  const ar = locale === 'ar'
  const t = (en: string, arabic: string) => (ar ? arabic : en)
  const c = getHomeCopy(locale)
  const pack = `mailto:${siteContact.email}?subject=${encodeURIComponent(t('Request a partnership pack', 'طلب ملف الشراكة'))}`
  const ways = [
    [
      t('Sub-award / implementing partner', 'منحة فرعية / شريك منفّذ'),
      t(
        'You hold the grant and the donor relationship. We deliver against your log frame, your indicators and your reporting calendar.',
        'تحتفظون بالمنحة وعلاقة الجهة المانحة، وننفّذ وفق إطاركم المنطقي ومؤشراتكم وجدول تقاريركم.'
      ),
      [
        t('Full compliance pack', 'ملف امتثال كامل'),
        t('Log frame reporting', 'تقارير وفق الإطار المنطقي'),
        t('Your templates completed', 'استكمال نماذجكم')
      ]
    ],
    [
      t('Service agreement', 'اتفاقية خدمات'),
      t(
        'A fixed quantity of output over a fixed window, priced per unit. Simplest route when the scope is already known.',
        'مخرجات بكمية وفترة محددتين وتسعير لكل وحدة، وهي الطريقة الأبسط عندما يكون النطاق واضحاً.'
      ),
      [
        t('Unit-priced', 'تسعير لكل وحدة'),
        t('Fixed delivery window', 'فترة تنفيذ محددة'),
        t('Per-round documentation', 'توثيق لكل جولة')
      ]
    ],
    [
      t('Emergency surge', 'استجابة طارئة موسّعة'),
      t(
        'Additional volume spun up inside a week when a displacement, storm or escalation hits the north.',
        'زيادة حجم الاستجابة خلال أسبوع عند حدوث نزوح أو عاصفة أو تصعيد في الشمال.'
      ),
      [
        t('Rapid activation', 'تفعيل سريع'),
        t('Existing supplier lines', 'شبكة موردين قائمة'),
        t('Daily situation updates', 'تحديثات يومية')
      ]
    ],
    [
      t('Co-branded programme', 'برنامج بهوية مشتركة'),
      t(
        'Joint visibility on packaging, signage, footage and reporting where your donor requires attribution.',
        'إظهار الهوية المشتركة على العبوات واللافتات والصور والتقارير وفق متطلبات الجهة المانحة.'
      ),
      [
        t('Dual branding', 'هوية مشتركة'),
        t('Shared media assets', 'مواد إعلامية مشتركة'),
        t('Named in reporting', 'ذكر الشريك في التقارير')
      ]
    ]
  ] as const
  const sectors = [
    [
      t('Food security', 'الأمن الغذائي'),
      t(
        'Hot meals from our own kitchen, food parcels, seasonal and emergency distributions.',
        'وجبات ساخنة من مطبخنا وحصص غذائية وتوزيعات موسمية وطارئة.'
      ),
      'food-security'
    ],
    [
      t('Health & medical', 'الصحة والمساعدة الطبية'),
      t(
        'Hospital fee settlement, chemotherapy, cataract surgery, prosthetics and hearing aids.',
        'تسديد رسوم المستشفيات والعلاج الكيميائي وجراحة المياه البيضاء والأطراف الاصطناعية والسماعات.'
      ),
      'health-medical-assistance'
    ],
    [
      t('Orphan & widow support', 'دعم الأيتام والأرامل'),
      t(
        'Case-worked sponsorship with monthly home visits and quarterly written reporting.',
        'كفالة مع متابعة حالات وزيارات منزلية شهرية وتقارير مكتوبة فصلية.'
      ),
      'orphan-sponsorship'
    ],
    [
      t('Winter response', 'الاستجابة الشتوية'),
      t(
        'Heating fuel, blankets, clothing and shelter repair across the northern villages.',
        'وقود تدفئة وبطانيات وملابس وإصلاح مأوى في قرى الشمال.'
      ),
      'winter-appeal'
    ],
    [
      t('Livelihoods', 'سبل العيش'),
      t(
        'Income-generating assets such as street food carts, equipment and start-up stock.',
        'أصول مدرّة للدخل مثل عربات الطعام والمعدات ومخزون بدء المشاريع.'
      ),
      'sadaka-jariya'
    ],
    [
      t('Cash & vouchers', 'المساعدات والقسائم'),
      t(
        'Supermarket vouchers and utility settlement against a verified beneficiary list.',
        'قسائم مشتريات وتسديد فواتير وفق قوائم مستفيدين جرى التحقق منها.'
      ),
      'zakat-fund'
    ]
  ]
  const steps = [
    [
      t('Project planning', 'تخطيط المشروع'),
      t(
        'Scope, caseload, budget and deliverables agreed in writing before anything moves.',
        'الاتفاق خطياً على النطاق وعدد الحالات والميزانية والمخرجات قبل التنفيذ.'
      ),
      t('2 days', 'يومان')
    ],
    [
      t('Local assessment & coordination', 'التقييم والتنسيق المحلي'),
      t(
        'Field verification of households and coordination with municipalities and camp committees.',
        'التحقق الميداني من الأسر والتنسيق مع البلديات ولجان المخيمات.'
      ),
      t('3–7 days', '٣–٧ أيام')
    ],
    [
      t('Procurement & preparation', 'الشراء والتحضير'),
      t(
        'Local sourcing at market rates, with quotes and invoices retained for your audit trail.',
        'شراء محلي بأسعار السوق مع حفظ عروض الأسعار والفواتير للتدقيق.'
      ),
      t('3–5 days', '٣–٥ أيام')
    ],
    [
      t('Field implementation', 'التنفيذ الميداني'),
      t(
        'Our own staff deliver and distribute directly. No sub-contracting.',
        'يتولى فريقنا التسليم والتوزيع مباشرة دون تعاقد من الباطن.'
      ),
      t('Per schedule', 'وفق الجدول')
    ],
    [
      t('Monitoring & quality control', 'المراقبة وضبط الجودة'),
      t(
        'Follow-up visits confirm resources reached the intended households and were used as intended.',
        'تتحقق زيارات المتابعة من وصول الموارد إلى الأسر المقصودة واستخدامها في غرضها.'
      ),
      t('Ongoing', 'مستمر')
    ],
    [
      t('Documentation & reporting', 'التوثيق والتقارير'),
      t(
        'Beneficiary lists, signed sheets, photography, video and a written implementation report.',
        'قوائم مستفيدين وسجلات موقّعة وصور وفيديو وتقرير تنفيذ مكتوب.'
      ),
      t('48 hrs–monthly', '٤٨ ساعة–شهرياً')
    ]
  ]
  const faqs = [
    [
      t(
        'Can you complete our own partner assessment form?',
        'هل يمكنكم استكمال نموذج تقييم الشريك الخاص بنا؟'
      ),
      t(
        'Send your template with the enquiry. We will review the questions, identify the supporting documents available and agree any further information needed before an agreement.',
        'أرسلوا نموذجكم مع الاستفسار. نراجع الأسئلة والوثائق الداعمة المتاحة ونتفق على أي معلومات إضافية قبل الاتفاق.'
      )
    ],
    [
      t(
        'What is your overhead or management fee?',
        'ما الرسوم الإدارية أو تكاليف الإدارة؟'
      ),
      t(
        'Fees depend on the scope, sector, caseload and reporting requirements. Ask for a costed proposal so programme costs and management costs can be reviewed together before you commit.',
        'تختلف الرسوم حسب النطاق والقطاع وعدد الحالات ومتطلبات التقارير. اطلبوا عرضاً مفصلاً لمراجعة تكاليف البرنامج والإدارة قبل الالتزام.'
      )
    ],
    [
      t(
        'Do you sub-contract any part of delivery?',
        'هل تتعاقدون من الباطن لتنفيذ التوزيع؟'
      ),
      t(
        'Our field team implements and distributes directly. Medical treatment and specialist supplies are provided through hospitals and licensed suppliers; the delivery arrangements are set out during scoping.',
        'ينفّذ فريقنا الميداني التوزيع مباشرة. يُقدّم العلاج والمستلزمات المتخصصة عبر المستشفيات والموردين المرخصين، وتُحدد الترتيبات خلال التخطيط.'
      )
    ],
    [
      t(
        'How do you screen beneficiaries against sanctions lists?',
        'كيف تتحققون من المستفيدين وفق متطلبات قوائم العقوبات؟'
      ),
      t(
        'Share your donor’s screening requirements and required evidence. We will review the applicable process and documentation with you before agreeing the beneficiary selection and reporting plan.',
        'شاركوا متطلبات الجهة المانحة والوثائق المطلوبة. نراجع معكم الإجراءات والتوثيق قبل اعتماد خطة اختيار المستفيدين والتقارير.'
      )
    ],
    [
      t(
        'Can our donor conduct a site visit or third-party monitoring?',
        'هل يمكن للجهة المانحة إجراء زيارة أو مراقبة مستقلة؟'
      ),
      t(
        'Request a visit or monitoring arrangement in the form below. We will coordinate the location, timing and access with the field team, including privacy and consent requirements.',
        'اطلبوا زيارة أو ترتيباً للمراقبة في النموذج أدناه. ننسق الموقع والموعد والوصول مع الفريق مع مراعاة الخصوصية والموافقة.'
      )
    ],
    [
      t(
        'What happens if a distribution cannot be completed as planned?',
        'ماذا يحدث إذا تعذر إكمال التوزيع كما هو مخطط؟'
      ),
      t(
        'The team discusses the constraint and a revised delivery plan with the partner. Reporting expectations, escalation contacts and any changes to scope should be agreed before implementation.',
        'يناقش الفريق العائق وخطة التنفيذ المعدلة مع الشريك. تُتفق مسبقاً متطلبات التقارير وجهات التصعيد والتغييرات في النطاق.'
      )
    ],
    [
      t(
        'Which currencies can you receive, and through which banking channel?',
        'ما العملات وقنوات التحويل المتاحة؟'
      ),
      t(
        'The website displays USD and AUD; online donation checkout currently uses a manual Wise transfer in USD. For institutional grants, request the verified banking instructions and agree the settlement currency with our team.',
        'يعرض الموقع الدولار الأمريكي والأسترالي، ويستخدم إتمام التبرع حالياً تحويل Wise يدوي بالدولار الأمريكي. للمنح المؤسسية، اطلبوا بيانات التحويل المعتمدة واتفقوا على عملة التسوية مع الفريق.'
      )
    ]
  ]
  const stats = [
    [t('2018', '٢٠١٨'), t('operating continuously since', 'نعمل باستمرار منذ')],
    ['3', t('governorates covered', 'محافظات نغطيها')],
    [
      t('48 hrs', '٤٨ ساعة'),
      t('to signed distribution sheets', 'لتسليم سجلات التوزيع الموقّعة')
    ],
    [t('2 days', 'يومان'), t('to a costed proposal', 'لإعداد عرض تكلفة')]
  ]
  return (
    <div className='project-page partner-page'>
      <section className='project-hero partner-hero'>
        <Image
          className='project-hero-media'
          src={siteMedia.heroImage}
          alt=''
          fill
          priority
          sizes='100vw'
        />
        <div className='project-hero-shade' />
        <div className='site-container project-hero-inner'>
          <nav
            className='project-breadcrumb'
            aria-label={t('Breadcrumb', 'مسار التنقل')}
          >
            <Link href={`/${locale}`}>{t('Home', 'الرئيسية')}</Link>
            <span>›</span>
            <span aria-current='page'>{c.partner}</span>
          </nav>
          <div className='project-hero-copy'>
            <span className='project-status'>
              {t(
                'For INGOs, UN agencies, foundations & donors',
                'للمنظمات الدولية ووكالات الأمم المتحدة والمؤسسات والجهات المانحة'
              )}
            </span>
            <h1>
              {c.heroTitle}
              <br />
              <em>{c.heroAccent}</em>
            </h1>
            <p>
              {t(
                'You hold the grant and the reporting obligation. We assess the households, procure locally, deliver on the ground, document every distribution and hand you the evidence your own funder needs.',
                'تحتفظون بالمنحة ومسؤولية التقارير. نقيّم الأسر ونشتري محلياً وننفّذ ميدانياً ونوثّق كل توزيع ونسلّمكم الأدلة التي تحتاجها جهتكم المانحة.'
              )}
            </p>
            <div className='project-actions'>
              <a className='site-pill yellow' href='#partnership-form'>
                {t('Request a partnership pack', 'اطلب ملف الشراكة')} →
              </a>
              <a className='site-pill outline' href='#process'>
                {t('How we work', 'كيف نعمل')} ↓
              </a>
            </div>
          </div>
          <div className='project-hero-rail'>
            {stats.map(([v, l]) => (
              <div key={l}>
                <strong>{v}</strong>
                <span>{l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className='project-section'>
        <div className='site-container'>
          <Heading
            eyebrow={t('Why work through us', 'لماذا تعملون من خلالنا')}
            title={t(
              'The access you need, without opening an office',
              'الوصول الذي تحتاجونه، دون افتتاح مكتب'
            )}
          />
          <p className='project-section-intro'>
            {t(
              'International organisations reach North Lebanon through partners because standing up a country presence is slow, expensive and hard to justify for a single programme. We are already registered, staffed, equipped and known in the communities you need to reach.',
              'تصل المنظمات الدولية إلى شمال لبنان عبر الشركاء لأن تأسيس حضور محلي يحتاج إلى وقت وتكاليف كبيرة. نحن مسجّلون ولدينا فريق وتجهيزات وعلاقات في المجتمعات التي تريدون الوصول إليها.'
            )}
          </p>
          <div className='partner-benefits'>
            {[
              [
                t('Access', 'الوصول'),
                t(
                  'Field staff who live in Tripoli, Akkar and Minieh-Danniyeh, with standing relationships across Palestinian, Syrian and Lebanese communities.',
                  'فريق ميداني يعيش في طرابلس وعكار والمنية الضنية، وله علاقات مع المجتمعات الفلسطينية والسورية واللبنانية.'
                )
              ],
              [
                t('Speed', 'السرعة'),
                t(
                  'A distribution can be scoped, procured and delivered inside two weeks. Emergency surge inside one.',
                  'يمكن تخطيط التوزيع وتجهيزه وتنفيذه خلال أسبوعين، والاستجابة الطارئة خلال أسبوع.'
                )
              ],
              [
                t('Cost', 'التكلفة'),
                t(
                  'Local procurement at local prices, with no expatriate overhead loaded onto your budget.',
                  'شراء محلي بأسعار محلية دون تحميل الميزانية تكاليف طواقم وافدة.'
                )
              ],
              [
                t('Evidence', 'التوثيق'),
                t(
                  'Beneficiary-level records, signed sheets, photography and video collected as standard, not as an add-on.',
                  'سجلات لكل مستفيد واستمارات موقّعة وصور وفيديو ضمن العمل الأساسي.'
                )
              ]
            ].map(([h, p]) => (
              <article key={h}>
                <h3>{h}</h3>
                <p>{p}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className='project-section project-soft'>
        <div className='site-container'>
          <Heading
            eyebrow={t('Ways to engage', 'أشكال التعاون')}
            title={t(
              'Four ways organisations work with us',
              'أربع طرق لتعاون المنظمات معنا'
            )}
          />
          <div className='partner-engagements'>
            {ways.map(([h, p, points]) => (
              <article key={h}>
                <h3>{h}</h3>
                <p>{p}</p>
                <ul>
                  {points.map(point => (
                    <li key={point}>
                      <FiCheck />
                      {point}
                    </li>
                  ))}
                </ul>
                <a href='#partnership-form'>
                  {t('Discuss a partnership', 'ناقش الشراكة')}{' '}
                  <FiArrowUpRight />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className='project-section'>
        <div className='site-container'>
          <Heading
            eyebrow={t('Sectors', 'القطاعات')}
            title={t(
              'What we can implement on your behalf',
              'ما يمكننا تنفيذه بالنيابة عنكم'
            )}
          >
            <Link className='site-pill lavender' href={`/${locale}/projects`}>
              {t('See our programmes', 'اطّلع على برامجنا')} →
            </Link>
          </Heading>
          <div className='partner-sector-grid'>
            {sectors.map(([h, p, slug], i) => (
              <Link
                className='partner-sector'
                key={h}
                href={`/${locale}/projects/${slug}`}
              >
                <div className='project-community-media'>
                  <Image
                    src={designMedia.partnerSectors[i]}
                    alt={h}
                    fill
                    sizes='(max-width: 767px) 100vw, 33vw'
                  />
                </div>
                <div className='project-community-copy'>
                  <h3>
                    {h}
                    <FiArrowUpRight />
                  </h3>
                  <p>{p}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section id='process' className='project-section partner-process'>
        <div className='site-container'>
          <Heading
            eyebrow={t(
              'From brief to final report',
              'من الفكرة إلى التقرير النهائي'
            )}
            title={t(
              'Your project. Our local expertise. From A to Z.',
              'مشروعكم. خبرتنا المحلية. من الألف إلى الياء.'
            )}
          />
          <p className='project-section-intro'>
            {t(
              'Arrive with a fully developed programme or with a budget and an idea. Either way the six steps are the same, and you see the evidence at every one of them.',
              'سواء أتيتم ببرنامج مكتمل أو بميزانية وفكرة، تبقى الخطوات الست نفسها، وتطّلعون على الأدلة في كل مرحلة.'
            )}
          </p>
          <ol>
            {steps.map(([h, p, time], i) => (
              <li key={h}>
                <span className='partner-step-number'>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3>{h}</h3>
                  <p>{p}</p>
                </div>
                <span className='partner-step-time'>{time}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CampaignReporting locale={locale} title={c.partner} />
      <section className='project-section project-soft'>
        <div className='site-container partner-evidence'>
          <div>
            <div className='partner-evidence-main'>
              <Image
                src={siteMedia.photos.distribution}
                alt={t(
                  'Field distribution in North Lebanon',
                  'توزيع ميداني في شمال لبنان'
                )}
                fill
                sizes='(max-width: 767px) 100vw, 50vw'
              />
            </div>
            <div className='partner-evidence-thumbnails'>
              {[
                t('Signed sheets', 'سجلات موقّعة'),
                t('Beneficiary lists', 'قوائم المستفيدين'),
                t('Final report', 'التقرير النهائي')
              ].map((label, i) => (
                <figure key={label}>
                  <div>
                    <Image
                      src={designMedia.partnerEvidence[i]}
                      alt={label}
                      fill
                      sizes='(max-width: 767px) 30vw, 16vw'
                    />
                  </div>
                  <figcaption>{label}</figcaption>
                </figure>
              ))}
            </div>
          </div>
          <div>
            <p className='project-eyebrow'>
              {t('Project evidence', 'توثيق المشروع')}
            </p>
            <h2>
              {t(
                'From the delivery round to your final report',
                'من جولة التوزيع إلى تقريركم النهائي'
              )}
            </h2>
            <p>
              {t(
                'See how field delivery is documented: signed sheets, beneficiary records and a written implementation report. Ask our team for an approved case study and sample reporting pack relevant to your programme.',
                'اطّلعوا على طريقة توثيق التنفيذ الميداني من السجلات الموقّعة وبيانات المستفيدين إلى تقرير التنفيذ. اطلبوا من فريقنا دراسة حالة معتمدة ونموذج تقارير يناسب برنامجكم.'
              )}
            </p>
            <div className='partner-evidence-points'>
              {[
                t('Field delivery', 'تنفيذ ميداني'),
                t('Beneficiary records', 'سجلات المستفيدين'),
                t('Written reporting', 'تقارير مكتوبة')
              ].map(label => (
                <span key={label}>
                  <FiCheck />
                  {label}
                </span>
              ))}
            </div>
            <a className='site-pill lavender' href={pack}>
              {t('Request a case study', 'اطلب دراسة حالة')} →
            </a>
          </div>
        </div>
      </section>
      <section className='project-section'>
        <div className='site-container'>
          <Heading
            eyebrow={t('Before you ask', 'قبل أن تسألوا')}
            title={t(
              'Questions partner assessments always raise',
              'أسئلة تطرحها تقييمات الشركاء'
            )}
          />
          <div className='partner-faq'>
            {faqs.map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <span aria-hidden='true'>+</span>
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section
        id='partnership-form'
        className='project-section project-partner'
      >
        <div className='site-container project-partner-grid'>
          <div>
            <p className='project-eyebrow'>
              {t('For international organisations', 'للمنظمات الدولية')}
            </p>
            <h2>
              {t(
                'Start with a conversation, not a contract',
                'ابدأوا بمحادثة، لا بعقد'
              )}
            </h2>
            <p>
              {t(
                'Tell us the outcome you need and the budget you are working with. Within two working days you receive indicative unit costs, delivery capacity, our due diligence pack and a draft reporting schedule. No obligation.',
                'أخبرونا بالنتيجة المطلوبة والميزانية المتاحة. خلال يومي عمل تتلقون تكاليف استرشادية وقدرة التنفيذ وملف العناية الواجبة ومسودة جدول التقارير، دون التزام.'
              )}
            </p>
            <p className='project-eyebrow'>
              {t('Which one are you?', 'ما نوع التعاون المطلوب؟')}
            </p>
            <div className='partner-contact-ways'>
              {ways.map(([h, p]) => (
                <article key={h}>
                  <h3>{h}</h3>
                  <p>{p}</p>
                </article>
              ))}
            </div>
            <address>
              <a href={`mailto:${siteContact.email}`}>
                <FiMail />
                {siteContact.email}
              </a>
              <a href={siteContact.phoneHref}>
                <FiPhone />
                <bdi>{siteContact.phone}</bdi>
              </a>
              <span>
                {t(
                  'Meryata, North Lebanon · responses within two working days',
                  'مرياطة، شمال لبنان · الرد خلال يومي عمل'
                )}
              </span>
            </address>
            <div className='partner-capacity'>
              <p className='project-eyebrow'>
                {t('Capacity at a glance', 'لمحة عن قدرتنا')}
              </p>
              <div>
                {[
                  [
                    '3',
                    t('governorates with field staff', 'محافظات بفريق ميداني')
                  ],
                  ['6', t('sectors we implement across', 'قطاعات ننفّذ فيها')],
                  [
                    t('2 days', 'يومان'),
                    t('to a costed proposal', 'لإعداد عرض تكلفة')
                  ],
                  [
                    t('1 wk', 'أسبوع'),
                    t('to host a site visit', 'لتنظيم زيارة ميدانية')
                  ]
                ].map(([v, l]) => (
                  <div key={l}>
                    <strong>{v}</strong>
                    <span>{l}</span>
                  </div>
                ))}
              </div>
              <p>
                {t(
                  'Capacity varies by sector and season. Confirmed against your caseload during scoping.',
                  'تختلف القدرة حسب القطاع والموسم، وتُؤكد وفق عدد الحالات خلال التخطيط.'
                )}
              </p>
            </div>
          </div>
          <ProjectPartnerForm locale={locale} title={c.partner} />
        </div>
      </section>
    </div>
  )
}
function Heading({
  eyebrow,
  title,
  children
}: {
  eyebrow: string
  title: string
  children?: React.ReactNode
}) {
  return (
    <div className='project-section-heading'>
      <div>
        <p className='project-eyebrow'>{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {children}
    </div>
  )
}
