import { useState } from 'react'
import { motion } from 'framer-motion'
import { Bone, UserRound, Globe } from 'lucide-react'
import { doctor } from '../config/doctor.js'

export default function DoctorProfile() {
  const [imgFailed, setImgFailed] = useState(false)

  return (
    <section aria-labelledby="doctor-name" className="flex flex-col items-center text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="relative"
      >
        <div className="h-[clamp(80px,19vh,176px)] w-[clamp(80px,19vh,176px)] overflow-hidden rounded-full border-4 border-white bg-sky shadow-[0_8px_30px_rgba(11,37,69,0.15)] ring-2 ring-line">
          {imgFailed ? (
            <div className="flex h-full w-full items-center justify-center text-navy/40" role="img" aria-label="Photo placeholder">
              <UserRound className="h-20 w-20" strokeWidth={1.25} />
            </div>
          ) : (
            <img
              src={doctor.photo}
              alt={`Portrait of ${doctor.name}`}
              className="h-full w-full object-cover"
              width="192"
              height="192"
              fetchpriority="high"
              onError={() => setImgFailed(true)}
            />
          )}
        </div>
        <span className="absolute -bottom-1 -right-1 flex h-[clamp(28px,4.5vh,44px)] w-[clamp(28px,4.5vh,44px)] items-center justify-center rounded-full border-4 border-white bg-teal text-white shadow-md">
          <Bone className="h-5 w-5" aria-hidden="true" />
        </span>
      </motion.div>

      <motion.h1
        id="doctor-name"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="mt-[2vh] text-[clamp(22px,4vh,40px)] font-bold leading-tight tracking-tight text-navy"
      >
        {doctor.name}
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="mt-0.5 text-[clamp(13px,2.2vh,18px)] font-semibold text-teal"
      >
        {doctor.designation}
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="mt-[1.2vh] flex items-center gap-2"
      >
        <span className="inline-flex items-center rounded-full border border-line bg-sky px-4 py-1 text-[13px] font-medium text-navy">
          {doctor.clinic}
        </span>
        {doctor.website && (
          <a
            href={doctor.website}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${doctor.clinic} website (opens in a new tab)`}
            className="inline-flex items-center gap-1 rounded-full bg-teal px-3 py-1 text-xs font-semibold text-white transition hover:bg-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
          >
            <Globe className="h-3.5 w-3.5" aria-hidden="true" /> Website
          </a>
        )}
      </motion.div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="mt-[1.5vh] line-clamp-3 max-w-sm text-sm leading-snug text-navy/70 [@media(max-height:700px)]:hidden"
      >
        {doctor.intro}
      </motion.p>
    </section>
  )
}
