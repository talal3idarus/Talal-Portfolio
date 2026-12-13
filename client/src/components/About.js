import Section from './Section';
import Reveal from './Reveal';
import { facts } from '../constants/socials';
import { skills } from '../constants/skills';

export default function About() {
  return (
    <Section id="about" title="About &" em="skills" pattern={2}>
      <Reveal className="grid gap-12 md:grid-cols-12 md:gap-6">
        <div className="max-w-[62ch] space-y-6 text-lg text-muted md:col-span-7">
          <p>
            I&apos;m a full-stack software engineer in Muscat, building production web and mobile products for the
            Omani market. At <span className="text-teal">Darrbak</span> I ship features end to end, from{' '}
            <span className="text-teal">React/TypeScript</span> interfaces to <span className="text-teal">Node.js</span> APIs and
            the database schemas behind them, and I work on the data layer of the Experience platform and the company&apos;s
            deployment pipelines.
          </p>
          <p>
            I studied Software Engineering at the <span className="text-teal">University of Technology and Applied Sciences</span> and
            co-authored an IEEE ICCBE 2025 paper on AI-driven clustering for automated code evaluation, which won{' '}
            <span className="text-win">Best Conference Paper</span>. I also build at hackathons, with{' '}
            <span className="text-win">four wins</span> so far in health, logistics and productivity.
          </p>
        </div>
        <dl className="space-y-5 md:col-span-4 md:col-start-9">
          {facts.map((f) => (
            <div key={f.label}>
              <dt className="label">{f.label}</dt>
              <dd className="mt-1 text-ink">{f.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <h3 className="label mb-2 mt-16">Skills</h3>
      <dl className="grid gap-x-10 gap-y-8 border-t border-line pt-6 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s, i) => (
          <Reveal key={s.group} index={i}>
            <dt className="text-sm text-teal">{s.group}</dt>
            <dd className="mt-2 text-ink">{s.items.join(', ')}</dd>
          </Reveal>
        ))}
      </dl>
    </Section>
  );
}
