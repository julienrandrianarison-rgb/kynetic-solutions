'use client'

import { useCallback, useEffect, useState } from 'react'
import { Analytics } from '@vercel/analytics/next'

const STORAGE_KEY = 'cookie-consent'
const EVENT_NAME = 'cookie-consent-change'
const OPEN_EVENT = 'open-cookie-settings'
const MAX_AGE = 60 * 60 * 24 * 182 // 6 mois

type Choice = 'accepted' | 'refused'

function readChoice(): Choice | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY)
    return value === 'accepted' || value === 'refused' ? value : null
  } catch {
    return null
  }
}

function saveChoice(choice: Choice) {
  try {
    window.localStorage.setItem(STORAGE_KEY, choice)
  } catch {}
  document.cookie = `${STORAGE_KEY}=${choice}; Max-Age=${MAX_AGE}; Path=/; SameSite=Lax${
    window.location.protocol === 'https:' ? '; Secure' : ''
  }`
  window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: choice }))
}

/** Bandeau de consentement : « Tout refuser » est aussi simple et visible que « Tout accepter ». */
export function CookieConsent() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setOpen(readChoice() === null)
    const reopen = () => setOpen(true)
    window.addEventListener(OPEN_EVENT, reopen)
    return () => window.removeEventListener(OPEN_EVENT, reopen)
  }, [])

  const choose = useCallback((choice: Choice) => {
    saveChoice(choice)
    setOpen(false)
  }, [])

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-text"
      className="fixed inset-x-3 bottom-3 z-[70] mx-auto max-w-3xl rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-2xl sm:inset-x-6 sm:bottom-6"
    >
      <h2 id="cookie-consent-title" className="text-base font-semibold">
        Votre vie privée
      </h2>
      <p id="cookie-consent-text" className="mt-2 text-sm leading-relaxed text-muted-foreground">
        Nous utilisons uniquement des cookies techniques indispensables au fonctionnement du site. Avec votre accord, nous
        activons aussi une mesure d’audience anonyme pour améliorer nos pages. Vous pouvez changer d’avis à tout moment.{' '}
        <a href="/cookies" className="text-foreground underline underline-offset-4">
          En savoir plus
        </a>
        .
      </p>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={() => choose('refused')}
          className="inline-flex h-11 items-center justify-center rounded-full border border-border bg-transparent px-6 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          Tout refuser
        </button>
        <button
          type="button"
          onClick={() => choose('accepted')}
          className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          Tout accepter
        </button>
      </div>
    </div>
  )
}

/** La mesure d’audience n’est chargée qu’après un « Tout accepter ». */
export function ConsentAnalytics() {
  const [allowed, setAllowed] = useState(false)

  useEffect(() => {
    setAllowed(readChoice() === 'accepted')
    const onChange = (event: Event) => setAllowed((event as CustomEvent<Choice>).detail === 'accepted')
    window.addEventListener(EVENT_NAME, onChange)
    return () => window.removeEventListener(EVENT_NAME, onChange)
  }, [])

  if (process.env.NODE_ENV !== 'production' || !allowed) return null
  return <Analytics />
}

/** Bouton « Gérer mes cookies » à placer sur la page /cookies. */
export function CookieSettingsButton({ className = '' }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
      className={
        className ||
        'inline-flex h-11 items-center justify-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90'
      }
    >
      Gérer mes cookies
    </button>
  )
}
