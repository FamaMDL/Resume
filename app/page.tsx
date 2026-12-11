import Image from "next/image";
import Navigation from "@/components/navigation";
import SectionHeading from "@/components/section-heading";
import { ArrowUpRight } from "@/components/icons";
import { achievements, certificate, education, experiences, hero, profile, skillGroups } from "@/data/resume";

export default function Home() {
  return <main id="top">
    <Navigation />

    <section className="shell flex min-h-[calc(100svh-4rem)] flex-col justify-between py-16 sm:py-24 lg:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(17rem,.65fr)] lg:gap-16">
        <div className="max-w-4xl">
          <p className="eyebrow mb-7"><span>01</span> Telecommunications & Network Infrastructure</p>
          <h1 className="text-5xl font-semibold leading-[0.98] tracking-[-0.06em] text-primary sm:text-7xl lg:text-[5.25rem]">{hero.headline}</h1>
          <p className="mt-8 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">{hero.subheadline}</p>
          <div className="mt-10 flex flex-wrap gap-3"><a className="rounded-full bg-primary px-5 py-3 text-sm font-medium text-canvas transition-colors hover:bg-white" href="#experience">Explore experience</a><a className="rounded-full border border-line px-5 py-3 text-sm font-medium text-primary transition-colors hover:border-muted" href={`mailto:${profile.email}`}>Contact me</a></div>
        </div>
        <div className="relative mx-auto w-full max-w-[21rem] lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-surface">
            <Image src="/aukarapong-profile.jpg" alt="Aukarapong Jaroensong" fill priority quality={90} sizes="(min-width: 1024px) 28vw, 80vw" className="object-cover object-[50%_20%] brightness-90 saturate-[.82]" />
          </div>
          <p className="mt-3 text-center text-[11px] font-medium uppercase tracking-[0.14em] text-muted">Aukarapong Jaroensong</p>
        </div>
      </div>
      <div className="mt-20 grid gap-4 border-t border-line pt-6 sm:mt-24 sm:grid-cols-3 sm:gap-7">
        {hero.proofPoints.map((point) => <div key={point.label}><p className="text-2xl font-medium tracking-[-0.03em] text-primary sm:text-3xl">{point.value}</p><p className="mt-1 text-sm text-muted">{point.label}</p></div>)}
      </div>
    </section>

    <section id="experience" className="border-t border-line"><div className="shell section"><SectionHeading number="02" eyebrow="Experience" title="Delivering infrastructure where it matters." /><div>{experiences.map((job) => <article key={`${job.company}-${job.role}`} className="grid gap-7 border-t border-line py-9 lg:grid-cols-[minmax(13rem,0.75fr)_minmax(0,1.6fr)] lg:gap-16"><div><p className="font-medium text-primary">{job.company}</p><p className="mt-1 text-sm text-muted">{job.unit}</p><p className="mt-5 text-sm leading-6 text-muted">{job.location}<br />{job.period}</p></div><div><h3 className="text-2xl font-medium tracking-[-0.035em] text-primary">{job.role}</h3><ul className="mt-5 space-y-3 text-sm leading-6 text-muted">{job.bullets.map((item) => <li key={item} className="grid grid-cols-[8px_1fr] gap-3"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-muted" />{item}</li>)}</ul></div></article>)}</div></div></section>

    <section id="education" className="bg-surface"><div className="shell section"><SectionHeading number="03" eyebrow="Education" title="Built on telecommunications engineering." /><div className="grid gap-4 lg:grid-cols-2">{education.map((item) => <article key={item.degree} className="rounded-2xl border border-line bg-canvas p-6 sm:p-8"><p className="text-sm text-muted">{item.period}</p><h3 className="mt-8 text-xl font-medium tracking-[-0.025em] text-primary">{item.degree}</h3><p className="mt-3 text-sm leading-6 text-muted">{item.school}</p><p className="mt-6 border-t border-line pt-5 text-sm text-primary">{item.result}</p>{item.thesis && <p className="mt-3 text-sm leading-6 text-muted">{item.thesis}</p>}</article>)}</div></div></section>

    <section id="skills" className="border-t border-line"><div className="shell section"><SectionHeading number="04" eyebrow="Skills" title="Technical range, practical focus." /><div className="grid md:grid-cols-2 md:gap-x-12">{skillGroups.map((group) => <article key={group.title} className="border-t border-line py-7"><h3 className="text-sm font-medium text-primary">{group.title}</h3><div className="mt-5 flex flex-wrap gap-2">{group.skills.map((skill) => <span className="tag" key={skill}>{skill}</span>)}</div></article>)}</div></div></section>

    <section id="certificates" className="bg-surface"><div className="shell section"><SectionHeading number="05" eyebrow="Certificates & Activities" title="Learning applied beyond the role." /><div className="grid gap-4 lg:grid-cols-[1.08fr_.92fr]"><article className="rounded-2xl border border-line bg-canvas p-7 sm:p-9"><p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">Certificate</p><div className="mt-16"><p className="text-sm text-muted">{certificate.issuer}</p><h3 className="mt-2 text-3xl font-medium tracking-[-0.04em] text-primary">{certificate.title}</h3><p className="mt-4 text-sm text-muted">{certificate.detail}</p></div></article><div className="grid gap-4">{achievements.map((achievement) => <article className="rounded-2xl border border-line p-7" key={achievement.title}><p className="text-sm font-medium leading-6 text-primary">{achievement.title}</p><p className="mt-3 text-sm leading-6 text-muted">{achievement.detail}</p></article>)}</div></div></div></section>

    <section id="contact" className="shell section"><p className="eyebrow mb-7"><span>06</span> Contact</p><h2 className="max-w-4xl text-4xl font-semibold leading-[1.04] tracking-[-0.05em] text-primary sm:text-6xl">Let&apos;s make the next connection count.</h2><a className="mt-10 inline-flex items-center gap-2 text-xl font-medium tracking-[-0.025em] text-primary underline decoration-muted underline-offset-8 transition-colors hover:text-white sm:text-3xl" href={`mailto:${profile.email}`}>{profile.email}<ArrowUpRight className="h-6 w-6" /></a><div className="mt-20 grid gap-7 border-t border-line pt-7 text-sm leading-6 text-muted md:grid-cols-3"><a className="transition-colors hover:text-primary" href={profile.phoneUrl}>{profile.phone}</a><a className="transition-colors hover:text-primary md:col-start-3 md:justify-self-end" href={profile.linkedInUrl} target="_blank" rel="noreferrer">{profile.linkedInLabel}</a></div></section>

    <footer className="border-t border-line px-5 py-7 text-center text-xs text-muted">© {new Date().getFullYear()} {profile.name}</footer>
  </main>;
}
