import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { connection } from 'next/server'
import SiteFooter from '../../components/SiteFooter'
import SiteHeader from '../../components/SiteHeader'
import { readCmsContent } from '../../../lib/cms-store'
import PortfolioDetailExperience from '../../components/PortfolioDetailExperience'

export const dynamic = 'force-dynamic'

type SamplePageProps = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: SamplePageProps): Promise<Metadata> {
  const { slug } = await params
  const content = await readCmsContent()
  const sample = content.workSamples.find(item => item.slug === slug)
  return sample
    ? { title: `${sample.label} | North Production`, description: sample.description }
    : { title: 'Portofolio tidak ditemukan | North Production' }
}

export default async function SamplePage({ params }: SamplePageProps) {
  await connection()
  const { slug } = await params
  const content = await readCmsContent()
  const sampleIndex = content.workSamples.findIndex(item => item.slug === slug)
  if (sampleIndex < 0) notFound()

  const sample = content.workSamples[sampleIndex]

  return <>
    <a className="skip-link" href="#main">Lewati ke konten utama</a>
    <SiteHeader
      variant="dark-glass"
      services={content.services}
      categories={content.priceCategories}
      samples={content.workSamples}
      whatsappNumber={content.contact.whatsappNumber}
      logoUrl={content.contact.logoUrl}
    />
    <main id="main" className="service-detail-page portfolio-detail-page reference-page">
      <PortfolioDetailExperience
        key={sample.slug}
        sample={sample}
        sampleIndex={sampleIndex}
        whatsappNumber={content.contact.whatsappNumber}
      />
    </main>
    <SiteFooter services={content.services} contact={content.contact} />
  </>
}
