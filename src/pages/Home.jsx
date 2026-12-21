import DoctorProfile from '../components/DoctorProfile.jsx'
import SocialLinks from '../components/SocialLinks.jsx'
import Footer from '../components/Footer.jsx'

export default function Home() {
  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-white">
      <div className="h-1.5 w-full shrink-0 bg-gradient-to-r from-navy via-navy-soft to-teal" aria-hidden="true" />
      <main className="mx-auto flex min-h-0 w-full max-w-md flex-1 flex-col justify-evenly px-5 py-[1.5vh] sm:max-w-lg">
        <DoctorProfile />
        <SocialLinks />
      </main>
      <Footer />
    </div>
  )
}
