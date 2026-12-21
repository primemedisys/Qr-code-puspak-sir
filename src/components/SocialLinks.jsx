import { motion } from 'framer-motion'
import SocialButton from './SocialButton.jsx'
import { socialLinks } from '../config/socialLinks.js'
import { doctor } from '../config/doctor.js'

const list = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.6 } },
}

export default function SocialLinks() {
  return (
    <section aria-labelledby="connect-heading" className="mt-[1.5vh]">
      <h2 id="connect-heading" className="text-center text-[clamp(17px,2.8vh,24px)] font-bold text-navy">
        Connect With Us
      </h2>
      <p className="mt-0.5 text-center text-[13px] text-navy/70 [@media(max-height:620px)]:hidden">
        Follow {doctor.name} on social media.
      </p>
      <motion.ul variants={list} initial="hidden" animate="show" className="mt-[1.5vh] flex flex-col gap-[1vh]">
        {socialLinks.map((link) => (
          <SocialButton key={link.id} link={link} />
        ))}
      </motion.ul>
    </section>
  )
}
