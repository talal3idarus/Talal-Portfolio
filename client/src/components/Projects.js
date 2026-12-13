import Section from './Section';
import Reveal from './Reveal';
import { projects } from '../constants/projects';

const featured = projects.filter((p) => p.featured);
const more = projects.filter((p) => !p.featured);

export default function Projects() {
  return (
    <Section id="work" title="Selected" em="work">
      <ol>
        {featured.map((p, i) => (
          <Reveal as="li" index={i} from={i % 2 === 0 ? 'left' : 'right'} key={p.id} id={`project-${p.id}`} className="scroll-mt-28 grid grid-cols-[1fr_auto] gap-x-6 gap-y-3 border-t border-line py-6 md:grid-cols-12 md:py-9">
            <span aria-hidden="true" className="order-1 text-sm tabular-nums text-faint md:col-span-1 md:pt-2">
              {String(i + 1).padStart(2, '0')}
            </span>

            <div className="order-2 flex h-12 items-start justify-end md:order-3 md:col-span-3 md:h-24">
              {p.image ? (
                <img src={p.image} alt={p.imageAlt} loading="lazy" className={`h-12 w-12 rounded-md md:h-24 md:w-24 ${p.imageFull ? 'object-cover' : 'bg-white object-contain p-2 md:p-4'}`} />
              ) : (
                <span aria-hidden="true" className="flex h-12 w-12 items-center justify-center rounded-md border border-line font-serif text-2xl italic text-faint md:h-24 md:w-24 md:text-5xl">
                  {p.mark || p.title.charAt(0)}
                </span>
              )}
            </div>

            <div className="order-3 col-span-2 min-w-0 md:order-2 md:col-span-8">
              <h3 className="break-words text-2xl font-medium tracking-tight text-ink md:text-4xl">{p.title}</h3>
              {p.tagline ? <p className="mt-2 text-sm text-faint">{p.tagline}</p> : null}
              <p className="mt-3 max-w-[56ch] text-lg text-muted">{p.outcome}</p>
              {p.note ? (
                <p className="mt-2 max-w-[56ch] text-sm text-ink">
                  {p.win ? <><span className="font-medium text-win">{p.win}</span>{p.note.slice(p.win.length)}</> : p.note}
                </p>
              ) : null}
              {p.stack && p.stack.length ? <p className="mt-4 text-sm text-teal">{p.stack.join(' · ')}</p> : null}
              {p.credits && p.credits.length ? <p className="mt-1 text-sm text-faint">With {p.credits.join(', ')}</p> : null}

              {p.links && p.links.length ? (
                <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                  {p.links.map((l) => (
                    <li key={l.label}>
                      <a href={l.href} target="_blank" rel="noopener noreferrer" className="link text-sm">
                        {l.label}<span className="sr-only">, {p.title}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </Reveal>
        ))}
      </ol>

      <h3 className="label mb-2 mt-16">More work</h3>
      <ul>
        {more.map((p, i) => (
          <Reveal as="li" index={i} key={p.id} id={`project-${p.id}`} className="scroll-mt-28 flex items-start gap-4 border-t border-line py-4">
            {p.image ? (
              <img src={p.image} alt={p.imageAlt} loading="lazy" className={`h-8 w-8 shrink-0 rounded ${p.imageFull ? 'object-cover' : 'bg-white object-contain p-1'}`} />
            ) : (
              <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-line font-serif text-lg italic text-faint">
                {p.mark || p.title.charAt(0)}
              </span>
            )}
            <div className="min-w-0 flex-1">
            <div className="md:flex md:items-baseline md:gap-x-4">
              <div className="flex flex-wrap items-baseline gap-x-3">
                <h4 className="font-medium text-ink">{p.title}</h4>
                {p.win ? <span className="text-sm font-medium text-win">{p.win}</span> : null}
              </div>
              <div className="flex min-w-0 items-baseline gap-x-4 md:flex-1">
                <p className="min-w-0 flex-1 truncate text-sm text-faint">{p.tagline}</p>
                {p.links && p.links.length ? (
                  <ul className="flex shrink-0 gap-x-4">
                    {p.links.map((l) => (
                      <li key={l.label}>
                        <a href={l.href} target="_blank" rel="noopener noreferrer" className="link text-sm">
                          {l.label}<span className="sr-only">, {p.title}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </div>
            {p.outcome ? <p className="mt-2 max-w-[72ch] text-sm text-muted">{p.outcome}</p> : null}
            {p.note ? <p className="mt-1 text-xs text-faint">{p.note}</p> : null}
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
