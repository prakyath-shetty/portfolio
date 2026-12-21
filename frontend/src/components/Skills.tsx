import { useMemo } from 'react';
import type { MouseEvent } from 'react';
import { matchesExactSkill } from '../data/portfolioData';
import type { EnrichedProject } from '../types/portfolio';
import { ArrowUpRightIcon } from './Icons';
import TechBrandIcon from './TechBrandIcon';

interface SkillsProps {
  projects: EnrichedProject[];
  selectedSkill: string | null;
  onSelectSkill: (skillName: string | null) => void;
  onInspectProject: (project: EnrichedProject) => void;
}

type TierKey = 'Comfortable' | 'Learning' | 'Planned';

interface CoreStackItem {
  name: string;
  matchAliases: string[];
  iconSlug: string;
  domain: string;
  tier: TierKey;
}

const CORE_TEN_STACKS: CoreStackItem[] = [
  {
    name: 'React.js',
    matchAliases: ['react', 'react.js'],
    iconSlug: 'react',
    domain: 'Frontend UI',
    tier: 'Comfortable',
  },
  {
    name: 'TypeScript',
    matchAliases: ['typescript'],
    iconSlug: 'typescript',
    domain: 'Typed Frontend',
    tier: 'Comfortable',
  },
  {
    name: 'Node.js',
    matchAliases: ['node.js', 'express.js'],
    iconSlug: 'nodejs',
    domain: 'Express REST APIs',
    tier: 'Comfortable',
  },
  {
    name: 'PostgreSQL',
    matchAliases: ['postgresql'],
    iconSlug: 'postgresql',
    domain: 'Relational Database',
    tier: 'Comfortable',
  },
  {
    name: 'MongoDB',
    matchAliases: ['mongodb'],
    iconSlug: 'mongodb',
    domain: 'NoSQL Document Store',
    tier: 'Comfortable',
  },
  {
    name: 'Docker',
    matchAliases: ['docker'],
    iconSlug: 'docker',
    domain: 'Images & Containers',
    tier: 'Comfortable',
  },
  {
    name: 'Java',
    matchAliases: ['java', 'java 21'],
    iconSlug: 'java',
    domain: 'Java 21 · Core & OOP',
    tier: 'Learning',
  },
  {
    name: 'Spring Boot',
    matchAliases: ['spring boot', 'spring boot 4'],
    iconSlug: 'spring-boot',
    domain: 'Spring Boot 4 & JPA',
    tier: 'Learning',
  },
  {
    name: 'AWS Cloud',
    matchAliases: ['aws'],
    iconSlug: 'aws',
    domain: 'Cloud Fundamentals',
    tier: 'Learning',
  },
  {
    name: 'Kubernetes',
    matchAliases: ['kubernetes'],
    iconSlug: 'kubernetes',
    domain: 'Container Orchestration',
    tier: 'Planned',
  },
];

const TIER_GROUPS: { key: TierKey; label: string; subtitle: string; badgeClass: string }[] = [
  {
    key: 'Comfortable',
    label: 'Comfortable',
    subtitle: 'Used hands-on across full-stack apps and REST APIs',
    badgeClass: 'comfortable',
  },
  {
    key: 'Learning',
    label: 'Learning',
    subtitle: 'Actively strengthening through projects and coursework',
    badgeClass: 'learning',
  },
  {
    key: 'Planned',
    label: 'Planned',
    subtitle: 'Upcoming on the DevOps and orchestration roadmap',
    badgeClass: 'roadmap',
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
    const lower = selectedSkill.trim().toLowerCase();
    return (
      CORE_TEN_STACKS.find(
        (t) =>
          t.name.toLowerCase() === lower || t.matchAliases.includes(lower),
      ) ?? null
    );
  }, [selectedSkill]);

  const matchingProjects = useMemo(() => {
    if (!selectedSkill) return [];
    return projects.filter((p) =>
      p.technologies.some((t) => matchesExactSkill(t.name, selectedSkill)),
    );
  }, [projects, selectedSkill]);

  return (
    <section
      id="skills"
      className="aurora-card reveal-section"
      onMouseMove={handleCardSpotlight}
    >
      <div className="aurora-section-head">
        <div>
          <h2 className="aurora-star-title">Core Stack &amp; Roadmap</h2>
          <p className="aurora-sub">
            Core technologies grouped by experience level: what I build with
            comfortably, what I am actively learning, and what is planned next.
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
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <strong style={{ fontFamily: 'var(--font-display)', fontSize: '0.96rem' }}>
                  {selectedSkill}
                </strong>
                {activeSkillItem && (
                  <span
                    className={`tier-badge ${
                      activeSkillItem.tier === 'Comfortable'
                        ? 'comfortable'
                        : activeSkillItem.tier === 'Learning'
                          ? 'learning'
                          : 'roadmap'
                    }`}
                  >
                    {activeSkillItem.tier}
                  </span>
                )}
              </div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '3px' }}>
                {matchingProjects.length > 0
                  ? `Used in ${matchingProjects.length} ${matchingProjects.length === 1 ? 'project' : 'projects'}:`
                  : activeSkillItem?.tier === 'Planned'
                    ? 'Planned on the DevOps roadmap — not yet applied in shipped projects.'
                    : 'Currently studying and practicing across exercises.'}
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

      <div className="skills-tiers-wrap">
        {TIER_GROUPS.map((group) => {
          const items = CORE_TEN_STACKS.filter((s) => s.tier === group.key);
          return (
            <div key={group.key} className="skills-tier-section">
              <div className="skills-tier-head">
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                  <span className={`tier-badge ${group.badgeClass}`}>
                    {group.label}
                  </span>
                  <span className="skills-tier-sub">{group.subtitle}</span>
                </div>
              </div>

              <div className="skills-tier-grid">
                {items.map((stack) => {
                  const isSelected = Boolean(
                    selectedSkill && matchesExactSkill(stack.name, selectedSkill),
                  );

                  return (
                    <button
                      key={stack.iconSlug}
                      type="button"
                      className={`skill-icon-tile${isSelected ? ' selected' : ''}`}
                      onClick={() =>
                        onSelectSkill(isSelected ? null : stack.name)
                      }
                    >
                      <div className="skill-tile-top">
                        <span className="skill-brand-emblem">
                          <TechBrandIcon slug={stack.iconSlug} size={32} />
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
            </div>
          );
        })}
      </div>
    </section>
  );
}
