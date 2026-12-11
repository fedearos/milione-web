'use client'

import React from 'react'

interface TrackedLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  trackAction: 'whatsapp' | 'instagram' | 'facebook' | 'maps' | 'telefono' | 'feditec'
  trackLocation?: string
}

export function TrackedLink({
  trackAction,
  trackLocation = 'landing',
  onClick,
  children,
  ...props
}: TrackedLinkProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)

    const payload = JSON.stringify({ action: trackAction, location: trackLocation })

    if (typeof navigator !== 'undefined' && navigator.sendBeacon) {
      const blob = new Blob([payload], { type: 'application/json' })
      navigator.sendBeacon('/api/track', blob)
    } else {
      fetch('/api/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: payload,
        keepalive: true,
      }).catch(() => {})
    }

    if (typeof window !== 'undefined') {
      const w = window as unknown as { gtag?: (...args: unknown[]) => void }
      if (typeof w.gtag === 'function') {
        w.gtag('event', `click_${trackAction}`, {
          event_category: 'conversion',
          event_label: trackLocation,
        })
      }
    }
  }

  return (
    <a {...props} onClick={handleClick}>
      {children}
    </a>
  )
}