'use client'

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import Link from './SiteLink'
import ServicePageBackdrop from './ServicePageBackdrop'
import PhotoLightbox, { type LightboxPhoto } from './PhotoLightbox'
import type { WorkSample } from '../contoh-foto-video/samples'
import { whatsappLink } from '../contact'
import { DEFAULT_HERO_BG_URL } from '../../lib/supabase/media'
import styles from './PortfolioDetailExperience.module.css'

type PortfolioDetailExperienceProps = {
  sample: WorkSample
  sampleIndex: number
  whatsappNumber?: string
}

const FALLBACK_SAMPLE_IMAGE = DEFAULT_HERO_BG_URL
const MOTION_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]
const PRODUCTION_FORMATS = ['Foto', 'Video', 'Foto + video'] as const
const PORTRAIT_ORIENTED_SLUGS = new Set(['portrait-editorial'])

const RELATED_ROUTES_BY_SAMPLE: Record<string, { servicePath: string; pricePath: string }> = {
  'visual-produk': {
    servicePath: '/layanan/foto-produk',
    pricePath: '/harga/foto-produk',
  },
  'dokumentasi-event': {
    servicePath: '/layanan/foto-video-event',
    pricePath: '/harga/dokumentasi-event',
  },
  'portrait-editorial': {
    servicePath: '/layanan/portrait-corporate',
    pricePath: '/harga/portrait-corporate',
  },
  'brand-lifestyle': {
    servicePath: '/layanan/brand-lifestyle',
    pricePath: '/harga/brand-lifestyle',
  },
  'produksi-komersial': {
    servicePath: '/layanan/komersial-iklan',
    pricePath: '/harga/komersial-iklan',
  },
  'produksi-video': {
    servicePath: '/layanan/company-profile-visual-digital',
    pricePath: '/harga/company-profile',
  },
}

function formatIndex(index: number) {
  return String(index + 1).padStart(2, '0')
}

function splitTitleAccent(title: string) {
  const words = title.trim().split(/\s+/)
  if (words.length <= 1) {
    return { lead: '', accent: title }
  }
  return {
    lead: words.slice(0, -1).join(' '),
    accent: words[words.length - 1],
  }
}

