import Image from 'next/image'
import { getDisplayCampaigns } from '@/lib/campaign-catalog'
import { getHomeCopy, siteContact, siteMedia } from '@/lib/site-content'
import type { Project } from '@/lib/types/project'
import {
  FiCheck,
  FiFileText,
  FiHeart,
  FiCamera,
  FiActivity,
  FiZap,
  FiRefreshCw
} from 'react-icons/fi'
import LinkButton from './LinkButton'
import ProjectCard from './ProjectCard'
import QuickDonate from './QuickDonate'
import ReportRequestForm from './ReportRequestForm'

type Copy = ReturnType<typeof getHomeCopy>
function SectionHeading({
  eyebrow,
  title,
  accent,
  children
}: {
  eyebrow: string
  title: string
  accent?: string
  children?: React.ReactNode
}) {
  return (
    <div className='section-heading'>
      <div>
        <p className='eyebrow'>{eyebrow}</p>
        <h2>
          {title} {accent && <span>{accent}</span>}
        </h2>
      </div>
      {children}
    </div>
  )
}
function MediaSlot({
  src,
  title,
  video = false,
  className = '',
  caption
}: {
  src?: string
  title: string
  video?: boolean
  className?: string
  caption?: string
}) {
  return (
    <div className={`media-slot ${className}`}>
      {src ? (
        video ? (
          <video
            src={src}
            controls
            playsInline
            preload='none'
            aria-label={title}
          />
        ) : (
          <Image
            src={src}
            alt={title}
            fill
            sizes='(max-width: 767px) 100vw, 45vw'
            className='object-cover'
          />
        )
      ) : (
        <div className='media-empty'>
          <FiCamera aria-hidden='true' />
          <span>{title}</span>
        </div>
      )}
      {caption && <span className='media-caption'>{caption}</span>}
    </div>
  )
}
function ReportList({ c, locale }: { c: Copy; locale: string }) {
  return (
    <div className='report-list'>
      <p className='eyebrow'>{c.reportsHeading}</p>
      {siteMedia.reports.length
        ? siteMedia.reports.map(report => (
            <a
              className='report-link'
              key={report.url}
              href={report.url}
              target='_blank'
              rel='noopener noreferrer'
            >
              <FiFileText aria-hidden='true' />
              <span>{locale === 'ar' ? report.titleAr : report.title}</span>
              <span aria-hidden='true'>↗</span>
            </a>
          ))
        : c.reportTypes.map(title => (
            <a
              className='report-link'
              key={title}
              href={`mailto:${siteContact.email}?subject=${encodeURIComponent(title)}`}
            >
              <FiFileText aria-hidden='true' />
              <span>
                {title}
                <small>{c.request}</small>
              </span>
              <span aria-hidden='true'>↗</span>
            </a>
          ))}
    </div>
  )
}

