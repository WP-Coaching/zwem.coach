import {
  LegalSections,
  LegalParagraphs,
  LegalItemList,
  LegalSubheading,
  LegalBulletList,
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

const privacy = legalContent.privacyPolicy
const pageUrl = getFullUrl('/privacybeleid')
const ogImageUrl = getOgImageUrl()

export const metadata: Metadata = {
  title: privacy.meta.title,
  description: privacy.meta.description,
  authors: [{ name: SITE_NAME }],
  openGraph: {
    title: privacy.meta.title,
    description: privacy.meta.description,
    url: pageUrl,
    siteName: SITE_NAME,
    locale: SITE_LOCALE,
    type: 'website',
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: privacy.meta.title,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: privacy.meta.title,
    description: privacy.meta.description,
    images: [ogImageUrl],
  },
  alternates: {
    canonical: pageUrl,
  },
}

export default function PrivacybeleidPage() {
  return (
    <LegalLayout>
      <LegalPageHeader
        title={privacy.title}
        lastUpdated={privacy.lastUpdated}
        intro={privacy.intro}
      />

      <LegalSections>
        <section>
          <LegalHeading>{privacy.controller.title}</LegalHeading>
          <LegalParagraphs styled>
            {privacy.controller.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </LegalParagraphs>
        </section>

        <section>
          <LegalHeading>{privacy.dataWeCollect.title}</LegalHeading>
          <LegalText>{privacy.dataWeCollect.intro}</LegalText>
          <LegalItemList>
            {privacy.dataWeCollect.items.map((item, index) => (
              <li key={index}>
                <LegalSubheading>{item.title}</LegalSubheading>
                <LegalText>{item.description}</LegalText>
              </li>
            ))}
          </LegalItemList>
        </section>

        <section>
          <LegalHeading>{privacy.howWeUseData.title}</LegalHeading>
          <LegalBulletList>
            {privacy.howWeUseData.paragraphs.map((paragraph, index) => (
              <li key={index}>{paragraph}</li>
            ))}
          </LegalBulletList>
        </section>

        <section>
          <LegalHeading>{privacy.legalBases.title}</LegalHeading>
          <LegalBulletList>
            {privacy.legalBases.items.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </LegalBulletList>
        </section>

        <section>
          <LegalHeading>{privacy.thirdParties.title}</LegalHeading>
          <LegalText>{privacy.thirdParties.intro}</LegalText>
          <LegalBulletList inset>
            {privacy.thirdParties.items.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </LegalBulletList>
        </section>

        <section>
          <LegalHeading>{privacy.retention.title}</LegalHeading>
          <LegalParagraphs styled>
            {privacy.retention.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </LegalParagraphs>
        </section>

        <section>
          <LegalHeading>{privacy.security.title}</LegalHeading>
          <LegalParagraphs styled>
            {privacy.security.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </LegalParagraphs>
        </section>

        <section>
          <LegalHeading>{privacy.rights.title}</LegalHeading>
          <LegalText>{privacy.rights.intro}</LegalText>
          <LegalBulletList inset>
            {privacy.rights.list.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </LegalBulletList>
        </section>

        <section>
          <LegalHeading>{privacy.internationalTransfers.title}</LegalHeading>
          <LegalParagraphs styled>
            {privacy.internationalTransfers.paragraphs.map(
              (paragraph, index) => (
                <p key={index}>{paragraph}</p>
              )
            )}
          </LegalParagraphs>
        </section>

        <section>
          <LegalHeading>{privacy.complaints.title}</LegalHeading>
          <LegalParagraphs styled>
            {privacy.complaints.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </LegalParagraphs>
        </section>

        <section>
          <LegalHeading>{privacy.updates.title}</LegalHeading>
          <LegalParagraphs styled>
            {privacy.updates.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </LegalParagraphs>
        </section>
      </LegalSections>
    </LegalLayout>
  )
}
