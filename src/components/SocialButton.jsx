import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { icons } from './BrandIcons.jsx'

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
}

// Brand colour for the icon tile; the rest of the button stays neutral.
const brand = {
  instagram: 'bg-gradient-to-tr from-[#feda75] via-[#d62976] to-[#4f5bd5]',
  facebook: 'bg-[#1877f2]',
  youtube: 'bg-[#ff0000]',
  whatsapp: 'bg-[#25d366]',
  x: 'bg-black',
  google: 'bg-gradient-to-br from-[#4285f4] via-[#ea4335] to-[#fbbc05]',
}

export default function SocialButton({ link }) {
  const Icon = icons[link.id]
  return (
    <motion.li variants={item}>
      <motion.a
        href={link.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${link.label} (opens in a new tab)`}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        className="group flex min-h-[clamp(44px,8.5vh,68px)] w-full items-center gap-4 rounded-2xl border border-line bg-white px-4 py-1.5 shadow-[0_2px_10px_rgba(11,37,69,0.06)] transition-shadow hover:shadow-[0_8px_24px_rgba(11,37,69,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
      >
        <span className={`flex h-[clamp(30px,5vh,44px)] w-[clamp(30px,5vh,44px)] shrink-0 items-center justify-center rounded-xl text-white ${brand[link.id]}`}>
          <Icon className="h-[60%] w-[60%]" />
        </span>
        <span className="min-w-0 flex-1 text-left">
          <span className="block text-[clamp(14px,2.1vh,16px)] font-semibold leading-tight text-navy">{link.label}</span>
          <span className="block truncate text-[13px] leading-tight text-navy/60">{link.handle}</span>
        </span>
        <ArrowUpRight className="h-5 w-5 shrink-0 text-navy/30 transition-colors group-hover:text-teal" aria-hidden="true" />
      </motion.a>
    </motion.li>
  )
}
