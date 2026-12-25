import type { Cover } from '../data/types';
import { asset } from '../lib/asset';
import { SAMPLE_HANDS } from '../lib/gestures';
import { usePreferences } from '../preferences/context';
import { CbcCover, FtpSessionCover, PathCover, ScheduleCover } from './DrawnCovers';
import { HandSkeleton } from './HandSkeleton';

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
            <HandSkeleton key={id} landmarks={landmarks} label={ui.gestures[id]} className="h-4/5 w-1/3 min-w-0" />
          ))}
        </div>
      );
    case 'schedule':
      return (
        <div className={frame}>
          <ScheduleCover />
        </div>
      );
    case 'path':
      return (
        <div className={frame}>
          <PathCover />
        </div>
      );
    case 'cbc':
      return (
        <div className={frame}>
          <CbcCover />
        </div>
      );
    case 'ftp-session':
      return (
        <div className={frame}>
          <FtpSessionCover />
        </div>
      );
  }
}
