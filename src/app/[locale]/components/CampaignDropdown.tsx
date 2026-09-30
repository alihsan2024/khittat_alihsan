'use client'

import Image from 'next/image'
import * as DropdownMenu from '@radix-ui/react-dropdown-menu'
import { FiCheck, FiChevronDown, FiHeart } from 'react-icons/fi'
import type { Project } from '@/lib/types/project'
import { getCampaignPresentation } from '@/lib/campaign-localization'
import { projectMedia } from '@/lib/project-media'

export default function CampaignDropdown({
  projects,
  value,
  onChange,
  locale,
  label
}: {
  projects: Project[]
  value: string
  onChange: (value: string) => void
  locale: string
  label: string
}) {
  const selected = projects.find(project => project.id === value)
  const title = selected
    ? getCampaignPresentation(selected, locale).title
    : label
  const thumbnail = (project: Project) =>
    projectMedia[project.slug]?.heroImage || project.image_url
  return (
    <DropdownMenu.Root dir={locale === 'ar' ? 'rtl' : 'ltr'} modal={false}>
      <DropdownMenu.Trigger
        id='quick-campaign'
        className='campaign-select-trigger'
        disabled={!projects.length}
        aria-label={`${label}: ${title}`}
      >
        {selected && (
          <span className='campaign-select-photo'>
            {thumbnail(selected) ? (
              <Image src={thumbnail(selected)} alt='' fill sizes='44px' />
            ) : (
              <FiHeart />
            )}
          </span>
        )}
        <span className='campaign-select-title'>{title}</span>
        <FiChevronDown className='campaign-select-chevron' aria-hidden='true' />
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          className='campaign-select-menu'
          align='start'
          sideOffset={8}
          collisionPadding={12}
        >
          <DropdownMenu.Label className='currency-menu-label'>
            {label}
          </DropdownMenu.Label>
          <DropdownMenu.RadioGroup value={value} onValueChange={onChange}>
            {projects.map(project => {
              const name = getCampaignPresentation(project, locale).title
              return (
                <DropdownMenu.RadioItem
                  key={project.id}
                  value={project.id}
                  textValue={name}
                  className='campaign-select-option'
                >
                  <span className='campaign-select-photo'>
                    {thumbnail(project) ? (
                      <Image
                        src={thumbnail(project)}
                        alt=''
                        fill
                        sizes='44px'
                      />
                    ) : (
                      <FiHeart />
                    )}
                  </span>
                  <span>{name}</span>
                  <span className='campaign-select-check'>
                    <DropdownMenu.ItemIndicator>
                      <FiCheck aria-hidden='true' />
                    </DropdownMenu.ItemIndicator>
                  </span>
                </DropdownMenu.RadioItem>
              )
            })}
          </DropdownMenu.RadioGroup>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  )
}
