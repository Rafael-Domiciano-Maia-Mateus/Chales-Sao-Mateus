import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { chaletsConfig } from '../../chalets.config'
import { ChaletsPhoto } from '../ChaletsPhoto/ChaletsPhoto'
import styles from '../../chalets.module.css'

const photos = chaletsConfig.gallery

export function ChaletsGallery() {
  const { t } = useTranslation()
  const trackRef = useRef<HTMLDivElement>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const touchStart = useRef<{ x: number; y: number } | null>(null)
  const [selected, setSelected] = useState<number | null>(null)

  const scrollGallery = (direction: number) => {
    const track = trackRef.current
    if (track) {
      track.scrollBy({
        left: direction * Math.max(180, track.clientWidth * 0.75),
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'auto'
          : 'smooth',
      })
    }
  }

  const openPhoto = (index: number) => {
    setSelected(index)
    if (dialogRef.current && !dialogRef.current.open) dialogRef.current.showModal()
  }

  const closePhoto = () => {
    dialogRef.current?.close()
  }

  const changePhoto = (direction: number) =>
    setSelected((current) => current === null
      ? null
      : (current + direction + photos.length) % photos.length)

  const photo = selected === null ? null : photos[selected]

  return (
    <section className={styles.section} aria-labelledby="chalets-gallery-title">
      <div className={styles.sectionHeading}>
        <h2 id="chalets-gallery-title">{t('chalets.gallery.title')}</h2>
        <div className={styles.galleryControls}>
          <button type="button" className={styles.iconButton}
            aria-label={t('chalets.gallery.previous')} onClick={() => scrollGallery(-1)}>
            <ChevronLeft size={22} aria-hidden="true" />
          </button>
          <button type="button" className={styles.iconButton}
            aria-label={t('chalets.gallery.next')} onClick={() => scrollGallery(1)}>
            <ChevronRight size={22} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className={styles.galleryTrack} ref={trackRef}>
        {photos.map((item, index) => (
          <button type="button" key={item.id} className={styles.galleryCard}
            aria-label={t('chalets.gallery.open', { photo: t(`chalets.photos.${item.id}`) })}
            onClick={() => openPhoto(index)}>
            <ChaletsPhoto photo={item} className={styles.galleryPhoto} />
            <span>{t(`chalets.photos.${item.id}`)}</span>
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className={styles.lightbox}
        aria-label={t('chalets.gallery.title')}
        onClose={() => { setSelected(null); touchStart.current = null }}
        onClick={(event) => { if (event.target === event.currentTarget) closePhoto() }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') { event.preventDefault(); changePhoto(-1) }
          if (event.key === 'ArrowRight') { event.preventDefault(); changePhoto(1) }
        }}
      >
        <button type="button" className={`${styles.lightboxButton} ${styles.closeButton}`}
          aria-label={t('chalets.gallery.close')} onClick={closePhoto}>
          <X size={24} aria-hidden="true" />
        </button>
        {photo && selected !== null && (
          <>
            <div
              className={styles.lightboxImageArea}
              onTouchStart={(event) => {
                const touch = event.touches[0]
                touchStart.current = event.touches.length === 1 && touch
                  ? { x: touch.clientX, y: touch.clientY } : null
              }}
              onTouchCancel={() => { touchStart.current = null }}
              onTouchEnd={(event) => {
                const start = touchStart.current
                touchStart.current = null
                const touch = event.changedTouches[0]
                if (!start || !touch) return
                const dx = touch.clientX - start.x
                const dy = touch.clientY - start.y
                if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
                  changePhoto(dx < 0 ? 1 : -1)
                }
              }}
            >
              <ChaletsPhoto key={photo.id} photo={photo} className={styles.lightboxPhoto} eager />
            </div>
            <div className={styles.lightboxNavigation}>
              <button type="button" className={styles.lightboxButton}
                aria-label={t('chalets.gallery.previous')} onClick={() => changePhoto(-1)}>
                <ChevronLeft size={24} aria-hidden="true" />
              </button>
              <p className={styles.lightboxCaption} aria-live="polite">
                <span>{t(`chalets.photos.${photo.id}`)}</span>
                <small>{selected + 1} / {photos.length}</small>
              </p>
              <button type="button" className={styles.lightboxButton}
                aria-label={t('chalets.gallery.next')} onClick={() => changePhoto(1)}>
                <ChevronRight size={24} aria-hidden="true" />
              </button>
            </div>
          </>
        )}
      </dialog>
    </section>
  )
}
