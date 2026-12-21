export const venue = {
  name: "zwembad 't Zeepaardje, Vilvoorde",
  href: "https://www.google.com/maps/search/?api=1&query=zwembad+'t+Zeepaardje,+Vilvoorde",
}
const groupSize = 'max 10 zwemmers per lesgever'
const lessonTime = '7u - 8u'
const lessonDescription = 'Techniek & Trainingsgroep'

export const periods = [
  {
    id: 'jan-mrt',
    title: 'Januari - Maart',
    subtitle: '10 wekelijkse lessen',
    price: '€280',
    priceSubtitle: 'incl. btw en zwembadtoegang',
    dates: 'Wekelijks van 11 januari - 22 maart',
    datesSub: '(uitgezonderd krokusvakantie)',
    venue,
    groupSize,
    slots: [
      {
        id: 'monday',
        day: 'Maandag',
        time: lessonTime,
        description: lessonDescription,
        href: process.env.NEXT_PUBLIC_STRIPE_JAN_MRT_MONDAY_LINK?.trim(),
        configured:
          process.env.NEXT_PUBLIC_STRIPE_JAN_MRT_MONDAY_LINK !== undefined,
      },
      {
        id: 'wednesday',
        day: 'Woensdag',
        time: lessonTime,
        description: lessonDescription,
        href: process.env.NEXT_PUBLIC_STRIPE_JAN_MRT_WEDNESDAY_LINK?.trim(),
        configured:
          process.env.NEXT_PUBLIC_STRIPE_JAN_MRT_WEDNESDAY_LINK !== undefined,
      },
    ],
    startDate: '2027-01-11',
  },
  {
    id: 'apr-jun',
    title: 'April - Juni',
    subtitle: '10 wekelijkse lessen',
    price: null,
    priceSubtitle: null,
    dates: 'Wekelijks van 12 april - 21 juni',
    datesSub: null,
    venue,
    groupSize,
    slots: [
      {
        id: 'monday',
        day: 'Maandag',
        time: lessonTime,
        description: lessonDescription,
        href: process.env.NEXT_PUBLIC_STRIPE_APR_JUN_MONDAY_LINK?.trim(),
        configured:
          process.env.NEXT_PUBLIC_STRIPE_APR_JUN_MONDAY_LINK !== undefined,
      },
      {
        id: 'wednesday',
        day: 'Woensdag',
        time: lessonTime,
        description: lessonDescription,
        href: process.env.NEXT_PUBLIC_STRIPE_APR_JUN_WEDNESDAY_LINK?.trim(),
        configured:
          process.env.NEXT_PUBLIC_STRIPE_APR_JUN_WEDNESDAY_LINK !== undefined,
      },
    ],
    startDate: '2027-04-12',
  },
]

export const features = [
  {
    icon: '👥',
    title: 'Doelgroep',
    description: '15 jaar en ouder.',
  },
  {
    icon: '📊',
    title: 'Techniek & Training',
    description:
      'Techniekgroep: Voor nieuwe deelnemers, focus op zwemtechnische vaardigheden. Trainingsgroep: Voor wie de reeks reeds doorlopen heeft, focus op techniek en snelheid.',
  },
  {
    icon: '👨‍👩‍👧‍👦',
    title: 'Kleine groepen',
    description:
      'Maximaal 10 zwemmers per lesgever waardoor individuele bijsturing mogelijk blijft.',
  },
]

export const requiredGear = [
  'Zwembril',
  'Korte zwemvinnen',
  'Frontale snorkel',
  'Pullbuoy',
  'Aansluitende zwemkledij',
]

export const starterPackageGear = [
  'Zwembril',
  'Korte zwemvinnen',
  'Frontale snorkel',
  'Pullbuoy',
]

export const heroContent = {
  logoSrc: '/logo.png',
  logoAlt: 'zwem.coach',
  title: 'Technieklessen crawl Vilvoorde',
  subtitle: 'Met Olympische expertise van Pieter Timmers en Ward Pellegrims',
  description:
    'Crawlcoaching in Vilvoorde voor beginners en gevorderden, en technieklessen in Aalst.',
  action: {
    label: 'Lessenreeks',
    detail: 'Vanaf januari 2027',
    target: 'courses',
  },
}

export const starterPackagePrice = '€110'
