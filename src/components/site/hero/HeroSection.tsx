'use client'

import { HeroLayout } from '@/components/site/hero/HeroLayout'
import { useState, useEffect, useRef } from 'react'
import CTAButton, {
  CTAGroup,
  CTASecondaryLink,
} from '@/components/site/hero/CTAButton'

const VIDEO_LOAD_TIMEOUT = 5000

type HeroContent = {
  logoSrc: string
  logoAlt: string
  title: string
  subtitle: string
  description: string
  action: {
    label: string
    detail: string
    target: string
  }
  secondaryAction?: {
    label: string
    detail: string
    href: string
  }
}

export default function HeroSection({ content }: { content: HeroContent }) {
  const videoMp4Url = process.env.NEXT_PUBLIC_HERO_VIDEO_URL
  const videoWebmUrl = videoMp4Url?.replace('.mp4', '.webm')
  const [showVideo, setShowVideo] = useState(true)
  const [videoLoaded, setVideoLoaded] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (videoLoaded) {
      return
    }

    // Set a timeout to show fallback if video doesn't load within 5 seconds
    const timeout = setTimeout(() => {
      setShowVideo(false)
    }, VIDEO_LOAD_TIMEOUT)

    return () => {
      clearTimeout(timeout)
    }
  }, [videoLoaded])

  const handleVideoLoaded = () => {
    setVideoLoaded(true)
  }

  const handleVideoError = () => {
    setShowVideo(false)
  }

  return (
    <HeroLayout
      showVideo={showVideo}
      videoRef={videoRef}
      videoWebmUrl={videoWebmUrl}
      videoMp4Url={videoMp4Url}
      handleVideoLoaded={handleVideoLoaded}
      handleVideoError={handleVideoError}
      logoSrc={content.logoSrc}
      logoAlt={content.logoAlt}
      title={content.title}
      subtitle={content.subtitle}
      description={content.description}
      action={
        <CTAGroup>
          <CTAButton
            label={content.action.label}
            detail={content.action.detail}
            target={content.action.target}
          />
          {content.secondaryAction && (
            <CTASecondaryLink
              label={content.secondaryAction.label}
              detail={content.secondaryAction.detail}
              href={content.secondaryAction.href}
            />
          )}
        </CTAGroup>
      }
    />
  )
}
