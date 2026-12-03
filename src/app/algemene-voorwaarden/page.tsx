import {
  LegalSections,
  LegalParagraphs,
  LegalContact,
  LegalDescriptionList,
  LegalTerm,
  LegalLink,
  LegalNote,
  LegalHeading,
  LegalLayout,
  LegalPageHeader,
  LegalText,
} from '@/components/site/legal/LegalContent'
import type { Metadata } from 'next'
import { legalContent } from '@/content/legal-content'
import {
  getFullUrl,
  getOgImageUrl,
  SITE_NAME,
  SITE_LOCALE,
} from '@/lib/site-config'

const txt = legalContent.generalTerms
const pageUrl = getFullUrl('/algemene-voorwaarden')
const ogImageUrl = getOgImageUrl()

export const metadata: Metadata = {
  title: txt.meta.title,
  description: txt.meta.description,
  authors: [{ name: SITE_NAME }],
  openGraph: {
    title: txt.meta.title,
    description: txt.meta.description,
    url: pageUrl,
    siteName: SITE_NAME,
    locale: SITE_LOCALE,
    type: 'website',
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: txt.meta.title,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: txt.meta.title,
    description: txt.meta.description,
    images: [ogImageUrl],
  },
  alternates: {
    canonical: pageUrl,
  },
}

export default function AlgemeneVoorwaardenPage() {
  return (
    <LegalLayout>
      <LegalPageHeader
        title={txt.title}
        lastUpdated={txt.lastUpdated}
        intro={txt.intro}
      />

      <LegalSections>
        {txt.sections.map(section => (
          <section key={section.id} id={section.id}>
            <LegalHeading>{section.title}</LegalHeading>
            <LegalParagraphs>
              {section.paragraphs.map((paragraph, index) => (
                <LegalText key={index}>{paragraph}</LegalText>
              ))}
            </LegalParagraphs>
          </section>
        ))}
      </LegalSections>

      <LegalContact>
        <LegalHeading spacing="none">{txt.contact.title}</LegalHeading>
        <LegalText>{txt.contact.description}</LegalText>
        <LegalDescriptionList>
          <div>
            <LegalTerm>{txt.contact.emailLabel}</LegalTerm>
            <dd>
              <LegalLink href={`mailto:${txt.contact.emailValue}`}>
                {txt.contact.emailValue}
              </LegalLink>
            </dd>
          </div>
          <div>
            <LegalTerm>{txt.contact.addressLabel}</LegalTerm>
            <dd>{txt.contact.addressValue}</dd>
          </div>
          <div>
            <LegalTerm>{txt.contact.vatLabel}</LegalTerm>
            <dd>{txt.contact.vatValue}</dd>
          </div>
        </LegalDescriptionList>
        <LegalNote>{txt.contact.complaintNote}</LegalNote>
      </LegalContact>
    </LegalLayout>
  )
}
