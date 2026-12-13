import Section from './Section';
import Reveal from './Reveal';
import { experience, education } from '../constants/experience';

function Row({ row, index }) {
  return (
    <Reveal as="li" index={index} className="grid gap-y-1 border-t border-line py-6 md:grid-cols-12 md:gap-x-6">
      <p className={`text-sm tabular-nums md:col-span-2 md:pt-1 ${row.current ? 'text-accent' : 'text-faint'}`}>{row.dates}</p>
      <div className="md:col-span-4">
        <p className="font-medium text-ink">{row.role}</p>
        <p className="text-sm text-teal">
          {row.href ? <a href={row.href} target="_blank" rel="noopener noreferrer" className="link text-teal">{row.org}</a> : row.org}
        </p>
      </div>
      {row.summary ? <p className="mt-2 max-w-[68ch] text-muted md:col-span-6 md:mt-0">{row.summary}</p> : null}
    </Reveal>
  );
}

function Group({ title, rows, className = '' }) {
  return (
    <div className={className}>
      <h3 className="label mb-2">{title}</h3>
      <ol>
        {rows.map((row, i) => <Row key={row.dates + row.role + row.org} row={row} index={i} />)}
      </ol>
    </div>
  );
}

export default function Experience() {
  return (
    <Section id="experience" title="Experience &" em="education" pattern={1}>
      <Group title="Experience" rows={experience} />
      <Group title="Education" rows={education} className="mt-16" />
    </Section>
  );
}
