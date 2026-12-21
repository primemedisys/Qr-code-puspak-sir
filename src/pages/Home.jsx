import DoctorProfile from '../components/DoctorProfile.jsx'
import SocialLinks from '../components/SocialLinks.jsx'
import Footer from '../components/Footer.jsx'

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col bg-white md:h-dvh md:min-h-0 md:overflow-hidden">
      <div className="h-1.5 w-full shrink-0 bg-gradient-to-r from-navy via-navy-soft to-teal" aria-hidden="true" />
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-evenly gap-6 px-5 py-6 sm:max-w-lg md:min-h-0 md:gap-0 md:py-[1.5vh]">
        <DoctorProfile />
        <SocialLinks />
      </main>
      <Footer />
    </div>
  )
}
