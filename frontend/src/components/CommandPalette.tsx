import { useEffect, useMemo, useRef, useState } from 'react';
import type { EnrichedProject, Profile } from '../types/portfolio';
import { ArrowUpRightIcon, CloseIcon, SearchIcon } from './Icons';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  projects: EnrichedProject[];
  profile: Profile;
  onSelectProject: (project: EnrichedProject) => void;
  onCopyEmail: () => void;
  onToggleTheme: () => void;
}

interface PaletteItem {
  id: string;
  label: string;
  group: string;
  hint: string;
  keywords: string;
  action: () => void;
}

export default function CommandPalette({
  open,
  onClose,
  projects,
  profile,
  onSelectProject,
  onCopyEmail,
  onToggleTheme,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const items = useMemo<PaletteItem[]>(() => {
    const scrollTo = (id: string) => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    const sections: PaletteItem[] = [
      { id: 'sec-home', label: '01_HOME · Hero & Overview', group: 'Section', hint: '#home', keywords: 'home hero', action: () => scrollTo('home') },
      { id: 'sec-about', label: '02_ABOUT · Bio & Career Direction', group: 'Section', hint: '#about', keywords: 'about career java devops backend', action: () => scrollTo('about') },
      { id: 'sec-exp', label: '03_EXPERIENCE · FlyRankAI Internship', group: 'Section', hint: '#experience', keywords: 'experience flyrankai', action: () => scrollTo('experience') },
      { id: 'sec-edu', label: '04_EDUCATION · DSCE, PUC & SSLC', group: 'Section', hint: '#education', keywords: 'education dsce puc sslc', action: () => scrollTo('education') },
      { id: 'sec-projects', label: '05_PROJECTS · Case Studies & Architecture', group: 'Section', hint: '#projects', keywords: 'projects aeris crypto billing', action: () => scrollTo('projects') },
      { id: 'sec-skills', label: '06_STACK · Core Stack & Roadmap', group: 'Section', hint: '#skills', keywords: 'skills stack roadmap', action: () => scrollTo('skills') },
      { id: 'sec-certs', label: '07_CERTIFICATIONS · FlyRankAI & NPTEL', group: 'Section', hint: '#certificates', keywords: 'certificates nptel flyrankai', action: () => scrollTo('certificates') },
      { id: 'sec-contact', label: '08_CONTACT · Connect & Inquiries', group: 'Section', hint: '#contact', keywords: 'contact email resume', action: () => scrollTo('contact') },
    ];

    const projectItems: PaletteItem[] = projects.map((project) => ({
      id: `proj-${project.slug}`,
      label: `Inspect ${project.title}`,
      group: 'Project',
      hint: project.domain,
      keywords: `${project.title} ${project.shortDescription} ${project.technologies.map((t) => t.name).join(' ')}`,
      action: () => onSelectProject(project),
    }));

    const quickActions: PaletteItem[] = [
      {
        id: 'act-theme',
        label: 'Toggle Theme (Cosmic Dark / Light)',
        group: 'Theme',
        hint: 'Appearance',
        keywords: 'theme cosmic dark light color',
        action: onToggleTheme,
      },
      {
        id: 'act-email',
        label: 'Copy Contact Email',
        group: 'Action',
        hint: 'Clipboard',
        keywords: 'copy email',
        action: onCopyEmail,
      },
      ...(profile.githubUrl
        ? [
            {
              id: 'act-github',
              label: 'Open GitHub Profile',
              group: 'External',
              hint: 'GitHub',
              keywords: 'github code',
              action: () =>
                window.open(profile.githubUrl ?? '', '_blank', 'noreferrer'),
            },
          ]
        : []),
      ...(profile.linkedinUrl
        ? [
            {
              id: 'act-linkedin',
              label: 'Open LinkedIn Profile',
              group: 'External',
              hint: 'LinkedIn',
              keywords: 'linkedin profile',
              action: () =>
                window.open(profile.linkedinUrl ?? '', '_blank', 'noreferrer'),
            },
          ]
        : []),
    ];

    return [...projectItems, ...quickActions, ...sections];
  }, [projects, profile, onSelectProject, onCopyEmail, onToggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q),
    );
  }, [items, query]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) {
        dialog.showModal();
      }
      inputRef.current?.focus();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="native-dialog palette-dialog"
      aria-label="Command palette"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
    >
      <div className="palette-box">
        <div className="palette-input-wrap">
          <SearchIcon size={16} style={{ color: 'var(--text-muted)' }} />
          <input
            ref={inputRef}
            type="text"
            className="palette-input"
            placeholder="Search sections, projects, or actions..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={(event) => {
              if (event.key === 'ArrowDown') {
                event.preventDefault();
                setActiveIndex((prev) =>
                  filtered.length ? (prev + 1) % filtered.length : 0,
                );
              } else if (event.key === 'ArrowUp') {
                event.preventDefault();
                setActiveIndex((prev) =>
                  filtered.length
                    ? (prev - 1 + filtered.length) % filtered.length
                    : 0,
                );
              } else if (event.key === 'Enter' && filtered[activeIndex]) {
                event.preventDefault();
                filtered[activeIndex].action();
                onClose();
              }
            }}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            style={{ color: 'var(--text-muted)' }}
          >
            <CloseIcon size={16} />
          </button>
        </div>

        <div className="palette-results">
          {filtered.length === 0 ? (
            <div style={{ padding: '22px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.86rem' }}>
              No matching commands.
            </div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`palette-item${idx === activeIndex ? ' active' : ''}`}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => {
                  item.action();
                  onClose();
                }}
              >
                <span style={{ fontSize: '0.88rem' }}>{item.label}</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                  <span className="palette-item-group">{item.group} · {item.hint}</span>
                  <ArrowUpRightIcon size={13} />
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </dialog>
  );
}
