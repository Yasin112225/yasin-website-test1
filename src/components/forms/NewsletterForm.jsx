import { useState } from 'react'
import { ArrowRight, Check, Loader2 } from 'lucide-react'
import { useLang } from '../../i18n/LanguageContext'
import { contactApi } from '../../services/api'

export default function NewsletterForm({ tone = 'dark', className = '' }) {
  const { t, lang } = useLang()
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  const onSubmit = async (event) => {
    event.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError(t('form.emailInvalid'))
      setStatus('error')
      return
    }
    setStatus('loading')
    setError('')
    try {
      await contactApi.subscribe(email)
      setStatus('done')
      setEmail('')
    } catch {
      setStatus('error')
      setError(t('state.error'))
    }
  }

  return (
    <div className={className}>
      <form onSubmit={onSubmit} noValidate>
        <label htmlFor="newsletter-email" className="sr-only">
          {t('form.email')}
        </label>
        <div className="flex items-center gap-3 border-b border-line py-2 focus-within:border-accent">
          <input
            id="newsletter-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value)
              if (status !== 'idle') setStatus('idle')
            }}
            placeholder={t('form.newsletterPlaceholder')}
            dir={lang === 'fa' ? 'rtl' : 'ltr'}
            aria-invalid={status === 'error'}
            aria-describedby={error ? 'newsletter-error' : undefined}
            className="w-full bg-transparent py-2 font-body text-sm text-paper placeholder:text-[#828282] focus:outline-none"
          />
          <button
            type="submit"
            disabled={status === 'loading'}
            className="grid h-9 w-9 shrink-0 place-items-center bg-paper text-ink transition-colors hover:bg-accent hover:text-paper disabled:opacity-60"
            aria-label={t('action.subscribe')}
          >
            {status === 'loading' ? (
              <Loader2 size={15} className="animate-spin" />
            ) : status === 'done' ? (
              <Check size={16} />
            ) : (
              <ArrowRight size={15} className="rtl:-scale-x-100" />
            )}
          </button>
        </div>
      </form>
      <div aria-live="polite" className="min-h-6">
        {status === 'done' ? (
          <p className="mt-2 font-body text-[0.7rem] text-accent">{t('form.newsletterSuccess')}</p>
        ) : status === 'error' ? (
          <p id="newsletter-error" className="mt-2 font-body text-[0.7rem] text-accent">
            {error}
          </p>
        ) : (
          <p className={`mt-3 max-w-xs font-body text-[0.68rem] leading-relaxed ${tone === 'light' ? 'text-ink/60' : 'text-[#828282]'}`}>
            {t('form.newsletterText')}
          </p>
        )}
      </div>
    </div>
  )
}
