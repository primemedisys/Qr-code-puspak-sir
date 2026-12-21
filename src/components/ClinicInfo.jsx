import { Stethoscope } from 'lucide-react'
import { doctor } from '../config/doctor.js'

export default function ClinicInfo() {
  return (
    <section
      aria-labelledby="clinic-heading"
      className="mt-[1.5vh] flex items-center gap-3 rounded-2xl border border-line bg-sky p-[clamp(8px,1.6vh,20px)] text-left"
    >
      <span className="flex h-[clamp(32px,5vh,48px)] w-[clamp(32px,5vh,48px)] shrink-0 items-center justify-center rounded-xl bg-white text-teal shadow-sm">
        <Stethoscope className="h-5 w-5" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <h2 id="clinic-heading" className="text-[clamp(14px,2.2vh,20px)] font-bold leading-tight text-navy">{doctor.clinic}</h2>
        <p className="text-xs font-semibold text-teal sm:text-sm">{doctor.name}</p>
        <p className="mt-1 line-clamp-2 text-[13px] leading-snug text-navy/70 [@media(max-height:760px)]:hidden">{doctor.welcome}</p>
      </div>
    </section>
  )
}
