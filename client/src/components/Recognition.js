import Section from './Section';
import Reveal from './Reveal';
import { publication, awards, certifications, earlierRecognition } from '../constants/achievements';

function RowLink({ href, label, title }) {
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className="link">
      {label}<span className="sr-only">, {title}</span>
    </a>
  ) : null;
}

function Row({ row, index }) {
  return (
    <Reveal as="li" index={index} className="grid gap-y-0.5 border-t border-line py-2.5 md:grid-cols-12 md:gap-x-6">
      <p className="hidden text-sm tabular-nums text-faint md:col-span-1 md:block md:pt-0.5">{row.year}</p>
      <p className="font-medium text-ink md:col-span-5">
        <span className="mr-2 text-sm font-normal tabular-nums text-faint md:hidden">{row.year}</span>
        {row.win ? <><span className="text-win">{row.win}</span>{row.title.slice(row.win.length)}</> : row.title}
      </p>
      <p className="text-sm text-muted md:col-span-4 md:pt-0.5">
        {row.detail}
        {row.href ? <span className="md:hidden">{' · '}<RowLink href={row.href} label={row.linkLabel} title={row.title} /></span> : null}
      </p>
      {row.href ? (
        <p className="hidden text-sm md:col-span-2 md:block md:text-right">
          <RowLink href={row.href} label={row.linkLabel} title={row.title} />
        </p>
      ) : (
        <span aria-hidden="true" className="hidden md:col-span-2 md:block" />
      )}
    </Reveal>
  );
}

function Group({ title, rows, className = '' }) {
  return (
    <div className={className}>
      <h3 className="label mb-2">{title}</h3>
      <ol>
        {rows.map((row, i) => <Row key={row.year + row.title} row={row} index={i} />)}
      </ol>
    </div>
  );
}

function CompactGroup({ title, rows }) {
  return (
    <div>
      <h3 className="label mb-2">{title}</h3>
      <ol>
        {rows.map((row, i) => (
          <Reveal as="li" index={i} key={row.year + row.title} className="border-t border-line py-1.5 text-sm first:border-t-0 md:grid md:py-2 md:grid-cols-[3rem_1fr] md:gap-x-3">
            <span className="mr-2 tabular-nums text-faint md:mr-0">{row.year}</span>
            <p className="inline md:block">
              <span className="text-ink">{row.title}</span>
              <span className="text-muted"> · {row.detail}</span>
              {row.href ? <>{' · '}<RowLink href={row.href} label={row.linkLabel} title={row.title} /></> : null}
            </p>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}

export default function Recognition() {
  const p = publication;
  return (
    <Section id="recognition" title="Awards &" em="recognition" emClass="text-win" pattern={3}>
      <div>
        <h3 className="label mb-2">Publication</h3>
        <Reveal className="grid gap-y-3 border-t border-line py-5 md:grid-cols-12 md:gap-x-6 md:py-6">
          <p className="hidden text-sm tabular-nums text-faint md:col-span-1 md:block md:pt-1">{p.year}</p>
          <div className="min-w-0 md:col-span-9">
            <p className="text-base text-ink md:text-xl">
              <span className="mr-2 text-sm tabular-nums text-faint md:hidden">{p.year}</span>
              &quot;{p.title}&quot;
            </p>
            <p className="mt-3 text-sm text-muted">
              {p.authorsBefore}<strong className="font-semibold text-ink">{p.author}</strong>{p.authorsAfter}. {p.venue}{' '}
              <span className="text-win">{p.award}</span>
            </p>
          </div>
          <p className="text-sm md:col-span-2 md:pt-1 md:text-right">
            <RowLink href={p.href} label={p.linkLabel} title="ICCBE 2025 paper" />
          </p>
        </Reveal>
      </div>
      <Group title="Awards and competitions" rows={awards} className="mt-10 md:mt-12" />
      <div className="mt-10 grid gap-y-10 md:mt-12 md:grid-cols-2 md:gap-x-12">
        <CompactGroup title="Certifications" rows={certifications} />
        <CompactGroup title="Earlier competitions and recognition" rows={earlierRecognition} />
      </div>
    </Section>
  );
}
