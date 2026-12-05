import { periods } from '@/content/home-content'
import { aalstPeriods } from '@/content/aalst-content'

export const locations = [
  {
    id: 'vilvoorde',
    name: 'Vilvoorde',
    pool: "Zwembad 't Zeepaardje",
    href: '/vilvoorde',
    address: ['Heldenplein 13', '1800 Vilvoorde'],
    levels: 'Techniekgroep & Trainingsgroep',
    periods,
  },
  {
    id: 'aalst',
    name: 'Aalst',
    pool: 'Zwembad Aquatopia',
    href: '/aalst',
    address: ['Zwembadlaan 2', '9300 Aalst'],
    levels: 'Techniekgroep',
    periods: aalstPeriods,
  },
] as const

export type LocationId = (typeof locations)[number]['id']

export const landingHero = {
  logoSrc: '/logo.png',
  logoAlt: 'zwem.coach',
  title: 'Technieklessen crawl',
  subtitle: 'Met Olympische expertise van Pieter Timmers en Ward Pellegrims',
  description:
    'Verbeter je crawltechniek in kleine groepen op een locatie naar keuze.',
  action: {
    label: 'Kies jouw locatie',
    detail: 'Bekijk onze lessen',
    target: 'locaties',
  },
}