export default function PortfolioDetailExperience({
  sample,
  sampleIndex,
  whatsappNumber,
}: PortfolioDetailExperienceProps) {
  const [selectedFormat, setSelectedFormat] = useState<(typeof PRODUCTION_FORMATS)[number]>('Foto + video')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const [failedUrls, setFailedUrls] = useState<string[]>([])
  const [ctaSpot, setCtaSpot] = useState<{ x: number; y: number }>({ x: 82, y: 18 })

  const reduceMotion = useReducedMotion()
  const heroSectionRef = useRef<HTMLElement>(null)
  const ctaSectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroSectionRef,
    offset: ['start start', 'end start'],
  })
  const heroImageY = useTransform(heroScrollProgress, [0, 1], [0, 26])

  const { scrollYProgress: ctaScrollProgress } = useScroll({
    target: ctaSectionRef,
    offset: ['start end', 'end start'],
  })
  const ctaBackdropY = useTransform(ctaScrollProgress, [0, 1], [-22, 22])

  useEffect(() => {
    setLightboxIndex(null)
    setSelectedFormat('Foto + video')
  }, [sample.slug])

  const markUrlFailed = (url: string) => {
    if (!url || url === FALLBACK_SAMPLE_IMAGE) return
    setFailedUrls(current => (current.includes(url) ? current : [...current, url]))
  }

  const resolveSrc = (url: string) => (failedUrls.includes(url) || !url ? FALLBACK_SAMPLE_IMAGE : url)

  const relatedRoutes = RELATED_ROUTES_BY_SAMPLE[sample.slug]
  const isPortraitSample = PORTRAIT_ORIENTED_SLUGS.has(sample.slug)
  const { lead: titleLead, accent: titleAccent } = splitTitleAccent(sample.title)

  const rawPhotos = [
    { src: sample.src, alt: sample.alt, caption: sample.title },
    ...sample.gallery,
  ]
  const seenSrc = new Set<string>()
  const uniqueLightboxPhotos: LightboxPhoto[] = []
  rawPhotos.forEach(item => {
    const cleanSrc = resolveSrc(item.src)
    if (seenSrc.has(item.src)) return
    seenSrc.add(item.src)
    const idx = uniqueLightboxPhotos.length
    uniqueLightboxPhotos.push({
      src: cleanSrc,
      alt: item.alt || item.caption || sample.label,
      title: item.caption || sample.label,
      eyebrow: `${formatIndex(idx)} · ${sample.label}`,
      caption: item.alt && item.alt !== item.caption ? item.alt : item.caption,
    })
  })

  const openPhotoInLightbox = (src: string) => {
    const cleanSrc = resolveSrc(src)
    const matchIndex = uniqueLightboxPhotos.findIndex(item => item.src === cleanSrc)
    setLightboxIndex(matchIndex >= 0 ? matchIndex : 0)
  }

  const hasUnsplashReference =
    sample.src.includes('images.unsplash.com') || sample.gallery.some(photo => photo.src.includes('images.unsplash.com'))

  const whatsAppMessage = `Halo North Production, saya tertarik membahas proyek ${selectedFormat.toLowerCase()} dengan referensi contoh ${sample.label}.`
  const whatsAppHref = whatsappLink(whatsAppMessage, whatsappNumber)

  const ctaPanelStyle = {
    '--spot-x': `${ctaSpot.x}%`,
    '--spot-y': `${ctaSpot.y}%`,
  } as CSSProperties

  const handleSpotMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || reduceMotion) return
    const bounds = event.currentTarget.getBoundingClientRect()
    if (!bounds.width || !bounds.height) return
    const x = Math.min(96, Math.max(4, Math.round(((event.clientX - bounds.left) / bounds.width) * 100)))
    const y = Math.min(96, Math.max(4, Math.round(((event.clientY - bounds.top) / bounds.height) * 100)))
    setCtaSpot({ x, y })
  }

  const heroSrc = resolveSrc(sample.src)

  return (
    <>
      <section
        ref={heroSectionRef}
        className={styles.heroSection}
        id="hero-contoh"
        aria-labelledby="portfolio-hero-title"
      >
        <div className={styles.backdropLayer} aria-hidden="true">
          <ServicePageBackdrop className={styles.backdropCanvas} />
          <div className={styles.backdropScrim} />
        </div>

        <div className={styles.heroContainer} data-scroll-reveal="off">
          <div className={styles.heroTopBar}>
            <nav className={styles.breadcrumb} aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>Contoh Foto &amp; Video</span>
              <span aria-hidden="true">/</span>
              <span className={styles.breadcrumbCurrent} aria-current="page">
                {sample.label}
              </span>
            </nav>
          </div>

          <div className={styles.heroGrid}>
            <motion.div
              className={styles.heroEditorial}
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.58, ease: MOTION_EASE }}
            >
              <p className={styles.eyebrow}>
                Contoh Foto &amp; Video · {formatIndex(sampleIndex)} · {sample.label}
              </p>

              <h1 id="portfolio-hero-title" className={styles.heroTitle}>
                {titleLead ? (
                  <>
                    {titleLead} <span className={styles.heroTitleAccent}>{titleAccent}</span>
                  </>
                ) : (
                  sample.title
                )}
              </h1>

              <p className={styles.heroSummary}>{sample.description}</p>

              <div className={styles.heroActions}>
                <a href="#contoh-karya" className={styles.btnPrimary}>
                  Lihat galeri contoh
                </a>
                {relatedRoutes ? (
                  <Link href={relatedRoutes.servicePath} className={styles.btnSecondary}>
                    Pelajari layanan terkait
                  </Link>
                ) : (
                  <a href="#diskusi-contoh" className={styles.btnSecondary}>
                    Diskusikan proyek serupa
                  </a>
                )}
              </div>

              <p className={styles.heroAvailability}>Tersedia untuk di seluruh wilayah Indonesia</p>
            </motion.div>

            <motion.figure
              className={styles.heroFeatureFigure}
              initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: reduceMotion ? 0 : 0.65, delay: reduceMotion ? 0 : 0.08, ease: MOTION_EASE }}
            >
              <button
                type="button"
                className={styles.heroFeatureBtn}
                aria-label={`Perbesar karya utama ${sample.label}: ${sample.title}`}
                onClick={() => openPhotoInLightbox(sample.src)}
              >
                <div className={styles.heroFeatureMediaBox}>
                  <motion.div
                    className={styles.heroFeatureMediaWrap}
                    style={reduceMotion ? undefined : { y: heroImageY }}
                  >
                    <img
                      className={`${styles.heroFeatureImage}${isPortraitSample ? ` ${styles.portraitFocusImg}` : ''}`}
                      src={heroSrc}
                      alt={sample.alt}
                      width={1400}
                      height={1050}
                      fetchPriority="high"
                      onError={() => markUrlFailed(sample.src)}
                    />
                  </motion.div>
                  <div className={styles.heroFeatureMistVeil} aria-hidden="true" />
                </div>

                <span className={styles.heroFeatureZoomBadge} aria-hidden="true">
                  Lihat penuh
                </span>

                <figcaption className={styles.heroFeatureCaption}>
                  <span className={styles.heroFeatureKicker}>Karya Utama · {sample.label}</span>
                  <strong className={styles.heroFeatureTitle}>{sample.title}</strong>
                  <span className={styles.heroFeatureByline}>
                    Karya <span className={styles.heroFeatureAuthor}>North Production</span>
                  </span>
                </figcaption>
              </button>
            </motion.figure>
          </div>
        </div>
      </section>

      <section className={styles.gallerySection} id="contoh-karya" aria-labelledby="portfolio-gallery-title">
        <div className={styles.galleryContainer} data-scroll-reveal="off">
          <motion.div
            className={styles.galleryHeader}
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: reduceMotion ? 0 : 0.5, ease: MOTION_EASE }}
          >
            <div>
              <p className={styles.lightEyebrow}>Galeri contoh · {sample.label}</p>
              <h2 className={styles.galleryTitle} id="portfolio-gallery-title">
                Kurasi visual untuk {sample.label.toLowerCase()}.
              </h2>
            </div>

            <div className={styles.galleryHeaderSide}>
              <p className={styles.galleryContext}>{sample.context}</p>
              <div className={styles.galleryHeaderMeta}>
                <span className={styles.galleryCountPill}>{sample.gallery.length} Contoh Karya</span>
                {relatedRoutes && (
                  <div className={styles.galleryCrossLinks}>
                    <Link href={relatedRoutes.servicePath} className={styles.editorialLink}>
                      Detail layanan
                    </Link>
                    <Link href={relatedRoutes.pricePath} className={styles.editorialLink}>
                      Estimasi harga
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {hasUnsplashReference && (
            <p className={styles.galleryNote}>
              Sebagian foto pada kurasi ini merupakan referensi visual dari Unsplash, bukan dokumentasi proyek North
              Production.
            </p>
          )}

          {sample.gallery.length === 0 ? (
            <div className={styles.emptyLightBox}>
              <h3>Belum ada foto contoh pada kategori {sample.label}</h3>
              <p>Tambahkan foto melalui halaman Admin atau hubungi tim kami untuk melihat portofolio terbaru.</p>
            </div>
          ) : (
            <div
              className={`${styles.galleryGrid}${isPortraitSample ? ` ${styles.galleryGridPortrait}` : ''}`}
              role="list"
              aria-label={`Galeri contoh karya ${sample.label}`}
            >
              {sample.gallery.map((photo, idx) => {
                const frameSrc = resolveSrc(photo.src)
                return (
                  <motion.figure
                    key={`${photo.src}-${idx}`}
                    role="listitem"
                    className={styles.galleryCard}
                    initial={reduceMotion ? false : { opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.45,
                      delay: reduceMotion ? 0 : (idx % 3) * 0.06,
                      ease: MOTION_EASE,
                    }}
                  >
                    <button
                      type="button"
                      className={styles.galleryCardTrigger}
                      aria-label={`Perbesar foto ${idx + 1}: ${photo.caption || sample.label}`}
                      onClick={() => openPhotoInLightbox(photo.src)}
                    >
                      <div className={styles.galleryMediaBox}>
                        <img
                          className={isPortraitSample ? styles.portraitFocusImg : undefined}
                          src={frameSrc}
                          alt={photo.alt}
                          width={1200}
                          height={900}
                          loading="lazy"
                          decoding="async"
                          onError={() => markUrlFailed(photo.src)}
                        />
                        <span className={styles.galleryHoverPill} aria-hidden="true">
                          Perbesar
                        </span>
                      </div>
                      <figcaption className={styles.galleryCaptionBar}>
                        <span className={styles.galleryCaptionIndex}>{formatIndex(idx)}</span>
                        <strong>{photo.caption}</strong>
                      </figcaption>
                    </button>
                  </motion.figure>
                )
              })}
            </div>
          )}
        </div>
      </section>

      <section
        ref={ctaSectionRef}
        className={styles.ctaSection}
        id="diskusi-contoh"
        aria-labelledby="portfolio-contact-title"
      >
        <div className={styles.ctaContainer} data-scroll-reveal="off">
          <motion.div
            className={styles.ctaIntro}
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: reduceMotion ? 0 : 0.55, ease: MOTION_EASE }}
          >
            <p className={styles.eyebrow}>North Production · Yogyakarta &amp; Nasional</p>
            <h2 className={styles.ctaTitle} id="portfolio-contact-title">
              Diskusikan kebutuhan visual Anda.
            </h2>
            <p className={styles.ctaDesc}>
              Pilih format produksi yang paling mendekati referensi {sample.label.toLowerCase()} di atas, lalu hubungi
              tim kami untuk menyusun konsep serta estimasinya.
            </p>

            {relatedRoutes && (
              <div className={styles.ctaRelatedLinks}>
                <Link href={relatedRoutes.servicePath} className={styles.ctaLightLink}>
                  Lihat penjelasan layanan
                </Link>
                <Link href={relatedRoutes.pricePath} className={styles.ctaLightLink}>
                  Lihat daftar harga
                </Link>
              </div>
            )}
          </motion.div>

          <motion.div
            className={styles.ctaPanel}
            style={ctaPanelStyle}
            onPointerMove={handleSpotMove}
            initial={reduceMotion ? false : { opacity: 0, y: 26, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.14 }}
            transition={{ duration: reduceMotion ? 0 : 0.6, delay: reduceMotion ? 0 : 0.08, ease: MOTION_EASE }}
          >
            <motion.div
              className={styles.ctaPanelGlow}
              style={reduceMotion ? undefined : { y: ctaBackdropY }}
              aria-hidden="true"
            />
            <div className={styles.ctaPanelSpotlight} aria-hidden="true" />

            <div className={styles.ctaPanelContent}>
              <div className={styles.ctaPanelHeader}>
                <div>
                  <span className={styles.panelKicker}>Pilih Format Produksi</span>
                  <h3>Apa yang ingin Anda produksi?</h3>
                </div>
                <span className={styles.ctaPanelBadge}>{sample.label}</span>
              </div>

              <div className={styles.formatGrid} role="group" aria-label="Pilih format produksi">
                {PRODUCTION_FORMATS.map((format, idx) => {
                  const isSelected = selectedFormat === format
                  return (
                    <button
                      key={format}
                      type="button"
                      aria-pressed={isSelected}
                      className={`${styles.formatCardBtn}${isSelected ? ` ${styles.formatCardBtnActive}` : ''}`}
                      onClick={() => setSelectedFormat(format)}
                    >
                      <span className={styles.formatCardIndex}>{formatIndex(idx)}</span>
                      <strong>{format}</strong>
                      <span className={styles.formatCardState}>{isSelected ? 'Dipilih' : 'Pilih'}</span>
                    </button>
                  )
                })}
              </div>

              <div className={styles.ctaSelectionSummary} aria-live="polite">
                <span>Pesan acuan:</span>
                <strong>
                  {selectedFormat} · {sample.label}
                </strong>
              </div>

              <a className={styles.ctaSubmitBtn} href={whatsAppHref} target="_blank" rel="noreferrer">
                Diskusikan via WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <PhotoLightbox
        isOpen={lightboxIndex !== null}
        photos={uniqueLightboxPhotos}
        currentIndex={lightboxIndex ?? 0}
        onIndexChange={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
        ariaLabel={`Galeri ${sample.label}`}
      />
    </>
  )
}
