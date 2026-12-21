import { useMemo, useState } from 'react';
import type { MouseEvent } from 'react';
import { matchesExactSkill } from '../data/portfolioData';
import type { EnrichedProject } from '../types/portfolio';
import { ArrowUpRightIcon, SearchIcon } from './Icons';
import ProjectVisualPreview from './ProjectVisualPreview';

interface ProjectsProps {
  projects: EnrichedProject[];
  selectedSkill: string | null;
  onClearSkill: () => void;
  onInspectProject: (project: EnrichedProject) => void;
}

const DOMAIN_FILTERS = ['All', 'Featured', 'Full-Stack', 'Backend'] as const;

function handleCardTiltMove(event: MouseEvent<HTMLElement>) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;
  card.style.transform = `perspective(1000px) rotateX(${(-y * 3.5).toFixed(2)}deg) rotateY(${(x * 3.5).toFixed(2)}deg) translateY(-3px)`;
}

function handleCardTiltLeave(event: MouseEvent<HTMLElement>) {
  event.currentTarget.style.transform = '';
}

function handleCardSpotlight(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
}

export default function Projects({
  projects,
  selectedSkill,
  onClearSkill,
  onInspectProject,
}: ProjectsProps) {
  const [filter, setFilter] = useState<(typeof DOMAIN_FILTERS)[number]>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeNodes, setActiveNodes] = useState<Record<string, string>>({});

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return projects.filter((project) => {
      if (selectedSkill) {
        const matchesTech = project.technologies.some((tech) =>
          matchesExactSkill(tech.name, selectedSkill),
        );
        if (!matchesTech) return false;
      }

      if (q) {
        const haystack = [
          project.title,
          project.shortDescription,
          project.description ?? '',
          ...project.technologies.map((t) => t.name),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      if (filter === 'Featured') return project.featured;
      if (filter === 'All') return true;
      return project.domain === filter;
    });
  }, [projects, filter, selectedSkill, searchQuery]);

  return (
    <section
      id="projects"
      className="aurora-card reveal-section"
      onMouseMove={handleCardSpotlight}
    >
      <div className="aurora-section-head">
        <div>
          <h2 className="aurora-star-title">Showcase &amp; Projects</h2>
          <p className="aurora-sub">
            Click any architecture node inside a card for an instant layer
            preview, or open the full interactive system inspector.
          </p>
        </div>
      </div>

      <div className="projects-toolbar">
        <div className="filter-pills" role="tablist" aria-label="Project category filters">
          {DOMAIN_FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={filter === item}
              className={`filter-pill${filter === item ? ' active' : ''}`}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
          {selectedSkill && (
            <button
              type="button"
              className="btn-ghost"
              style={{ padding: '6px 12px', fontSize: '0.74rem' }}
              onClick={onClearSkill}
            >
              FILTER: {selectedSkill} ×
            </button>
          )}

          <div className="search-box">
            <SearchIcon size={14} className="search-box-icon" />
            <input
              type="search"
              className="search-input"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search projects"
            />
          </div>
        </div>
      </div>

      {filteredProjects.length === 0 ? (
        <div className="aurora-inner-box" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
          No projects matched the current filter.{' '}
          <button
            type="button"
            onClick={() => {
              setFilter('All');
              setSearchQuery('');
              onClearSkill();
            }}
            style={{ color: 'var(--accent-cyan)', textDecoration: 'underline' }}
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="aurora-projects-grid">
          {filteredProjects.map((project, index) => {
            const activeNodeId = activeNodes[project.slug];
            const inspectedNode = project.architectureNodes.find(
              (n) => n.id === activeNodeId,
            );

            return (
              <article
                key={project.id}
                className={`aurora-project-card${project.featured ? ' featured' : ''}`}
                onMouseMove={handleCardTiltMove}
                onMouseLeave={handleCardTiltLeave}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '10px',
                      marginBottom: '12px',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.7rem',
                        color: 'var(--text-muted)',
                      }}
                    >
                      0{index + 1} · {project.status}
                    </span>
                    {project.featured && (
                      <span className="tier-badge learning">FEATURED PROJECT</span>
                    )}
                  </div>

                  <h3 className="aurora-project-title">{project.title}</h3>
                  <div className="aurora-project-cat">{project.categoryLabel}</div>

                  {project.featured ? (
                    <div className="featured-project-split" style={{ marginTop: '14px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <ProjectVisualPreview
                          project={project}
                          variant="card"
                          onClick={() => onInspectProject(project)}
                        />

                        <p className="project-hook-line">
                          {project.shortDescription}
                        </p>

                        <p className="aurora-project-desc">
                          {project.description}
                        </p>

                        {project.migrationNote && (
                          <p
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: '0.73rem',
                              color: 'var(--accent-cyan)',
                            }}
                          >
                            {project.migrationNote}
                          </p>
                        )}
                      </div>

                      <div className="featured-arch-column" role="group" aria-label={`${project.title} architecture flow`}>
                        {project.architectureNodes.map((node, nodeIdx) => {
                          const isActive = activeNodeId === node.id;
                          return (
                            <div key={node.id}>
                              <button
                                type="button"
                                className={`inline-arch-node${isActive ? ' active' : ''}`}
                                style={{ width: '100%' }}
                                onClick={() =>
                                  setActiveNodes((prev) => ({
                                    ...prev,
                                    [project.slug]: isActive ? '' : node.id,
                                  }))
                                }
                              >
                                <span>{node.layer}</span>
                                <strong>{node.title}</strong>
                              </button>
                              {nodeIdx < project.architectureNodes.length - 1 && (
                                <div className="featured-arch-arrow" aria-hidden="true">↓</div>
                              )}
                            </div>
                          );
                        })}

                        {inspectedNode && (
                          <div className="inline-arch-detail">
                            <strong style={{ color: 'var(--text)' }}>
                              {inspectedNode.tech}:
                            </strong>{' '}
                            {inspectedNode.detail}
                          </div>
                        )}
                      </div>
                    </div>
                  ) : (
                    <>
                      <div style={{ marginTop: '14px' }}>
                        <ProjectVisualPreview
                          project={project}
                          variant="card"
                          onClick={() => onInspectProject(project)}
                        />
                      </div>

                      <p className="project-hook-line" style={{ marginTop: '12px' }}>
                        {project.shortDescription}
                      </p>

                      <p className="aurora-project-desc" style={{ marginTop: '6px' }}>
                        {project.description}
                      </p>

                      {project.migrationNote && (
                        <p
                          style={{
                            marginTop: '10px',
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.73rem',
                            color: 'var(--accent-cyan)',
                          }}
                        >
                          {project.migrationNote}
                        </p>
                      )}

                      {/* Inline Interactive 3-Node Architecture Preview */}
                      <div className="inline-arch-strip" role="group" aria-label={`${project.title} architecture preview`}>
                        {project.architectureNodes.map((node) => {
                          const isActive = activeNodeId === node.id;
                          return (
                            <button
                              key={node.id}
                              type="button"
                              className={`inline-arch-node${isActive ? ' active' : ''}`}
                              onClick={() =>
                                setActiveNodes((prev) => ({
                                  ...prev,
                                  [project.slug]: isActive ? '' : node.id,
                                }))
                              }
                            >
                              <span>{node.layer}</span>
                              <strong>{node.title}</strong>
                            </button>
                          );
                        })}
                      </div>

                      {inspectedNode && (
                        <div className="inline-arch-detail">
                          <strong style={{ color: 'var(--text)' }}>
                            {inspectedNode.tech}:
                          </strong>{' '}
                          {inspectedNode.detail}
                        </div>
                      )}
                    </>
                  )}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div className="project-tags-row">
                    {project.technologies.map((tech) => {
                      const isMatch = Boolean(
                        selectedSkill &&
                          matchesExactSkill(tech.name, selectedSkill),
                      );
                      return (
                        <span
                          key={tech.id}
                          className={`aurora-project-tag${isMatch ? ' highlighted' : ''}`}
                        >
                          {tech.name}
                        </span>
                      );
                    })}
                  </div>

                  <div className="aurora-project-footer">
                    <button
                      type="button"
                      className="aurora-project-link"
                      onClick={() => onInspectProject(project)}
                    >
                      Inspect Architecture &amp; Features
                      <ArrowUpRightIcon size={14} />
                    </button>

                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="aurora-project-link"
                        >
                          Live App ↗
                        </a>
                      )}

                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="aurora-project-link"
                        >
                          GitHub ↗
                        </a>
                      ) : project.isPrivateRepo ? (
                        <span
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.68rem',
                            color: 'var(--text-muted)',
                          }}
                        >
                          Private Repository
                        </span>
                      ) : null}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
