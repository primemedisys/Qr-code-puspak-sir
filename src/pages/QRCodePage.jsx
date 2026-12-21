import { useEffect, useMemo, useState } from 'react'
import QRCode from 'qrcode'
import { motion } from 'framer-motion'
import { Download, Copy, Printer, Check, TriangleAlert, ArrowLeft, Bone, UserRound, Smartphone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { doctor } from '../config/doctor.js'

const DISPLAY_SIZE = 1024 // on-screen canvas resolution (CSS scales it down)
const DOWNLOAD_SIZE = 2048 // PNG download resolution
const QR_OPTIONS = {
  errorCorrectionLevel: 'H',
  margin: 4, // standard quiet zone (4 modules)
  color: { dark: '#000000', light: '#ffffff' },
}

const isDevUrl = (url) => /^https?:\/\/(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\]|192\.168\.|10\.)/i.test(url)

export default function QRCodePage() {
  const [qrSrc, setQrSrc] = useState('')
  const [copied, setCopied] = useState(false)
  const [imgFailed, setImgFailed] = useState(false)

  // Always points to the homepage "/", never /qr.
  const siteUrl = useMemo(() => {
    const base = (import.meta.env.VITE_PUBLIC_SITE_URL || window.location.origin).trim().replace(/\/+$/, '')
    return `${base}/`
  }, [])
  const blocked = isDevUrl(siteUrl)

  // Render to an <img> (not a canvas): qrcode's canvas renderer writes fixed pixel
  // width/height inline, which overrode our CSS and caused the horizontal overflow.
  useEffect(() => {
    let alive = true
    QRCode.toDataURL(siteUrl, { ...QR_OPTIONS, width: DISPLAY_SIZE })
      .then((url) => alive && setQrSrc(url))
      .catch(console.error)
    return () => { alive = false }
  }, [siteUrl])

  const download = async () => {
    const dataUrl = await QRCode.toDataURL(siteUrl, { ...QR_OPTIONS, width: DOWNLOAD_SIZE })
    const a = document.createElement('a')
    a.href = dataUrl
    a.download = 'ortho-spine-care-qr-code.png'
    document.body.appendChild(a)
    a.click()
    a.remove()
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(siteUrl)
    } catch {
      const t = document.createElement('textarea')
      t.value = siteUrl
      document.body.appendChild(t)
      t.select()
      document.execCommand('copy')
      t.remove()
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const btn =
    'inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 text-[15px] font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal disabled:cursor-not-allowed disabled:opacity-40'

  return (
    <div className="min-h-dvh bg-gradient-to-b from-sky to-white print:min-h-0 print:bg-white">
      <div className="no-print h-1.5 w-full bg-gradient-to-r from-navy via-navy-soft to-teal" aria-hidden="true" />
      <main className="mx-auto flex w-full max-w-[480px] flex-col gap-5 px-4 py-6 print:max-w-none print:p-0">
        <Link to="/" className="no-print inline-flex w-fit items-center gap-1.5 text-sm font-medium text-navy/60 hover:text-teal">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to profile
        </Link>

        {blocked && (
          <div role="alert" className="no-print flex gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
            <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <p>
              This QR points to a local/development address, so it would not work for patients. Download and
              print are disabled. Set <code className="font-mono">VITE_PUBLIC_SITE_URL</code> to your production domain in Vercel, redeploy,
              and open <code className="font-mono">/qr</code> on the live site.
            </p>
          </div>
        )}

        <motion.article
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="print-card overflow-hidden box-border w-full rounded-3xl border-[3px] border-teal bg-white shadow-[0_20px_60px_rgba(11,37,69,0.18)]"
        >
          {/* Header */}
          <header className="relative bg-gradient-to-br from-navy via-navy-soft to-teal px-5 pb-12 pt-6 text-center text-white">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" aria-hidden="true" />
            <div className="absolute -left-12 bottom-0 h-32 w-32 rounded-full bg-white/10" aria-hidden="true" />
            <p className="relative inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em]">
              <Bone className="h-3.5 w-3.5" aria-hidden="true" /> {doctor.clinic}
            </p>
            <div className="relative mx-auto mt-5 h-36 w-36 overflow-hidden rounded-full border-[5px] border-white bg-sky shadow-xl ring-4 ring-teal-soft">
              {imgFailed ? (
                <div className="flex h-full w-full items-center justify-center text-navy/40"><UserRound className="h-16 w-16" strokeWidth={1.25} /></div>
              ) : (
                <img src={doctor.photo} alt={`Portrait of ${doctor.name}`} className="h-full w-full object-cover" onError={() => setImgFailed(true)} />
              )}
            </div>
            <h1 className="relative mt-4 text-2xl font-bold tracking-tight sm:text-3xl">{doctor.name}</h1>
            <p className="relative mt-1 text-sm font-medium text-white/90 sm:text-base">{doctor.designation}</p>
          </header>

          {/* QR */}
          <section className="relative -mt-8 px-5 pb-6 text-center">
            <div className="mx-auto box-border w-[min(100%,280px)] rounded-2xl border-[3px] border-teal bg-white p-2 shadow-[0_10px_30px_rgba(11,37,69,0.15)] print:break-inside-avoid">
              {qrSrc ? (
                <img
                  src={qrSrc}
                  alt={`QR code linking to ${siteUrl}`}
                  width={DISPLAY_SIZE}
                  height={DISPLAY_SIZE}
                  className="mx-auto block aspect-square h-auto w-full bg-white object-contain"
                  style={{ imageRendering: 'pixelated' }}
                />
              ) : (
                <div className="aspect-square w-full" aria-hidden="true" />
              )}
            </div>
            <h2 className="mt-5 text-xl font-bold text-navy sm:text-2xl">Scan to Connect with {doctor.name}</h2>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-snug text-navy/70">{doctor.welcome}</p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-sky px-4 py-1.5 text-xs text-navy">
              <Smartphone className="h-4 w-4 text-teal" aria-hidden="true" /> Open your phone camera and point it at the code
            </p>
          </section>

          {/* Footer */}
          <footer className="bg-navy px-5 py-3 text-center text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/90">{doctor.clinic}</p>
          </footer>
        </motion.article>

        <div className="no-print grid gap-2 sm:grid-cols-3">
          <button onClick={download} disabled={blocked} className={`${btn} bg-navy text-white hover:bg-navy-soft`}>
            <Download className="h-5 w-5" aria-hidden="true" /> Download PNG
          </button>
          <button onClick={copy} className={`${btn} border border-line bg-white text-navy hover:bg-sky`}>
            {copied ? <Check className="h-5 w-5 text-teal" aria-hidden="true" /> : <Copy className="h-5 w-5" aria-hidden="true" />}
            {copied ? 'Copied!' : 'Copy Website URL'}
          </button>
          <button onClick={() => window.print()} disabled={blocked} className={`${btn} border border-line bg-white text-navy hover:bg-sky`}>
            <Printer className="h-5 w-5" aria-hidden="true" /> Print (Color)
          </button>
        </div>
        <p className="sr-only" aria-live="polite">{copied ? 'Website URL copied to clipboard' : ''}</p>
      </main>
    </div>
  )
}
