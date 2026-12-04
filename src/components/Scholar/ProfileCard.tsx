import Image from 'next/image'
import { profile, research } from '@/appData/academic'

// Stays in view on wide screens so the contact button and key facts are always one glance away
export default function ProfileCard() {
  return (
    <aside className="lg:sticky lg:top-6 self-start bg-sc-card border border-sc-line rounded-xl overflow-hidden">
      <div className="h-2 bg-sc-accent" />
      <div className="p-5 lg:p-6">
        <div className="flex lg:block items-center gap-4">
          <Image
            src={profile.photo}
            alt={profile.name}
            width={480}
            height={480}
            priority
            className="w-24 h-24 sm:w-28 sm:h-28 lg:w-full lg:h-auto aspect-square object-cover rounded-lg shrink-0"
          />
          <div>
            <h1 className="font-garamond text-[26px] leading-[1.15] font-semibold lg:mt-4">{profile.name}</h1>
            <p className="text-sm text-sc-soft mt-1">{profile.role}</p>
          </div>
        </div>

        <p className="mt-4 text-[14.5px] leading-relaxed">{profile.about}</p>

        <dl className="mt-5 border-t border-sc-line text-sm">
          {[...profile.facts, { label: 'Research', value: `${research.length} papers in progress` }].map((f: { label: string; value: string; detail?: string }) => (
            <div key={f.label} className="flex justify-between gap-4 py-2 border-b border-sc-line">
              <dt className="text-sc-soft">{f.label}</dt>
              <dd className="text-right">
                {f.value}
                {f.detail && <span className="block text-sc-soft">{f.detail}</span>}
              </dd>
            </div>
          ))}
        </dl>

        <a
          href={`mailto:${profile.email}`}
          className="mt-5 block text-center bg-sc-accent hover:bg-sc-accent-dark text-white rounded-md py-2.5 text-sm font-semibold transition-colors"
        >
          Email me
        </a>
        <div className="mt-3.5 flex justify-center gap-4 text-sm text-sc-accent">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:underline underline-offset-4">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:underline underline-offset-4">LinkedIn</a>
        </div>
      </div>
    </aside>
  )
}
