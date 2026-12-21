import { useEffect, useMemo, useRef, useState } from 'react'
import QRCode from 'qrcode'
import { motion } from 'framer-motion'
import { Download, Copy, Printer, Check, TriangleAlert, ArrowLeft } from 'lucide-react'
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
  const canvasRef = useRef(null)
  const [copied, setCopied] = useState(false)

  // Always points to the homepage "/", never /qr.
  const siteUrl = useMemo(() => {
    const base = (import.meta.env.VITE_PUBLIC_SITE_URL || window.location.origin).trim().replace(/\/+$/, '')
    return `${base}/`
  }, [])
  const blocked = isDevUrl(siteUrl)

  useEffect(() => {
    if (!canvasRef.current) return
    QRCode.toCanvas(canvasRef.current, siteUrl, { ...QR_OPTIONS, width: DISPLAY_SIZE }).catch(console.error)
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
    'inline-flex min-h-[clamp(40px,6vh,48px)] items-center justify-center gap-2 rounded-xl px-5 text-[15px] font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal disabled:cursor-not-allowed disabled:opacity-40'

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-white print:h-auto print:overflow-visible">
      <div className="h-1.5 w-full bg-gradient-to-r from-navy via-navy-soft to-teal no-print shrink-0" aria-hidden="true" />
      <main className="mx-auto flex min-h-0 w-full max-w-2xl flex-1 flex-col justify-evenly px-5 py-[1.5vh]">
        <Link to="/" className="no-print inline-flex items-center gap-1.5 text-sm font-medium text-navy/60 hover:text-teal">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to profile
        </Link>

        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-center">
          <h1 className="text-[clamp(22px,4vh,36px)] font-bold tracking-tight text-navy">Your Official QR Code</h1>
          <p className="mt-1 text-[clamp(13px,2vh,16px)] text-navy/70">Scan to Connect with {doctor.name}</p>
        </motion.div>

        {blocked && (
          <div role="alert" className="no-print mt-6 flex gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
            <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <p>
              This QR points to a local/development address (<strong>{siteUrl}</strong>), so it would not work for patients. Download and
              print are disabled. Set <code className="font-mono">VITE_PUBLIC_SITE_URL</code> to your production domain in Vercel, redeploy,
              and open <code className="font-mono">/qr</code> on the live site.
            </p>
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="mx-auto aspect-square w-[min(100%,42vh)] rounded-3xl border border-line bg-white p-3 shadow-[0_10px_40px_rgba(11,37,69,0.10)]"
        >
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={`QR code linking to ${siteUrl}`}
            className="block h-full w-full"
            style={{ imageRendering: 'pixelated' }}
          />
        </motion.div>

        <p className="break-all text-center font-mono text-xs text-navy/60">{siteUrl}</p>
        <p className="text-center text-sm font-semibold text-teal">{doctor.clinic}</p>

        <div className="no-print grid gap-2 sm:grid-cols-3">
          <button onClick={download} disabled={blocked} className={`${btn} bg-navy text-white hover:bg-navy-soft`}>
            <Download className="h-5 w-5" aria-hidden="true" /> Download QR Code as PNG
          </button>
          <button onClick={copy} className={`${btn} border border-line bg-white text-navy hover:bg-sky`}>
            {copied ? <Check className="h-5 w-5 text-teal" aria-hidden="true" /> : <Copy className="h-5 w-5" aria-hidden="true" />}
            {copied ? 'Copied!' : 'Copy Website URL'}
          </button>
          <button onClick={() => window.print()} disabled={blocked} className={`${btn} border border-line bg-white text-navy hover:bg-sky`}>
            <Printer className="h-5 w-5" aria-hidden="true" /> Print QR Code
          </button>
        </div>
        <p className="sr-only" aria-live="polite">{copied ? 'Website URL copied to clipboard' : ''}</p>
      </main>
    </div>
  )
}
