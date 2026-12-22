import type { Cover } from '../data/types';
import { asset } from '../lib/asset';
import { SAMPLE_HANDS } from '../lib/gestures';
import { usePreferences } from '../preferences/context';
import { HandSkeleton } from './HandSkeleton';

// Excerpt of the real report the C++ tool writes for its sample input.
const REPORT = `PROGRAM: entrada.html

STRUCTURE:
HTML: True
HEAD: True
BODY: True
DOCTYPE: HTML5

ATTRIBUTES:
[Line 12] a
href = "https://campusvirtual.ull.es"
class = "enlace"

[Line 18] img
src = "regex.png"
alt = "Expresiones regulares"
width = "400"`;

const frame = 'aspect-[16/10] w-full overflow-hidden bg-raised';

export function ProjectCover({ cover }: { cover: Cover }) {
  const { ui, t } = usePreferences();

  switch (cover.kind) {
    case 'image':
      return (
        <div className={frame}>
          <img
            src={asset(cover.src)}
            alt={t(cover.alt)}
            width={1280}
            height={800}
            loading="lazy"
            className="size-full object-cover object-top"
          />
        </div>
      );
    case 'hand':
      return (
        <div className={`${frame} flex items-center justify-evenly p-5`}>
          {SAMPLE_HANDS.slice(1).map(({ id, landmarks }) => (
            <HandSkeleton key={id} landmarks={landmarks} label={ui.hand.gestures[id]} className="h-4/5 w-1/3 min-w-0" />
          ))}
        </div>
      );
    case 'html-report':
      return (
        <div className={`${frame} px-6 pt-6`}>
          <pre className="h-full overflow-hidden rounded-t-lg border border-b-0 border-line bg-bg p-4 font-mono text-[0.7rem] leading-relaxed text-muted sm:text-xs">
            {REPORT}
          </pre>
        </div>
      );
  }
}
