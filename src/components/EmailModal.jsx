import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  Mail,
  ExternalLink,
  Copy,
  Check,
  Sparkles,
  Smartphone
} from 'lucide-react'
import { EMAIL_ADDRESS } from '../utils/emailHelper'

// --- Authentic Brand SVG Logos ---
const GmailLogo = () => (
  <svg className="w-5 h-5 shrink-0" viewBox="0 0 48 48">
    <path fill="#4caf50" d="M45,16.2l-5,2.75v18.55c0,1.93-1.57,3.5-3.5,3.5h-6.5V25.5l15-9.3V16.2z" />
    <path fill="#1e88e5" d="M3,16.2l5,2.75v18.55c0,1.93,1.57,3.5,3.5,3.5h6.5V25.5L3,16.2z" />
    <path fill="#e53935" d="M30,7h-12c-1.93,0-3.5,1.57-3.5,3.5v7l9.5,6.5l9.5-6.5v-7C33.5,8.57,31.93,7,30,7z" />
    <path fill="#c62828" d="M43.5,9.5L33.5,17v8.5l11.5-7.14V11C45,10.17,44.33,9.5,43.5,9.5z" />
    <path fill="#fbc02d" d="M4.5,9.5L14.5,17v8.5L3,18.36V11C3,10.17,3.67,9.5,4.5,9.5z" />
  </svg>
)

const OutlookLogo = () => (
  <svg className="w-5 h-5 shrink-0" viewBox="0 0 48 48">
    <path fill="#039be5" d="M28,8h14c1.1,0,2,.9,2,2v28c0,1.1-.9,2-2,2H28V8z" />
    <path fill="#0277bd" d="M28,8v32l-14-3.5V11.5L28,8z" />
    <path fill="#01579b" d="M14,11.5L28,8v32l-14-3.5" />
    <path fill="#29b6f6" d="M4,15h20c1.1,0,2,.9,2,2v14c0,1.1-.9,2-2,2H4c-1.1,0-2-.9-2-2V17c0-1.1.9-2,2-2z" />
    <path fill="#fff" d="M14,19c-3.3,0-6,2.2-6,5s2.7,5,6,5s6-2.2,6-5S17.3,19,14,19z M14,26.5c-1.9,0-3.5-1.1-3.5-2.5s1.6-2.5,3.5-2.5s3.5,1.1,3.5,2.5S15.9,26.5,14,26.5z" />
  </svg>
)

const YahooLogo = () => (
  <svg className="w-5 h-5 shrink-0" viewBox="0 0 48 48">
    <circle cx="24" cy="24" r="21" fill="#6001d2" />
    <path fill="#fff" d="M27.2 26.5l4.8-13h-4.3l-2.7 8.3-2.7-8.3H18l4.8 13v7.5h4.4V26.5zM34.8 13.5c-.8 0-1.5.7-1.5 1.5s.7 1.5 1.5 1.5 1.5-.7 1.5-1.5-.7-1.5-1.5-1.5z" />
  </svg>
)

