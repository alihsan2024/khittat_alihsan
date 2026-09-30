import Image from 'next/image'
import Link from 'next/link'
import { FiArrowUpRight, FiImage, FiFilm, FiMapPin } from 'react-icons/fi'
import type { Project } from '@/lib/types/project'
import { getCampaignDesign } from '@/lib/figma-campaigns'
import { designMedia } from '@/lib/design-media'
import type { ProjectMedia } from '@/lib/project-media'
import { projectMedia } from '@/lib/project-media'
import { getProjectPresentation } from '@/lib/project-content'
import { siteContact } from '@/lib/site-content'
import DonationSidebar from '../projects/[slug]/DonationSidebar'
import ProjectGallery from './ProjectGallery'
import CampaignReporting from './CampaignReporting'
import ProjectPartnerForm from './ProjectPartnerForm'

function Copy({ value }: { value: unknown }) {
  if (typeof value === 'string')
    return (
      <>
        {value
          .split(/\n\n+/)
          .filter(Boolean)
          .map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
      </>
    )
  if (Array.isArray(value))
    return (
      <ul>
        {value.map((item, i) => (
          <li key={i}>
            <Copy value={item} />
          </li>
        ))}
      </ul>
    )
  if (value && typeof value === 'object')
    return (
      <>
        {Object.entries(value).map(([key, item]) =>
          key === 'title' ? (
            <h4 key={key}>{String(item)}</h4>
          ) : (
            <Copy key={key} value={item} />
          )
        )}
      </>
    )
  return null
}
export default function ProjectTemplate({
  project,
  locale,
  content,
  designSlug = project.slug
}: {
  project: Project
  locale: string
  designSlug?: string
  content: Record<string, unknown>
}) {
  const ar = locale === 'ar'
  const text = (en: string, arabic: string) => (ar ? arabic : en)
  const design = getCampaignDesign(designSlug, locale)
  const { title, brief } =
    design || getProjectPresentation(project, locale, content)
  const media: ProjectMedia =
    designSlug === 'lebanon-community-kitchen' || designSlug === 'lck'
      ? projectMedia.lck
      : designSlug === 'ramadan'
        ? {
            heroImage: designMedia.campaignHeroes[1],
            overviewImage: designMedia.ramadanCards[1],
            photos: designMedia.ramadanGallery.map((src, i) => ({
              src,
              caption: [
                'Iftar at sunset',
                'Preparing food packs',
                'Packing dates',
                'Delivering meals',
                'Suhur preparation',
                'Before Eid',
                'Suhur',
                'Eid gifts'
              ][i],
              captionAr: [
                'الإفطار عند الغروب',
                'تجهيز الحصص',
                'تعبئة التمر',
                'توصيل الوجبات',
                'تحضير السحور',
                'قبل العيد',
                'السحور',
                'هدايا العيد'
              ][i],
              category: 'Ramadan',
              categoryAr: 'رمضان'
            }))
          }
        : designSlug === 'winter-appeal'
          ? {
              heroImage: designMedia.campaignHeroes[2],
              overviewImage: designMedia.winterCards[0],
              photos: designMedia.winterGallery.map((src, i) => ({
                src,
                caption: [
                  'Fuel distribution',
                  'Blanket distribution',
                  'Winter clothing',
                  'Doorstep delivery',
                  'Shelter repairs',
                  'Mountain roads',
                  'The winter team',
                  'Winter shelter'
                ][i],
                captionAr: [
                  'توزيع الوقود',
                  'توزيع البطانيات',
                  'ملابس الشتاء',
                  'التوصيل إلى المنازل',
                  'إصلاح المأوى',
                  'طرق الجبال',
                  'فريق الشتاء',
                  'المأوى في الشتاء'
                ][i],
                category: 'Winter support',
                categoryAr: 'دعم الشتاء'
              }))
            }
          : projectMedia[project.slug] || {}
  const cardImages =
    designSlug === 'health-medical-assistance'
      ? designMedia.medicalCards
      : designSlug === 'orphan-sponsorship'
        ? designMedia.orphanCards
        : designSlug === 'ramadan'
          ? designMedia.ramadanCards
          : designSlug === 'winter-appeal'
            ? designMedia.winterCards
            : designMedia.kitchenCards
  const heroImage = media.heroImage || project.image_url
  const heroLines = ar
    ? [title]
    : designSlug === 'health-medical-assistance'
      ? ['Health & Medical', 'Assistance.']
      : designSlug === 'orphan-sponsorship'
        ? ['Orphan', 'Sponsorship.']
        : designSlug === 'winter-appeal'
          ? ['Winter', 'Appeal.']
          : designSlug === 'ramadan'
            ? ['Ramadan.']
            : ['Lebanon Community', 'Kitchen.']
  const kitchen =
    designSlug === 'lck' || designSlug === 'lebanon-community-kitchen'
  const beneficiaries = content.targetBeneficiaries as
    | { title?: string; content?: string; items?: string[] }
    | undefined
  const groups = kitchen
    ? [
        text('Lebanese host communities', 'المجتمعات اللبنانية المضيفة'),
        text('Palestinian refugees', 'اللاجئون الفلسطينيون'),
        text('Syrian refugees', 'اللاجئون السوريون')
      ]
    : beneficiaries?.items ||
      beneficiaries?.content?.split(/\n\n+/).filter(Boolean) || [
        text('People facing hardship', 'الأشخاص الذين يواجهون ظروفاً صعبة'),
        text('Vulnerable households', 'الأسر الأكثر احتياجاً'),
        text('Communities in need', 'المجتمعات المحتاجة')
      ]
  const enquiry = (subject: string) =>
    `mailto:${siteContact.email}?subject=${encodeURIComponent(`${title} — ${subject}`)}`
  const photos = media.photos || []
  const actionPhotos = [
    ...photos.map(photo => ({
      src: photo.src,
      caption: ar ? photo.captionAr || photo.caption : photo.caption
    })),
    ...[media.overviewImage, heroImage, project.image_url].map(src => ({
      src,
      caption: title
    }))
  ]
    .filter(
      (photo, index, all) =>
        photo.src && all.findIndex(item => item.src === photo.src) === index
    )
    .slice(0, 5)
  const communityPhotos = media.communityPhotos || photos
  const sections = Object.entries(content).filter(
    ([key]) => !['intro', 'targetBeneficiaries', 'callToAction'].includes(key)
  )
  return (
    <div className='project-page'>
      <section className='project-hero'>
        {media.heroVideo ? (
          <video
            className='project-hero-media'
            autoPlay
            muted
            loop
            playsInline
            poster={heroImage}
            aria-hidden='true'
          >
            <source src={media.heroVideo} />
          </video>
        ) : (
          heroImage && (
            <Image
              className='project-hero-media'
              src={heroImage}
              alt=''
              fill
              sizes='100vw'
              priority
            />
          )
        )}
        <div className='project-hero-shade' />
        <div className='site-container project-hero-inner'>
          <nav
            className='project-breadcrumb'
            aria-label={text('Breadcrumb', 'مسار التنقل')}
          >
            <Link href={`/${locale}/projects`}>
              {text('Campaigns', 'الحملات')}
            </Link>
            <span aria-hidden='true'>/</span>
            {design && (
              <>
                <span>{design.category}</span>
                <span aria-hidden='true'>/</span>
              </>
            )}
            <span aria-current='page'>{title}</span>
          </nav>
          <div className='project-hero-copy'>
            <span className='project-status'>
              <span />
              {design?.status ||
                (kitchen
                  ? text('Running every weekday', 'نعمل كل يوم من أيام الأسبوع')
                  : text('Active project', 'مشروع قائم'))}
            </span>
            <h1>
              {design ? (
                heroLines.map((line, i) => (
                  <span
                    className={
                      kitchen && i === 1
                        ? 'campaign-title-line campaign-title-accent'
                        : 'campaign-title-line'
                    }
                    key={line}
                  >
                    {line}
                  </span>
                ))
              ) : (
                <>
                  {title.split(' ').slice(0, -1).join(' ')}{' '}
                  <em>{title.split(' ').slice(-1)}</em>
                </>
              )}
            </h1>
            <p>{brief}</p>
            <div className='project-actions'>
              <a href='#project-donate' className='site-pill yellow'>
                {design?.cta ||
                  text('Support this project', 'ادعم هذا المشروع')}{' '}
                <span aria-hidden='true'>→</span>
              </a>
              {design && !media.overviewVideo && (
                <a className='site-pill outline' href='#project-action'>
                  {text(
                    'See the project in action',
                    'شاهد المشروع على أرض الواقع'
                  )}{' '}
                  ↓
                </a>
              )}
              {media.overviewVideo && (
                <a className='site-pill outline' href='#project-film'>
                  {text('Watch the full film', 'شاهد الفيلم الكامل')}
                </a>
              )}
            </div>
          </div>
          <div className='project-hero-rail'>
            {(
              design?.stats ||
              (kitchen
                ? [
                    ['330,000+', text('meals since 2018', 'وجبة منذ ٢٠١٨')],
                    [
                      '250',
                      text('meals every weekday', 'وجبة يومياً خلال الأسبوع')
                    ],
                    [
                      '52',
                      text(
                        'weeks of year-round support',
                        'أسبوعاً من الدعم المستمر'
                      )
                    ],
                    ['$6', text('provides a family meal', 'توفر وجبة عائلية')]
                  ]
                : [
                    [
                      text('Direct', 'مباشر'),
                      text('Project support', 'دعم المشروع')
                    ],
                    [
                      text('Local', 'محلي'),
                      text('Field implementation', 'تنفيذ ميداني')
                    ],
                    [
                      text('Documented', 'موثّق'),
                      text('Ask for project reports', 'اطلب تقارير المشروع')
                    ],
                    [
                      text('One time', 'مرة واحدة'),
                      text(
                        'No automatic recurring charges',
                        'دون خصومات متكررة تلقائية'
                      )
                    ]
                  ])
            ).map(([value, label]) => (
              <div key={label}>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className='project-section'>
        <div className='site-container'>
          <div className='project-section-heading'>
            <div>
              <p className='project-eyebrow'>
                {text('What this project is', 'عن هذا المشروع')}
              </p>
              <h2>
                {design?.overviewTitle ||
                  (kitchen
                    ? text(
                        'Food, cooked the way a family would cook it',
                        'طعام يُطهى كما تطهوه العائلة'
                      )
                    : title)}
              </h2>
            </div>
          </div>
          <div className='project-overview'>
            <div className='project-prose'>
              <Copy
                value={
                  design?.paragraphs?.join('\n\n') ||
                  content.intro ||
                  project.long_description ||
                  brief
                }
              />
              <blockquote>
                {design?.quote ||
                  (typeof content.callToAction === 'string'
                    ? content.callToAction
                    : text(
                        'Your generosity helps this project reach more people.',
                        'عطاؤك يساعد هذا المشروع على الوصول إلى المزيد من الناس.'
                      ))}
                {design?.quoteNote && (
                  <small className='campaign-quote-note'>
                    {design.quoteNote}
                  </small>
                )}
              </blockquote>
              {!design && sections.length > 0 && (
                <div className='project-details'>
                  {sections.map(([key, value]) => (
                    <details key={key}>
                      <summary>
                        {value && typeof value === 'object' && 'title' in value
                          ? String(value.title)
                          : text(
                              'More about this project',
                              'المزيد عن المشروع'
                            )}
                      </summary>
                      <Copy
                        value={
                          value &&
                          typeof value === 'object' &&
                          !Array.isArray(value)
                            ? Object.fromEntries(
                                Object.entries(value).filter(
                                  ([key]) => key !== 'title'
                                )
                              )
                            : value
                        }
                      />
                    </details>
                  ))}
                </div>
              )}
              {design && (
                <>
                  <p className='project-eyebrow'>{design.timelineTitle}</p>
                  <div id='project-timeline' className='project-timeline'>
                    {design.timeline.map(([time, label]) => (
                      <div key={time}>
                        <strong>{time}</strong>
                        <span>{label}</span>
                      </div>
                    ))}
                  </div>
                </>
              )}
              {kitchen && !design && (
                <div className='project-timeline'>
                  {[
                    ['06:00', text('Cooking starts', 'بدء الطهي')],
                    ['11:00', text('Meals packed', 'تعبئة الوجبات')],
                    ['14:00', text('Household delivery', 'التوصيل للأسر')],
                    [
                      text('Same day', 'اليوم نفسه'),
                      text(
                        'Counts and footage logged',
                        'توثيق الأعداد واللقطات'
                      )
                    ]
                  ].map(([time, label]) => (
                    <div key={time}>
                      <strong>{time}</strong>
                      <span>{label}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <aside className='project-facts'>
              <div id='project-film' className='project-overview-film'>
                {media.overviewVideo ? (
                  <video
                    src={media.overviewVideo}
                    controls
                    playsInline
                    preload='metadata'
                    poster={heroImage}
                  />
                ) : media.overviewImage ? (
                  <Image
                    src={media.overviewImage}
                    alt={title}
                    fill
                    sizes='(max-width: 767px) 100vw, 40vw'
                    className='object-cover'
                  />
                ) : (
                  <div className='project-media-empty'>
                    <FiFilm />
                    <span>
                      {text('Project film coming soon', 'فيلم المشروع قريباً')}
                    </span>
                  </div>
                )}
              </div>
              <dl>
                {design ? (
                  design.facts.map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))
                ) : (
                  <>
                    <div>
                      <dt>{text('Project', 'المشروع')}</dt>
                      <dd>{title}</dd>
                    </div>
                    <div>
                      <dt>{text('Organisation', 'المنظمة')}</dt>
                      <dd>{text('Khittat Al Ihsan', 'خطط الإحسان')}</dd>
                    </div>
                    <div>
                      <dt>{text('Reporting', 'التقارير')}</dt>
                      <dd>{text('Available on request', 'متاحة عند الطلب')}</dd>
                    </div>
                    <div>
                      <dt>{text('Donation method', 'طريقة التبرع')}</dt>
                      <dd>{text('Wise transfer · USD', 'تحويل Wise · USD')}</dd>
                    </div>
                  </>
                )}
              </dl>
            </aside>
          </div>
          <div className='project-donation-wrap'>
            {designSlug !== project.slug && (
              <p className='project-caption'>
                {text(
                  'Donations support the existing programme:',
                  'تدعم التبرعات البرنامج القائم:'
                )}{' '}
                {getProjectPresentation(project, locale, content).title}
              </p>
            )}
            <DonationSidebar
              project={{ ...project, image_url: heroImage }}
              isArabic={ar}
            />
          </div>
        </div>
      </section>
      {design ? (
        <section className='project-section project-soft'>
          <div className='site-container'>
            <div className='project-section-heading'>
              <div>
                <p className='project-eyebrow'>{design.cardsEyebrow}</p>
                <h2>{design.cardsTitle}</h2>
              </div>
            </div>
            <p className='project-section-intro'>{design.cardsIntro}</p>
            <div
              className={`campaign-detail-cards campaign-detail-cards-${design.cards.length}`}
            >
              {design.cards.map((card, i) => (
                <article key={card.title}>
                  <div className='project-community-media'>
                    <Image
                      src={cardImages[i]}
                      alt={card.title}
                      fill
                      sizes='(max-width: 767px) 100vw, 33vw'
                    />
                  </div>
                  <div className='project-community-copy'>
                    <h3>{card.title}</h3>
                    <p>{card.body}</p>
                    {card.meta && (
                      <span className='campaign-card-meta'>{card.meta}</span>
                    )}
                  </div>
                </article>
              ))}
            </div>
            <div className='project-assessment'>
              <p>{design.assurance}</p>
              <a href='#project-timeline' className='site-pill yellow'>
                {text('How it works', 'كيف نعمل')} →
              </a>
            </div>
          </div>
        </section>
      ) : (
        <>
          {' '}
          <section className='project-section project-soft'>
            <div className='site-container'>
              <div className='project-section-heading'>
                <div>
                  <p className='project-eyebrow'>
                    {text('Who it serves', 'الفئات المستفيدة')}
                  </p>
                  <h2>
                    {kitchen
                      ? text(
                          'One kitchen, three communities',
                          'مطبخ واحد، ثلاثة مجتمعات'
                        )
                      : text(
                          'Support where it is needed',
                          'الدعم حيث تشتد الحاجة'
                        )}
                  </h2>
                </div>
              </div>
              <div className='project-community-grid'>
                {groups.map((group, index) => (
                  <article key={group}>
                    <div className='project-community-media'>
                      {communityPhotos[index] ? (
                        <Image
                          src={communityPhotos[index].src}
                          alt={
                            ar
                              ? communityPhotos[index].captionAr ||
                                communityPhotos[index].caption
                              : communityPhotos[index].caption
                          }
                          fill
                          sizes='(max-width: 767px) 100vw, 33vw'
                        />
                      ) : (
                        <div className='project-media-empty'>
                          <FiImage />
                          <span>
                            {text('Field photography', 'صور ميدانية')}
                          </span>
                        </div>
                      )}
                    </div>
                    <div className='project-community-copy'>
                      <h3>{group}</h3>
                      <p>
                        {text(
                          'Support through this project, with needs assessed by the team.',
                          'دعم من خلال هذا المشروع بناءً على تقييم الفريق للاحتياجات.'
                        )}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
              <div className='project-assessment'>
                <p>
                  {text(
                    'Care, dignity and support guided by need.',
                    'رعاية وكرامة ودعم يستند إلى الحاجة.'
                  )}
                </p>
                <Link
                  className='site-pill yellow'
                  href={`/${locale}/#approach`}
                >
                  {text('How we work', 'كيف نعمل')}{' '}
                  <span aria-hidden='true'>→</span>
                </Link>
              </div>
            </div>
          </section>
        </>
      )}
      <section id='project-action' className='project-section'>
        <div className='site-container'>
          <div className='project-section-heading'>
            <div>
              <p className='project-eyebrow'>
                {text('From the field', 'من الميدان')}
              </p>
              <h2>
                {design?.actionTitle ||
                  text(
                    'See the project in action',
                    'شاهد المشروع على أرض الواقع'
                  )}
              </h2>
            </div>
            <a
              className='site-pill lavender'
              href={enquiry(
                text('Request project footage', 'طلب لقطات المشروع')
              )}
            >
              {text('Request footage', 'اطلب اللقطات')} <FiArrowUpRight />
            </a>
          </div>
          <div
            className={[
              'project-reels',
              !media.reels?.length && 'project-action-photos',
              !media.reels?.length &&
                actionPhotos.length <= 3 &&
                'project-action-photos-few'
            ]
              .filter(Boolean)
              .join(' ')}
          >
            {media.reels?.length
              ? media.reels.map(reel => (
                  <figure key={reel.src}>
                    <video
                      src={reel.src}
                      poster={reel.poster}
                      controls
                      playsInline
                      preload='metadata'
                    />
                    <figcaption>
                      {ar ? reel.titleAr || reel.title : reel.title}
                    </figcaption>
                  </figure>
                ))
              : actionPhotos.map(photo => (
                  <figure key={photo.src}>
                    <div className='project-action-photo'>
                      <Image
                        src={photo.src!}
                        alt={photo.caption}
                        fill
                        sizes={
                          actionPhotos.length <= 3
                            ? '(max-width: 767px) 64vw, 50vw'
                            : '(max-width: 767px) 64vw, 20vw'
                        }
                      />
                    </div>
                    <figcaption>{photo.caption}</figcaption>
                  </figure>
                ))}
          </div>
          <p className='project-caption'>
            {text(
              'Contact our team for available project footage.',
              'تواصل مع فريقنا للحصول على لقطات المشروع المتاحة.'
            )}
          </p>
        </div>
      </section>
      <section className='project-section project-soft'>
        <div className='site-container'>
          <div className='project-section-heading'>
            <div>
              <p className='project-eyebrow'>
                {text('Photo gallery', 'معرض الصور')}
              </p>
              <h2>
                {design?.galleryTitle ||
                  text('A closer look at our work', 'نظرة أقرب إلى عملنا')}
              </h2>
            </div>
          </div>
          <ProjectGallery photos={photos} locale={locale} />
        </div>
      </section>
      <CampaignReporting
        locale={locale}
        title={title}
        documentsInput={media.documents}
        kind={designSlug}
      />
      <section className='project-section project-partner'>
        <div className='site-container project-partner-grid'>
          <div>
            <p className='project-eyebrow'>
              {text('For organisations & partners', 'للمنظمات والشركاء')}
            </p>
            <h2>
              {design?.partnerTitle ||
                text(
                  'Your programme. Our local expertise.',
                  'برنامجكم. خبرتنا الميدانية.'
                )}
            </h2>
            <p>
              {design?.partnerIntro ||
                text(
                  'Partner with Khittat Al Ihsan to support this project. Share your scope, target communities and reporting requirements so we can discuss a plan together.',
                  'تعاون مع خطط الإحسان لدعم هذا المشروع. شارك نطاق البرنامج والمجتمعات المستهدفة ومتطلبات التقارير لمناقشة خطة العمل معاً.'
                )}
            </p>
            <div className='project-partner-ways'>
              {[
                text('Implementing partnership', 'شراكة تنفيذية'),
                text('Service agreement', 'اتفاقية خدمات'),
                text('Emergency response', 'استجابة طارئة'),
                text('A shared programme', 'برنامج مشترك')
              ].map((item, i) => (
                <div key={item}>
                  <span>0{i + 1}</span>
                  <h3>{item}</h3>
                </div>
              ))}
            </div>
            <address>
              <a href={`mailto:${siteContact.email}`}>{siteContact.email}</a>
              <a href={siteContact.phoneHref}>
                <bdi>{siteContact.phone}</bdi>
              </a>
              <span>
                <FiMapPin />
                {text('North Lebanon', 'شمال لبنان')}
              </span>
            </address>
          </div>
          <ProjectPartnerForm locale={locale} title={title} />
        </div>
      </section>
    </div>
  )
}
