'use client'

import { useState } from 'react'
import Image from 'next/image'
import * as Dialog from '@radix-ui/react-dialog'
import { FiImage, FiX, FiArrowLeft, FiArrowRight } from 'react-icons/fi'
import type { ProjectMedia } from '@/lib/project-media'

export default function ProjectGallery({
  photos = [],
  locale
}: {
  photos?: ProjectMedia['photos']
  locale: string
}) {
  const ar = locale === 'ar'
  const [category, setCategory] = useState('all')
  const [selected, setSelected] = useState<number | null>(null)
  const filtered =
    category === 'all'
      ? photos
      : photos.filter(photo => photo.category === category)
  const active = selected === null ? null : filtered[selected]
  return (
    <>
      {photos.length > 0 && (
        <div
          className='project-gallery-filters'
          aria-label={ar ? 'تصفية الصور' : 'Filter photographs'}
        >
          {[
            'all',
            ...Array.from(new Set(photos.map(photo => photo.category)))
          ].map(item => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
            >
              {item === 'all'
                ? ar
                  ? 'الكل'
                  : 'All photos'
                : ar
                  ? photos.find(photo => photo.category === item)?.categoryAr ||
                    item
                  : item}
            </button>
          ))}
        </div>
      )}
      <Dialog.Root
        open={active !== null}
        onOpenChange={open => {
          if (!open) setSelected(null)
        }}
      >
        <div className='project-gallery-grid'>
          {filtered.length
            ? filtered.map((photo, index) => (
                <Dialog.Trigger asChild key={photo.src}>
                  <button
                    className='project-gallery-photo'
                    onClick={() => setSelected(index)}
                    aria-label={`${ar ? 'عرض الصورة' : 'View photo'}: ${ar ? photo.captionAr || photo.caption : photo.caption}`}
                  >
                    <Image
                      src={photo.src}
                      alt={
                        ar ? photo.captionAr || photo.caption : photo.caption
                      }
                      fill
                      sizes='(max-width: 767px) 50vw, 33vw'
                    />
                    <span>
                      {ar ? photo.captionAr || photo.caption : photo.caption}
                    </span>
                  </button>
                </Dialog.Trigger>
              ))
            : Array.from({ length: 8 }, (_, i) => (
                <div className='project-gallery-placeholder' key={i}>
                  <FiImage aria-hidden='true' />
                  <span>
                    {ar
                      ? 'صور المشروع قريباً'
                      : 'Project photography coming soon'}
                  </span>
                </div>
              ))}
        </div>
        <Dialog.Portal>
          <Dialog.Overlay className='project-lightbox-overlay' />
          <Dialog.Content
            className='project-lightbox'
            dir={ar ? 'rtl' : 'ltr'}
            onKeyDown={event => {
              if (selected === null) return
              if (event.key === 'ArrowRight')
                setSelected((selected + 1) % filtered.length)
              if (event.key === 'ArrowLeft')
                setSelected((selected + filtered.length - 1) % filtered.length)
            }}
          >
            <Dialog.Title className='sr-only'>
              {ar ? 'معرض صور المشروع' : 'Project photo gallery'}
            </Dialog.Title>
            <Dialog.Description>
              {active &&
                (ar ? active.captionAr || active.caption : active.caption)}
            </Dialog.Description>
            <Dialog.Close
              className='project-lightbox-close'
              aria-label={ar ? 'إغلاق' : 'Close gallery'}
            >
              <FiX />
            </Dialog.Close>
            {active && (
              <div className='project-lightbox-image'>
                <Image
                  src={active.src}
                  alt={ar ? active.captionAr || active.caption : active.caption}
                  fill
                  sizes='90vw'
                />
              </div>
            )}
            {filtered.length > 1 && (
              <div className='project-lightbox-controls'>
                <button
                  aria-label={ar ? 'الصورة السابقة' : 'Previous photo'}
                  onClick={() =>
                    setSelected(
                      ((selected ?? 0) + filtered.length - 1) % filtered.length
                    )
                  }
                >
                  <FiArrowLeft />
                </button>
                <span>
                  {(selected ?? 0) + 1} / {filtered.length}
                </span>
                <button
                  aria-label={ar ? 'الصورة التالية' : 'Next photo'}
                  onClick={() =>
                    setSelected(((selected ?? 0) + 1) % filtered.length)
                  }
                >
                  <FiArrowRight />
                </button>
              </div>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  )
}
