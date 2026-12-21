export const aalstMetadata = {
  title: 'Technieklessen Crawl Aalst (Aquatopia) | zwem.coach',
  description:
    'Nieuw vanaf februari 2027: crawltechniek in Aquatopia Aalst met Ward Pellegrims of Pieter Timmers. 8 wekelijkse lessen in kleine groepen.',
}

export const aalstScheduleHeading = {
  title: 'Kies jouw reeks in Aalst (Techniekgroep)',
  subtitle: '2 verschillende periodes van telkens 8 wekelijkse lessen',
}

export const aalstAudienceHeading = {
  title: 'Voor wie is de Techniekgroep?',
  description:
    'In Aalst focussen we bewust volledig op de Techniekgroep, waarbij we binnen de beschikbare banen indelen op tempo en ervaring',
}

export const aalstFaqTitle = 'Veelgestelde vragen'

export const aalstVenue = {
  name: 'Zwembad Aquatopia, Zwembadlaan 2, 9300 Aalst (25m-bad)',
  href: 'https://www.google.com/maps/search/?api=1&query=Aquatopia%2C+Zwembadlaan+2%2C+9300+Aalst',
}

const groupSize = 'Max. 12 zwemmers per lesgever'
const lessonDescription = 'Techniekgroep'

export const aalstPeriods = [
  {
    id: 'aalst-feb-apr-2027',
    title: 'Februari – April 2027',
    subtitle: '8 wekelijkse lessen · Techniekgroep',
    price: '€280',
    priceSubtitle: 'incl. btw en zwembadtoegang',
    dates: 'Wekelijks op maandag van 22 februari t.e.m. 26 april 2027',
    datesSub: '(uitgezonderd paasvakantie: 29 maart & 5 april)',
    venue: aalstVenue,
    groupSize,
    slots: [
      {
        id: 'monday-0645',
        day: 'Maandag',
        time: '06u45 – 07u45',
        description: lessonDescription,
        href: process.env.NEXT_PUBLIC_STRIPE_AALST_FEB_APR_MONDAY_0645_LINK?.trim(),
        configured:
          process.env.NEXT_PUBLIC_STRIPE_AALST_FEB_APR_MONDAY_0645_LINK !==
          undefined,
      },
      {
        id: 'monday-0745',
        day: 'Maandag',
        time: '07u45 – 08u45',
        description: lessonDescription,
        href: process.env.NEXT_PUBLIC_STRIPE_AALST_FEB_APR_MONDAY_0745_LINK?.trim(),
        configured:
          process.env.NEXT_PUBLIC_STRIPE_AALST_FEB_APR_MONDAY_0745_LINK !==
          undefined,
      },
    ],
    startDate: '2027-02-22',
  },
  {
    id: 'aalst-mei-jun-2027',
    title: 'Mei – Juni 2027',
    subtitle: '8 wekelijkse lessen · Techniekgroep',
    price: '€280',
    priceSubtitle: 'incl. btw en zwembadtoegang',
    dates: 'Wekelijks op maandag van 3 mei t.e.m. 28 juni 2027',
    datesSub: '(uitgezonderd Pinkstermaandag 17 mei)',
    venue: aalstVenue,
    groupSize,
    slots: [
      {
        id: 'monday-0645',
        day: 'Maandag',
        time: '06u45 – 07u45',
        description: lessonDescription,
        href: process.env.NEXT_PUBLIC_STRIPE_AALST_MAY_JUN_MONDAY_0645_LINK?.trim(),
        configured:
          process.env.NEXT_PUBLIC_STRIPE_AALST_MAY_JUN_MONDAY_0645_LINK !==
          undefined,
      },
      {
        id: 'monday-0745',
        day: 'Maandag',
        time: '07u45 – 08u45',
        description: lessonDescription,
        href: process.env.NEXT_PUBLIC_STRIPE_AALST_MAY_JUN_MONDAY_0745_LINK?.trim(),
        configured:
          process.env.NEXT_PUBLIC_STRIPE_AALST_MAY_JUN_MONDAY_0745_LINK !==
          undefined,
      },
    ],
    startDate: '2027-05-03',
  },
]

export const aalstAudience = [
  {
    icon: '🎯',
    title: 'Voor wie?',
    description:
      'Ideaal voor zwemmers en triatleten die vlot 50 tot 100 meter crawl kunnen zwemmen en de basisprincipes van een efficiënte slag onder de knie willen krijgen.',
  },
  {
    icon: '🏊',
    title: 'Wat leer je?',
    description:
      'Rustige waterligging, aquatische ademhaling, schouderrotatie, een effectieve catch (hoge elleboog), doorhaal en minder slagen per baan — met persoonlijke bijsturing vanaf de badrand.',
  },
]

export const aalstRequiredGear = [
  'Zwembril & badmuts',
  'Korte zwemvinnen (kzv)',
  'Frontale zwemsnorkel (sn)',
  'Pullbuoy (pb)',
]

export const aalstStarterPackageDescription =
  'Heb je nog geen materiaal? Het startpakket is via ons verkrijgbaar.'
export const aalstStarterPackagePriceCaption = 'Inclusief btw'

export const aalstFaq = [
  {
    question: 'Is de toegang tot Aquatopia inbegrepen in de prijs?',
    answer:
      'Ja, de toegang tot het 25m-bad tijdens de lesmomenten is volledig inbegrepen in het inschrijvingsgeld.',
  },
  {
    question: 'Wie geeft er les in Aalst?',
    answer:
      'De lessen worden telkens gegeven door Ward Pellegrims of Pieter Timmers (1 vaste coach aan de badrand per lesmoment).',
  },
  {
    question: 'Hoe vroeg kan ik binnen in het zwembad?',
    answer:
      'De lessen starten stipt om 06u45 (of 07u45) in het water; zorg dat je 10 à 15 minuten op voorhand aanwezig bent aan het onthaal of de kleedkamers.',
  },
  {
    question: 'Wat is het minimum- en maximumaantal deelnemers?',
    answer:
      'We werken bewust in kleine groepen van max. 12 zwemmers per lesgever zodat we persoonlijke bijsturing kunnen geven.',
  },
]

export const aalstHeroContent = {
  logoSrc: '/logo.png',
  logoAlt: 'zwem.coach',
  title: 'Technieklessen crawl Aalst',
  subtitle: 'Met Olympische expertise van Pieter Timmers en Ward Pellegrims',
  description:
    'Nieuw vanaf februari 2027 · Kleine groepen van max. 12 zwemmers',
  action: {
    label: 'Kies jouw reeks',
    detail: 'Vanaf februari 2027',
    target: 'courses',
  },
}