export default function HomeSections({
  locale,
  projects
}: {
  locale: string
  projects: Project[]
}) {
  const c = getHomeCopy(locale)
  const icons = [FiRefreshCw, FiActivity, FiZap, FiFileText]
  const communityPhotos = [
    siteMedia.photos.lebanese,
    siteMedia.photos.palestinian,
    siteMedia.photos.syrian
  ]
  const mosaicPhotos = [
    siteMedia.photos.kitchen,
    siteMedia.photos.assessment,
    siteMedia.photos.distribution
  ]
  return (
    <div className='revamp-home'>
      <section className='home-hero'>
        {siteMedia.heroImage && !siteMedia.heroVideo && (
          <Image
            src={siteMedia.heroImage}
            alt=''
            fill
            priority
            sizes='100vw'
            className='hero-image'
          />
        )}
        {siteMedia.heroVideo && (
          <video
            className='hero-video'
            src={siteMedia.heroVideo}
            autoPlay
            muted
            loop
            playsInline
            aria-hidden='true'
          />
        )}
        <div className='hero-copy site-container'>
          <span className='hero-eyebrow'>{c.heroEyebrow}</span>
          <h1>
            {c.heroTitle}
            <br />
            <span>{c.heroAccent}</span>
          </h1>
          <p>{c.heroDescription}</p>
          <div className='button-row'>
            <a href='#donate' className='site-pill yellow'>
              {c.donate}
              <span className='direction-arrow' aria-hidden='true'>
                →
              </span>
            </a>
            {siteMedia.storyVideo ? (
              <a href='#our-story' className='site-pill outline'>
                ▷ {c.story}
              </a>
            ) : (
              <LinkButton
                href='/about'
                className='hero-story-link'
                variant='secondary'
              >
                {c.readStory}
              </LinkButton>
            )}
          </div>
        </div>
        <ul className='proof-rail'>
          {c.proof.map(item => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
      <QuickDonate projects={projects} />
      <section className='credibility site-container'>
        <p className='eyebrow'>{c.credibility}</p>
        {siteMedia.partnerLogos.length > 0 && (
          <div className='partner-logos'>
            {siteMedia.partnerLogos.map(logo => (
              <div key={logo.name}>
                <Image src={logo.src} alt={logo.name} width={140} height={48} />
              </div>
            ))}
          </div>
        )}
        <div className='credibility-badges'>
          {c.badges.map(item => (
            <span key={item}>
              <FiCheck aria-hidden='true' />
              {item}
            </span>
          ))}
        </div>
      </section>
      <section id='our-story' className='home-section soft-section'>
        <div className='site-container'>
          <SectionHeading
            eyebrow={c.aboutEyebrow}
            title={c.aboutTitle}
            accent={c.aboutAccent}
          >
            <LinkButton href='/about' variant='secondary'>
              {c.readStory}
              <span className='direction-arrow' aria-hidden='true'>
                →
              </span>
            </LinkButton>
          </SectionHeading>
          <div className='story-mosaic'>
            <div className='story-film'>
              {siteMedia.storyVideo ? (
                <video
                  src={siteMedia.storyVideo}
                  controls
                  playsInline
                  preload='none'
                  aria-label={c.story}
                />
              ) : siteMedia.storyImage ? (
                <div className='story-photo'>
                  <Image
                    src={siteMedia.storyImage}
                    alt={
                      locale === 'ar'
                        ? 'فريقنا يحضّر الوجبات في المطبخ'
                        : 'Our team preparing meals in the kitchen'
                    }
                    fill
                    sizes='(max-width: 767px) 100vw, 45vw'
                  />
                </div>
              ) : (
                <span className='story-emblem'>
                  <FiHeart aria-hidden='true' />
                </span>
              )}
              <div>
                <p className='eyebrow'>{c.aboutEyebrow}</p>
                <h3>
                  {c.storyTitle}
                  <br />
                  <span>{c.storyAccent}</span>
                </h3>
                <p>{c.storyDescription}</p>
              </div>
            </div>
            <div className='photo-mosaic'>
              {c.photoCaptions.map((caption, i) => (
                <MediaSlot
                  key={caption}
                  src={mosaicPhotos[i]}
                  title={c.photoPending}
                  caption={caption}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
      <section id='programmes' className='home-section'>
        <div className='site-container'>
          <SectionHeading
            eyebrow={c.programmes}
            title={c.programmesTitle}
            accent={c.programmesAccent}
          >
            <LinkButton href='/projects' variant='secondary'>
              {c.allCampaigns}
              <span className='direction-arrow' aria-hidden='true'>
                →
              </span>
            </LinkButton>
          </SectionHeading>
          <div className='programme-grid'>
            {projects.length
              ? getDisplayCampaigns(projects)
                  .slice(0, 9)
                  .map(project => (
                    <ProjectCard key={project.id} project={project} />
                  ))
              : c.programmeNames.map(name => (
                  <article className='programme-preview' key={name}>
                    <MediaSlot title={c.photoPending} />
                    <div>
                      <h3>{name}</h3>
                      <LinkButton href='/contact' variant='yellow' size='small'>
                        {c.contact}
                        <span className='direction-arrow' aria-hidden='true'>
                          →
                        </span>
                      </LinkButton>
                    </div>
                  </article>
                ))}
          </div>
          {!projects.length && <p className='content-note'>{c.noProjects}</p>}
        </div>
      </section>
      <section id='who-we-serve' className='home-section soft-section'>
        <div className='site-container'>
          <SectionHeading
            eyebrow={c.serveEyebrow}
            title={c.serveTitle}
            accent={c.serveAccent}
          />
          <p className='section-intro'>{c.serveDescription}</p>
          <div className='community-grid'>
            {c.communities.map((community, i) => (
              <article className='community-card' key={community.title}>
                <MediaSlot src={communityPhotos[i]} title={c.photoPending} />
                <div className='community-copy'>
                  <h3>{community.title}</h3>
                  <p>{community.description}</p>
                  <p className='eyebrow'>{c.deliver}</p>
                  <ul>
                    {community.support.map(item => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section id='approach' className='home-section dark-section'>
        <div className='site-container section-split'>
          <div>
            <p className='eyebrow'>{c.how}</p>
            <h2>
              {c.howTitle.map(line => (
                <span className='block' key={line}>
                  {line}
                </span>
              ))}
            </h2>
            <p className='section-intro'>{c.howDescription}</p>
            <MediaSlot
              src={siteMedia.approachVideo || siteMedia.approachImage}
              title={
                locale === 'ar'
                  ? 'فريقنا يوثّق توزيع المساعدات'
                  : 'Our team documenting aid distribution'
              }
              video={Boolean(siteMedia.approachVideo)}
              className='approach-film'
            />
          </div>
          <div className='pillar-list'>
            {c.pillars.map((pillar, i) => {
              const Icon = icons[i]
              return (
                <article key={pillar.title}>
                  <span className='pillar-icon'>
                    <Icon aria-hidden='true' />
                  </span>
                  <div>
                    <h3>{pillar.title}</h3>
                    <p>{pillar.description}</p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>
      <section id='field-films' className='home-section'>
        <div className='site-container'>
          <SectionHeading
            eyebrow={c.filmEyebrow}
            title={c.filmTitle}
            accent={c.filmAccent}
          >
            <a
              className='site-pill lavender'
              href={`mailto:${siteContact.email}?subject=${encodeURIComponent(c.requestFootage)}`}
            >
              {c.requestFootage}
              <span aria-hidden='true'>↗</span>
            </a>
          </SectionHeading>
          <p className='section-intro'>{c.filmDescription}</p>
          <div className='reels-rail'>
            {c.reels.map((title, i) => (
              <article key={title} className='reel-card'>
                <MediaSlot
                  src={siteMedia.reels[i] || siteMedia.reelPhotos[i]}
                  title={title}
                  video={Boolean(siteMedia.reels[i])}
                />
                <div className='reel-caption'>
                  <h3>{title}</h3>
                  {!siteMedia.reels[i] && (
                    <span>
                      {locale === 'ar' ? 'صور من الميدان' : 'From the field'}
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
          <div className='film-features'>
            {c.filmFeatures.map(([title, description]) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id='partner' className='home-section partner-section'>
        <div className='site-container section-split'>
          <div>
            <p className='eyebrow'>{c.partnerEyebrow}</p>
            <h2>
              {c.partnerTitle}
              <br />
              {c.partnerAccent}
            </h2>
            <p className='section-intro'>{c.partnerDescription}</p>
            <div className='button-row'>
              <LinkButton href='/partner-with-us' variant='yellow'>
                {c.partner}
                <span className='direction-arrow' aria-hidden='true'>
                  →
                </span>
              </LinkButton>
              <a
                className='site-pill outline'
                href={`mailto:${siteContact.email}?subject=${encodeURIComponent(c.partnerPack)}`}
              >
                {c.partnerPack}
              </a>
            </div>
          </div>
          <ol className='partner-steps'>
            {c.steps.map((step, i) => (
              <li key={step}>
                <span>{i + 1}</span>
                {step}
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section id='reports' className='home-section lavender-section'>
        <div className='site-container section-split'>
          <div>
            <p className='eyebrow'>{c.reporting}</p>
            <h2>
              {c.reportTitle}
              <br />
              <span>{c.reportAccent}</span>
            </h2>
            <p className='section-intro'>{c.reportDescription}</p>
            <div className='report-features'>
              {c.reportFeatures.map(([title, description]) => (
                <div key={title}>
                  <FiCheck aria-hidden='true' />
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <ReportList c={c} locale={locale} />
        </div>
      </section>
      <section id='report-request' className='home-section dark-section'>
        <div className='site-container section-split'>
          <div>
            <p className='eyebrow'>{c.stay}</p>
            <h2>{c.stayTitle}</h2>
            <p className='section-intro'>{c.stayDescription}</p>
            <div className='report-tags'>
              {c.reportTags.map(tag => (
                <span key={tag}>◇ {tag}</span>
              ))}
            </div>
            <div className='report-thumbnails' aria-hidden='true'>
              {c.reportTags.map(tag => (
                <div key={tag}>
                  <FiFileText />
                  <span>PDF</span>
                </div>
              ))}
            </div>
          </div>
          <ReportRequestForm />
        </div>
      </section>
    </div>
  )
}
