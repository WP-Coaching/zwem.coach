'use client'

import type { ComponentProps } from 'react'
import { Section, Layout } from '@/components/design-system/Layout'

import {
  ProfileRow,
  ProfilePhoto,
  ProfileContent,
  ProfileName,
  ProfileSubtitle,
  ProfileBio,
  ProfileCallout,
  CalloutParagraph,
} from '@/components/site/coaches/Profile'
import { SectionHeading } from '@/components/design-system/SectionHeading'
import { Container } from '@/components/design-system/Content'

export default function CoachesSection({
  surface = 'white',
}: {
  surface?: ComponentProps<typeof Section>['surface']
} = {}) {
  return (
    <Section surface={surface} id="coaches">
      <Container>
        <SectionHeading title="Coaches">
          Train met Olympisch talent en expertise van het hoogste niveau
        </SectionHeading>

        <Layout variant="wideStack">
          {/* Pieter Timmers */}
          <ProfileRow direction="left">
            <ProfilePhoto
              src="/pieter.jpg"
              alt="Pieter Timmers - Olympisch zilvermedaillewinnaar"
            />

            <ProfileContent>
              <ProfileName>Pieter Timmers</ProfileName>
              <ProfileSubtitle>
                Van Olympisch zilver tot jouw coach
              </ProfileSubtitle>

              <ProfileBio>
                <p>
                  Maak kennis met Pieter Timmers, een naam die synoniem staat
                  voor Belgische zwemgeschiedenis. Als een van de meest
                  succesvolle olympiërs van het land, heeft Pieter de topsport
                  op het allerhoogste niveau beleefd.
                </p>

                <p>
                  Het absolute hoogtepunt van zijn carrière was het behalen van
                  de{' '}
                  <strong>zilveren medaille op de 100 meter vrije slag</strong>{' '}
                  tijdens de Olympische Spelen van Rio de Janeiro in 2016, hét
                  koninginnennummer in het zwemmen. Een prestatie die hem op het
                  wereldtoneel plaatste.
                </p>

                <p>
                  Naast dit historisch Olympisch succes is Pieter meervoudig
                  Belgisch recordhouder en behaalde hij diverse medailles op
                  Europese kampioenschappen. Zijn carrière werd gekenmerkt door
                  discipline, een ongeëvenaarde techniek en een diepe passie
                  voor het water.
                </p>

                <ProfileCallout title="Waarom lessen bij Pieter?">
                  <p>
                    Bij zwem.coach krijg je niet zomaar zwemles; je leert van
                    een Olympiër. Pieter vertaalt de complexe technieken van de
                    topsport naar haalbare doelen voor elk niveau. Of je nu je
                    crawl wil perfectioneren, efficiënter wil leren zwemmen of
                    je eerste baantjes trekt, Pieter biedt persoonlijke
                    begeleiding met de precisie van een topsporter en het geduld
                    van een coach.
                  </p>
                </ProfileCallout>
              </ProfileBio>
            </ProfileContent>
          </ProfileRow>

          {/* Ward Pellegrims */}
          <ProfileRow direction="right">
            <ProfileContent reverse>
              <ProfileName>Ward Pellegrims</ProfileName>
              <ProfileSubtitle>
                Onderdeel van het Olympische succesteam
              </ProfileSubtitle>

              <ProfileBio>
                <p>
                  Achter elke topsporter staat een team van topcoaches. Maak
                  kennis met Ward Pellegrims, een coach met jarenlange ervaring
                  in de Belgische zwem- en triatlonwereld.
                </p>

                <p>
                  Ward maakte deel uit van het{' '}
                  <strong>
                    coachingteam van Olympisch medaillewinnaar Pieter Timmers
                  </strong>
                  , waarbij hij Pieter begeleidde op zijn indrukwekkende traject
                  naar de historische zilveren medaille op de 100m vrije slag
                  tijdens de Olympische Spelen van Rio de Janeiro in 2016.
                </p>

                <p>
                  Zijn expertise gaat breder dan het elitezwemmen. Met meer dan
                  15 jaar ervaring en een Master in de Sportwetenschappen, is
                  Ward een autoriteit in performance coaching voor duursporten.
                  Hij specialiseert zich in het coachen van zowel zwemmers als
                  triatleten van elk niveau.
                </p>

                <ProfileCallout title="Waarom lessen bij Ward?">
                  <p>
                    Ervaring op het hoogste niveau van het zwemmen en ook in de
                    totaalbegeleiding van agegroup triatleten en beginnende
                    zwemmers maakt van Ward de ideale coach om in het zwembad
                    mee aan de slag te gaan. Ward combineert wetenschappelijke
                    kennis met jarenlange praktijkervaring aan de wereldtop.
                  </p>
                  <CalloutParagraph>
                    Of je nu je crawltechniek wil leren of verfijnen, of traint
                    voor je eerste triatlon, Ward brengt de inzichten van
                    Olympisch niveau naar jouw training. Hij gelooft niet in een
                    &apos;one-size-fits-all&apos; methode, maar in de kracht van
                    technische perfectie en een gepersonaliseerde
                    trainingsaanpak.
                  </CalloutParagraph>
                </ProfileCallout>
              </ProfileBio>
            </ProfileContent>

            <ProfilePhoto
              reverse
              src="/ward.jpeg"
              alt="Ward Pellegrims - Olympisch Coach"
            />
          </ProfileRow>
        </Layout>
      </Container>
    </Section>
  )
}