export const EmailModal = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [subject, setSubject] = useState('Inquiry via Portfolio')
  const [copied, setCopied] = useState(false)

  // Listen for open-email-modal custom events
  useEffect(() => {
    const handleOpen = (e) => {
      if (e.detail?.subject) setSubject(e.detail.subject)
      setIsOpen(true)
    }

    window.addEventListener('open-email-modal', handleOpen)
    return () => window.removeEventListener('open-email-modal', handleOpen)
  }, [])

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeyDown)
    } else {
      document.body.style.overflow = ''
    }

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    }
  }

  const encodedSubject = encodeURIComponent(subject)

  const providers = [
    {
      name: 'Gmail',
      description: 'Open compose directly in Gmail (Web)',
      badge: 'Popular',
      badgeColor: 'bg-red-500/10 text-red-400 border-red-500/30',
      iconBg: 'bg-red-500/10 border-red-500/20 group-hover:border-red-500/40',
      logo: GmailLogo,
      url: `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL_ADDRESS}&su=${encodedSubject}`,
      target: '_blank'
    },
    {
      name: 'Outlook / Hotmail',
      description: 'Open compose in Outlook Web',
      badge: 'Webmail',
      badgeColor: 'bg-sky-500/10 text-sky-400 border-sky-500/30',
      iconBg: 'bg-sky-500/10 border-sky-500/20 group-hover:border-sky-500/40',
      logo: OutlookLogo,
      url: `https://outlook.live.com/mail/0/deeplink/compose?to=${EMAIL_ADDRESS}&subject=${encodedSubject}`,
      target: '_blank'
    },
    {
      name: 'Yahoo Mail',
      description: 'Open compose in Yahoo Webmail',
      badge: 'Webmail',
      badgeColor: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
      iconBg: 'bg-purple-500/10 border-purple-500/20 group-hover:border-purple-500/40',
      logo: YahooLogo,
      url: `https://compose.mail.yahoo.com/?to=${EMAIL_ADDRESS}&subj=${encodedSubject}`,
      target: '_blank'
    },
    {
      name: 'Default Mail App',
      description: 'Apple Mail, Windows Mail, Thunderbird, Mobile Apps',
      badge: 'System App',
      badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
      iconBg: 'bg-emerald-500/10 border-emerald-500/20 group-hover:border-emerald-500/40',
      logo: Smartphone,
      url: `mailto:${EMAIL_ADDRESS}?subject=${encodedSubject}`,
      target: '_self'
    }
  ]

  const handleSelectProvider = (provider) => {
    if (provider.target === '_blank') {
      window.open(provider.url, '_blank', 'noopener,noreferrer')
    } else {
      window.location.href = provider.url
    }
    setIsOpen(false)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100000] overflow-y-auto overflow-x-hidden p-3 sm:p-5 flex min-h-[100dvh] items-center justify-center">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/85 backdrop-blur-md"
            aria-hidden="true"
          />

          {/* Modal Card */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="email-modal-title"
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', damping: 26, stiffness: 340 }}
            className="relative w-full max-w-lg bg-[#070d1b] border border-white/10 rounded-2xl sm:rounded-3xl p-5 sm:p-7 shadow-2xl text-left z-10 m-auto overflow-hidden"
          >
            {/* Ambient Background Glow */}
            <div className="absolute top-0 right-0 w-48 sm:w-64 h-48 sm:h-64 bg-emerald-500/10 blur-[80px] rounded-full pointer-events-none -z-10" />
            <div className="absolute bottom-0 left-0 w-48 sm:w-64 h-48 sm:h-64 bg-blue-500/10 blur-[80px] rounded-full pointer-events-none -z-10" />

            {/* Header */}
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-white/5">
              <div className="min-w-0 pr-2">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] sm:text-[11px] font-mono font-bold tracking-widest uppercase mb-2">
                  <Sparkles size={11} className="animate-spin shrink-0" style={{ animationDuration: '6s' }} />
                  <span>Direct Mail Access</span>
                </div>
                <h3 id="email-modal-title" className="text-xl sm:text-2xl font-black text-white tracking-tight leading-snug">
                  Choose Email Platform
                </h3>
                <p className="text-xs sm:text-sm text-gray-400 mt-1">
                  Select your preferred client to send an email directly.
                </p>
              </div>

              {/* Close Button */}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close dialog"
                className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all shrink-0 mt-0.5 active:scale-95"
              >
                <X size={18} />
              </button>
            </div>

            {/* Email Address Pill with Compact Icon-Only Copy Button */}
            <div className="flex items-center justify-between gap-2.5 p-3 rounded-xl sm:rounded-2xl bg-white/[0.03] border border-white/5 my-4">
              <div className="flex items-center gap-2.5 min-w-0 flex-1">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                  <Mail size={15} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[9px] uppercase tracking-wider font-bold text-gray-500 leading-none mb-1">
                    Recipient Address
                  </p>
                  <p className="text-xs sm:text-sm font-mono font-semibold text-white truncate selection:bg-emerald-500/30">
                    {EMAIL_ADDRESS}
                  </p>
                </div>
              </div>

              {/* Icon-only Copy Button */}
              <button
                type="button"
                onClick={copyToClipboard}
                aria-label={copied ? 'Email copied' : 'Copy email address'}
                title={copied ? 'Copied to clipboard!' : 'Copy email address'}
                className="w-9 h-9 rounded-xl bg-white/5 hover:bg-emerald-500/15 border border-white/10 hover:border-emerald-500/40 text-gray-300 hover:text-emerald-300 flex items-center justify-center transition-all shrink-0 active:scale-90"
              >
                {copied ? (
                  <Check size={16} className="text-emerald-400" />
                ) : (
                  <Copy size={16} />
                )}
              </button>
            </div>

            {/* Providers List with Branded Logos */}
            <div className="space-y-2 sm:space-y-2.5">
              {providers.map((p) => {
                const LogoComponent = p.logo

                return (
                  <button
                    key={p.name}
                    type="button"
                    onClick={() => handleSelectProvider(p)}
                    className="w-full flex items-center justify-between gap-3 p-3 rounded-xl sm:rounded-2xl bg-white/[0.02] border border-white/5 hover:border-emerald-500/30 hover:bg-white/[0.05] transition-all duration-200 text-left group active:scale-[0.99]"
                  >
                    <div className="flex items-center gap-3 sm:gap-3.5 min-w-0 flex-1">
                      <div className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl border flex items-center justify-center transition-all duration-300 shrink-0 ${p.iconBg}`}>
                        {p.name === 'Default Mail App' ? (
                          <LogoComponent size={20} className="text-emerald-400" />
                        ) : (
                          <LogoComponent />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                          <span className="text-sm sm:text-base font-bold text-white group-hover:text-emerald-400 transition-colors">
                            {p.name}
                          </span>
                          <span className={`text-[9px] sm:text-[10px] font-mono px-2 py-0.5 rounded-full border ${p.badgeColor}`}>
                            {p.badge}
                          </span>
                        </div>
                        <p className="text-[11px] sm:text-xs text-gray-400 mt-0.5 line-clamp-1 sm:line-clamp-none">
                          {p.description}
                        </p>
                      </div>
                    </div>

                    <ExternalLink size={15} className="text-gray-500 group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all shrink-0 ml-1" />
                  </button>
                )
              })}
            </div>

            {/* Footer Note */}
            <div className="mt-4 pt-3 border-t border-white/5 text-center">
              <p className="text-[10px] sm:text-[11px] text-gray-500">
                You can also use the contact form on this page to send a message directly.
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

export default EmailModal
