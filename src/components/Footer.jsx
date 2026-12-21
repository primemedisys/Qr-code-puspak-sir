import { doctor } from '../config/doctor.js'

export default function Footer() {
  return (
    <footer className="shrink-0 border-t border-line py-[1vh] text-center text-[11px] text-navy/50">
      © {new Date().getFullYear()} {doctor.clinic} · {doctor.name}
    </footer>
  )
}
