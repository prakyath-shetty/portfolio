import { useMemo } from 'react';
import type { MouseEvent } from 'react';
import type { EnrichedProject } from '../types/portfolio';
import { ArrowUpRightIcon } from './Icons';
import TechBrandIcon from './TechBrandIcon';

interface SkillsProps {
  projects: EnrichedProject[];
  selectedSkill: string | null;
  onSelectSkill: (skillName: string | null) => void;
  onInspectProject: (project: EnrichedProject) => void;
}

interface CoreStackItem {
  name: string;
  matchKey: string;
  iconSlug: string;
  domain: string;
}

const CORE_TEN_STACKS: CoreStackItem[] = [
  {
    name: 'Java',
    matchKey: 'Java',
    iconSlug: 'java',
    domain: 'Java 21 · Core & OOP',
  },
  {
    name: 'Spring Boot',
    matchKey: 'Spring Boot',
    iconSlug: 'spring-boot',
    domain: 'Backend APIs & JPA',
  },
  {
    name: 'React.js',
    matchKey: 'React',
    iconSlug: 'react',
    domain: 'Frontend UI',
  },
  {
    name: 'TypeScript',
    matchKey: 'TypeScript',
    iconSlug: 'typescript',
    domain: 'Typed Web Stack',
  },
  {
    name: 'Node.js',
    matchKey: 'Node.js',
    iconSlug: 'nodejs',
    domain: 'Express REST Services',
  },
  {
    name: 'PostgreSQL',
    matchKey: 'PostgreSQL',
    iconSlug: 'postgresql',
    domain: 'Relational Database',
  },
  {
    name: 'MongoDB',
    matchKey: 'MongoDB',
    iconSlug: 'mongodb',
    domain: 'NoSQL Document Store',
  },
  {
    name: 'Docker',
    matchKey: 'Docker',
    iconSlug: 'docker',
    domain: 'Containers & Images',
  },
  {
    name: 'AWS Cloud',
    matchKey: 'AWS',
    iconSlug: 'aws',
    domain: 'Cloud Infrastructure',
  },
  {
    name: 'Kubernetes',
    matchKey: 'Kubernetes',
    iconSlug: 'kubernetes',
    domain: 'DevOps & Orchestration',
  },
];

function handleCardSpotlight(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
}

export default function Skills({
  projects,
  selectedSkill,
  onSelectSkill,
  onInspectProject,
}: SkillsProps) {
  const activeSkillItem = useMemo(() => {
    if (!selectedSkill) return null;
    const lower = selectedSkill.toLowerCase();
    return (
      CORE_TEN_STACKS.find(
        (t) =>
          t.name.toLowerCase() === lower ||
          t.matchKey.toLowerCase() === lower ||
          lower.includes(t.matchKey.toLowerCase()),
      ) ?? null
    );
  }, [selectedSkill]);

  const matchingProjects = useMemo(() => {
    if (!selectedSkill) return [];
    const needle = (activeSkillItem?.matchKey ?? selectedSkill).toLowerCase();
    return projects.filter((p) =>
      p.technologies.some(
        (t) =>
          t.name.toLowerCase().includes(needle) ||
          needle.includes(t.name.toLowerCase()),
      ),
    );
  }, [projects, selectedSkill, activeSkillItem]);

  return (
    <section
      id="skills"
      className="aurora-card reveal-section"
      onMouseMove={handleCardSpotlight}
    >
      <div className="aurora-section-head">
        <div>
          <h2 className="aurora-star-title">Core Stack &amp; Technologies</h2>
          <p className="aurora-sub">
            Click any technology to inspect how it powers my backend,
            full-stack, and DevOps projects.
          </p>
        </div>
      </div>

      {selectedSkill && (
        <div className="skill-inspector-bar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {activeSkillItem && (
              <TechBrandIcon slug={activeSkillItem.iconSlug} size={30} />
            )}
            <div>
              <strong style={{ fontFamily: 'var(--font-display)', fontSize: '0.96rem' }}>
                {selectedSkill}
              </strong>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '3px' }}>
                {matchingProjects.length > 0
                  ? `Used in ${matchingProjects.length} ${matchingProjects.length === 1 ? 'project' : 'projects'}:`
                  : 'Core engineering focus across backend architecture and cloud workflows.'}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
            {matchingProjects.map((proj) => (
              <button
                key={proj.slug}
                type="button"
                className="btn-secondary"
                style={{ padding: '5px 10px', fontSize: '0.72rem' }}
                onClick={() => onInspectProject(proj)}
              >
                {proj.title}
                <ArrowUpRightIcon size={12} />
              </button>
            ))}

            <button
              type="button"
              className="btn-ghost"
              style={{ padding: '5px 10px', fontSize: '0.72rem' }}
              onClick={() => onSelectSkill(null)}
            >
              Clear ×
            </button>
          </div>
        </div>
      )}

      <div className="core-ten-grid">
        {CORE_TEN_STACKS.map((stack) => {
          const isSelected =
            selectedSkill?.toLowerCase() === stack.name.toLowerCase() ||
            selectedSkill?.toLowerCase() === stack.matchKey.toLowerCase();

          return (
            <button
              key={stack.iconSlug}
              type="button"
              className={`skill-icon-tile${isSelected ? ' selected' : ''}`}
              onClick={() => onSelectSkill(isSelected ? null : stack.matchKey)}
            >
              <div className="skill-tile-top">
                <span className="skill-brand-emblem">
                  <TechBrandIcon slug={stack.iconSlug} size={34} />
                </span>
                <ArrowUpRightIcon
                  size={13}
                  style={{ color: 'var(--text-muted)', opacity: isSelected ? 1 : 0.45 }}
                />
              </div>
              <div>
                <div className="skill-tile-name">{stack.name}</div>
                <div className="skill-tile-sub">{stack.domain}</div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
