import { X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import type { FeaturedProject } from '../data/types';
import { asset } from '../lib/asset';
import { usePreferences } from '../preferences/context';
import { ProjectCover } from './ProjectCover';
import { ProjectLinks } from './ProjectLinks';
import { Tags } from './ui';

interface ProjectDrawerProps {
  project: FeaturedProject;
  onClose: () => void;
}

/** Native modal dialog: the browser handles focus trapping, Escape and focus return. */
export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  const { ui, t } = usePreferences();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(event) => {
        // The content fills the dialog, so a click on the dialog itself is on the backdrop.
        if (event.target === event.currentTarget) close();
      }}
      aria-labelledby="drawer-title"
      className="drawer fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-2xl overflow-y-auto overscroll-contain border-l border-line bg-bg text-ink"
    >
      <div className="min-h-full">
        <div className="sticky top-0 z-10 flex h-16 items-center justify-between gap-4 border-b border-line bg-bg px-5 sm:px-8">
          <p className="text-sm text-muted">
            {ui.origin[project.origin]}, <span className="font-mono">{project.year}</span>
          </p>
          <button
            type="button"
            onClick={close}
            aria-label={ui.close}
            className="-mr-2 inline-flex size-11 items-center justify-center rounded-lg text-muted hover:bg-raised hover:text-ink"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-9 px-5 py-8 sm:px-8">
          <div>
            <h2 id="drawer-title" className="text-3xl font-semibold sm:text-4xl">
              {t(project.title)}
            </h2>
            <p className="mt-4 text-lg text-muted">{t(project.overview)}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ProjectLinks project={project} />
            </div>
          </div>

          <figure>
            <div className="overflow-hidden rounded-lg border border-line">
              <ProjectCover cover={project.cover} />
            </div>
            {project.cover.kind === 'image' && (
              <figcaption className="mt-2 text-sm text-muted">{t(project.cover.alt)}</figcaption>
            )}
          </figure>

          <section>
            <h3 className="text-xl font-semibold">{ui.howItWorks}</h3>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {project.highlights.map((highlight) => (
                <li key={highlight.en} className="py-3.5">
                  {t(highlight)}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="mb-4 text-xl font-semibold">{ui.stackUsed}</h3>
            <Tags items={project.stack} />
          </section>

          {project.gallery && (
            <section>
              <h3 className="mb-4 text-xl font-semibold">{ui.screenshots}</h3>
              <div className="space-y-6">
                {project.gallery.map((shot) => (
                  <figure key={shot.src}>
                    <img
                      src={asset(shot.src)}
                      alt=""
                      width={1280}
                      height={800}
                      loading="lazy"
                      className="h-auto w-full rounded-lg border border-line"
                    />
                    <figcaption className="mt-2 text-sm text-muted">{t(shot.alt)}</figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}

          {project.runLocally && (
            <section>
              <h3 className="mb-4 text-xl font-semibold">{ui.runLocally}</h3>
              <pre
                tabIndex={0}
                className="overflow-x-auto rounded-lg border border-line bg-surface p-4 font-mono text-sm leading-relaxed"
              >
                {project.runLocally}
              </pre>
            </section>
          )}
        </div>
      </div>
    </dialog>
  );
}
