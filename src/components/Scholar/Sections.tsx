import Image from 'next/image'
import {
  awards,
  featuredProjects,
  interests,
  methods,
  moreProjects,
  news,
  profile,
  research,
  studyGuides,
  studyGuidesHub,
  timeline,
  type Paper,
} from '@/appData/academic'

function SectionHeading({ id, title, note }: { id: string; title: string; note?: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 mt-14 mb-5">
      <h2 id={`${id}-heading`} className="text-[13px] font-semibold tracking-[0.12em] uppercase text-sc-ox">
        {title}
      </h2>
      {note && <span className="text-sm text-sc-soft">{note}</span>}
    </div>
  )
}

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  const external = href.startsWith('http')
  return (
    <a
      href={href}
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      className="text-sc-ox underline decoration-sc-ox/30 underline-offset-4 hover:decoration-sc-ox"
    >
      {children}
    </a>
  )
}

export function Overview() {
  return (
    <section id="overview" aria-labelledby="overview-heading" className="scroll-mt-16">
      <h2 id="overview-heading" className="sr-only">Overview</h2>
      <p className="font-garamond text-[27px] md:text-[30px] leading-[1.3] font-medium mt-9">
        I design <em className="text-sc-ox">assistive technology</em> with the people who use it, and research how AI
        systems see, read and edit the world.
      </p>
      <p className="text-sc-soft mt-4 max-w-[46rem]">
        I am a Computer Science and Engineering graduate working across human-computer interaction and AI. I build
        assistive systems for blind and low-vision people and test them through focus groups and usability studies, and I
        research multimodal learning, computer vision and code transformers. I am seeking a lecturer position, to bring
        this research into teaching.
      </p>
      <ul className="flex flex-wrap gap-2 mt-5" aria-label="Research interests">
        {interests.map((i) => (
          <li key={i} className="text-[13px] bg-sc-chip text-sc-ink rounded-full px-3 py-1">
            {i}
          </li>
        ))}
      </ul>

      <SectionHeading id="news" title="News" />
      <ul className="divide-y divide-sc-line border-y border-sc-line">
        {news.map((n) => (
          <li key={n.text} className="grid sm:grid-cols-[96px_1fr] gap-1 sm:gap-4 py-3 text-[15px]">
            <time className="text-sc-ox font-semibold text-sm sm:text-[15px]">{n.when}</time>
            <span>{n.text}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

function StatusTag({ status }: { status: Paper['status'] }) {
  const review = status === 'Under review'
  return (
    <span
      className={`inline-block align-[3px] ml-2 text-[11.5px] font-semibold rounded px-2 py-0.5 whitespace-nowrap ${
        review ? 'bg-sc-ox-tint text-sc-ox' : 'bg-sc-chip text-sc-soft'
      }`}
    >
      {status}
    </span>
  )
}

export function Research() {
  return (
    <section id="research" aria-labelledby="research-heading" className="scroll-mt-16">
      <SectionHeading id="research" title="Research" note={`${research.length} papers · 1 under review`} />
      <ol className="border-t border-sc-line">
        {research.map((p, i) => (
          <li key={p.title} className="grid grid-cols-[34px_1fr] gap-1 py-5 border-b border-sc-line">
            <span className="font-garamond text-[17px] text-sc-soft">[{i + 1}]</span>
            <div>
              <h3 className="font-garamond text-[19px] leading-snug font-semibold">
                {p.title}
                <StatusTag status={p.status} />
              </h3>
              {p.venue && <p className="text-[13.5px] text-sc-soft mt-0.5">{p.venue}</p>}
              <p className="text-[15px] mt-2.5">{p.summary}</p>
              {p.finding && <p className="text-[15px] mt-2 text-sc-soft">{p.finding}</p>}
              <p className="text-[14.5px] mt-2.5">
                <span className="font-semibold">My role: </span>
                {p.role}
              </p>
              <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13.5px] text-sc-soft mt-2">
                {p.supervision && <span>{p.supervision}</span>}
                <span className="text-sc-ox">{p.area}</span>
                {p.links?.map((l) => (
                  <ExternalLink key={l.href} href={l.href}>
                    {l.label}
                  </ExternalLink>
                ))}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function Teaching() {
  return (
    <section id="teaching" aria-labelledby="teaching-heading" className="scroll-mt-16">
      <SectionHeading id="teaching" title="Teaching materials" note={`${studyGuides.length} open study guides`} />
      <p className="text-[15px] text-sc-soft max-w-[46rem] mb-5">
        I write open study guides for courses I have studied, across computer science, mathematics and physics, pairing
        explanations with worked examples. Several include interactive demos. All of them are linked from{' '}
        <ExternalLink href={studyGuidesHub}>one study notes page</ExternalLink>.
      </p>
      <ul className="grid sm:grid-cols-2 gap-3">
        {studyGuides.map((g) => (
          <li key={g.code}>
            <a
              href={g.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group block h-full bg-sc-card border border-sc-line rounded-lg px-4 py-3.5 hover:border-sc-ox transition-colors"
            >
              <span className="text-xs font-semibold tracking-wide text-sc-ox">{g.code}</span>
              <span className="block font-garamond text-[18px] font-semibold leading-snug group-hover:text-sc-ox">
                {g.title}
              </span>
              <span className="block text-[13.5px] text-sc-soft mt-0.5">{g.topics}</span>
            </a>
          </li>
        ))}
        <li className="bg-sc-ox-tint border border-sc-ox/20 rounded-lg px-4 py-3.5">
          <span className="text-xs font-semibold tracking-wide text-sc-ox">In progress</span>
          <span className="block font-garamond text-[18px] font-semibold leading-snug">
            Interactive statistics simulations
          </span>
          <span className="block text-[13.5px] text-sc-soft mt-0.5">
            Browser-based visuals for teaching basic statistics, such as the mean as a balance point.
          </span>
        </li>
      </ul>
    </section>
  )
}

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="scroll-mt-16">
      <SectionHeading id="projects" title="Projects" />
      <ul className="grid sm:grid-cols-2 gap-4">
        {featuredProjects.map((p) => (
          <li key={p.title} className="bg-sc-card border border-sc-line rounded-lg overflow-hidden">
            {p.image && (
              <div className="relative aspect-[16/10] bg-sc-chip">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 400px"
                  className="object-cover"
                  style={p.imagePosition ? { objectPosition: p.imagePosition } : undefined}
                />
              </div>
            )}
            <div className="px-4 py-3.5">
              <p className="text-xs font-semibold tracking-wide text-sc-ox">{p.kind}</p>
              <h3 className="font-garamond text-[19px] font-semibold leading-snug">{p.title}</h3>
              <p className="text-[14px] text-sc-soft mt-1">{p.text}</p>
              {p.links && (
                <p className="flex gap-4 text-[13.5px] mt-2">
                  {p.links.map((l) => (
                    <ExternalLink key={l.href} href={l.href}>
                      {l.label}
                    </ExternalLink>
                  ))}
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>

      <h3 className="font-garamond text-[20px] font-semibold mt-9 mb-2">More projects</h3>
      <ul className="divide-y divide-sc-line border-y border-sc-line">
        {moreProjects.map((p) => (
          <li key={p.title} className="grid sm:grid-cols-[180px_1fr] gap-1 sm:gap-5 py-3.5">
            <div>
              <p className="font-semibold text-[15px]">{p.title}</p>
              <p className="text-xs text-sc-soft">{p.kind}</p>
            </div>
            <p className="text-[14.5px] text-sc-soft">
              {p.text}{' '}
              {p.links?.map((l) => (
                <ExternalLink key={l.href} href={l.href}>
                  {l.label}
                </ExternalLink>
              ))}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="scroll-mt-16">
      <SectionHeading id="experience" title="Experience and education" />
      <ol className="border-t border-sc-line">
        {timeline.map((t) => (
          <li key={t.title} className="grid sm:grid-cols-[140px_1fr] gap-1 sm:gap-5 py-4 border-b border-sc-line">
            <div>
              <p className="text-sm font-semibold text-sc-ox">{t.when}</p>
              <p className="text-xs text-sc-soft">{t.kind}</p>
            </div>
            <div>
              <h3 className="font-garamond text-[19px] font-semibold leading-snug">{t.title}</h3>
              <p className="text-sm text-sc-soft">{t.place}</p>
              <p className="text-[14.5px] mt-1.5">{t.detail}</p>
            </div>
          </li>
        ))}
      </ol>

      <h3 className="font-garamond text-[20px] font-semibold mt-9 mb-2">Methods and tools</h3>
      <dl className="border-t border-sc-line text-[14.5px]">
        {methods.map((m) => (
          <div key={m.area} className="grid sm:grid-cols-[170px_1fr] gap-1 sm:gap-5 py-2.5 border-b border-sc-line">
            <dt className="font-semibold">{m.area}</dt>
            <dd className="text-sc-soft">{m.items}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export function Awards() {
  return (
    <section id="awards" aria-labelledby="awards-heading" className="scroll-mt-16">
      <SectionHeading id="awards" title="Awards and funding" />
      <ul className="grid sm:grid-cols-2 gap-x-8 border-t border-sc-line">
        {awards.map((a) => (
          <li key={a.title + a.where} className="py-3 border-b border-sc-line">
            <p className="font-semibold text-[15px]">{a.title}</p>
            <p className="text-[13.5px] text-sc-soft">{a.where}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-16">
      <SectionHeading id="contact" title="Contact" />
      <div className="bg-sc-card border border-sc-line rounded-xl p-6 md:p-7">
        <p className="font-garamond text-[24px] leading-snug font-medium">
          I would be glad to hear about lecturer positions and research collaborations.
        </p>
        <div className="flex flex-wrap items-center gap-3 mt-5">
          <a
            href={`mailto:${profile.email}`}
            className="bg-sc-ox hover:bg-sc-ox-dark text-white rounded-md px-4 py-2.5 text-sm font-semibold transition-colors"
          >
            {profile.email}
          </a>
          <a
            href={profile.cv}
            download
            className="border border-sc-ox text-sc-ox rounded-md px-4 py-2.5 text-sm font-semibold hover:bg-sc-ox-tint transition-colors"
          >
            Download CV
          </a>
        </div>
        <p className="text-sm text-sc-soft mt-5">
          Dhaka, Bangladesh · <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink> ·{' '}
          <ExternalLink href={profile.github}>GitHub</ExternalLink> · References available on request.
        </p>
      </div>
    </section>
  )
}
