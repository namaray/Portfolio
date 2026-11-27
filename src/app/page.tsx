import ProfileCard from '@/components/Scholar/ProfileCard'
import SectionTabs from '@/components/Scholar/SectionTabs'
import { Awards, Contact, Experience, Overview, Projects, Research, Teaching } from '@/components/Scholar/Sections'
import { profile } from '@/appData/academic'

export default function Home() {
  return (
    <div className="bg-sc-bg text-sc-ink min-h-screen">
      <div className="mx-auto max-w-[1160px] px-5 md:px-7 py-6 md:py-10 grid lg:grid-cols-[300px_minmax(0,1fr)] gap-8 lg:gap-12">
        <ProfileCard />
        <main>
          <SectionTabs />
          <Overview />
          <Research />
          <Teaching />
          <Projects />
          <Experience />
          <Awards />
          <Contact />
          <footer className="mt-14 pt-6 border-t border-sc-line text-xs text-sc-soft">
            © {new Date().getFullYear()} {profile.name}
          </footer>
        </main>
      </div>
    </div>
  )
}
