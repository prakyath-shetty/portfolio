import { useEffect, useRef, useState } from 'react';
import { enrichProject } from '../data/portfolioData';
import { api } from '../services/api';
import type { EnrichedProject } from '../types/portfolio';
import {
  ArrowUpRightIcon,
  ChevronRightIcon,
  CloseIcon,
  GithubIcon,
  LayersIcon,
} from './Icons';
import ProjectVisualPreview from './ProjectVisualPreview';

interface ProjectModalProps {
  project: EnrichedProject | null;
  allProjects: EnrichedProject[];
  isLiveApi: boolean;
  onClose: () => void;
  onSelectProject: (project: EnrichedProject) => void;
}

type ModalTab = 'overview' | 'architecture' | 'features';

export default function ProjectModal({
  project,
  allProjects,
  isLiveApi,
  onClose,
  onSelectProject,
}: ProjectModalProps) {
  const [activeTab, setActiveTab] = useState<ModalTab>('overview');
  const [activeNodeId, setActiveNodeId] = useState<string>(
    project?.architectureNodes[0]?.id ?? '',
  );
  const [fetchedProject, setFetchedProject] = useState<EnrichedProject | null>(
    null,
  );
  const [simulating, setSimulating] = useState(false);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const liveProject =
    fetchedProject && fetchedProject.slug === project?.slug
      ? fetchedProject
      : project;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (project && !dialog.open) {
      dialog.showModal();
    }
    return () => {
      if (dialog.open) {
        dialog.close();
      }
    };
  }, [project]);

  useEffect(() => {
    if (!project || !isLiveApi) return;
    let cancelled = false;

    api
      .getProjectBySlug(project.slug)
      .then((res) => {
        if (!cancelled && res.data) {
          setFetchedProject(enrichProject(res.data));
        }
      })
      .catch(() => {
        // Keep static project details
      });

    return () => {
      cancelled = true;
    };
  }, [project, isLiveApi]);

  useEffect(() => {
    if (!project) return;
    const currentIndex = allProjects.findIndex((p) => p.slug === project.slug);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' && allProjects.length > 1) {
        onSelectProject(allProjects[(currentIndex + 1) % allProjects.length]);
      } else if (e.key === 'ArrowLeft' && allProjects.length > 1) {
        onSelectProject(
          allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length],
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, allProjects, onSelectProject]);

  useEffect(() => {
    if (!simulating || !liveProject) return;
    const nodes = liveProject.architectureNodes;
    if (!nodes.length) return;

    let step = 0;

    const interval = window.setInterval(() => {
      step += 1;
      if (step >= nodes.length) {
        setSimulating(false);
        window.clearInterval(interval);
        return;
      }
      setActiveNodeId(nodes[step].id);
    }, 950);

    return () => window.clearInterval(interval);
  }, [simulating, liveProject]);

  if (!project || !liveProject) return null;

  const currentIdx = allProjects.findIndex((p) => p.slug === liveProject.slug);
  const prevProject =
    allProjects.length > 1
      ? allProjects[(currentIdx - 1 + allProjects.length) % allProjects.length]
      : null;
  const nextProject =
    allProjects.length > 1
      ? allProjects[(currentIdx + 1) % allProjects.length]
      : null;

  const selectedNode =
    liveProject.architectureNodes.find((n) => n.id === activeNodeId) ??
    liveProject.architectureNodes[0];

  return (
    <dialog
      ref={dialogRef}
      className="native-dialog case-dialog"
      aria-label={`${liveProject.title} details`}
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
      <div className="case-modal">
        <div className="case-modal-header">
          <div>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap', marginBottom: '8px' }}>
              <span className="tier-badge comfortable">{liveProject.status}</span>
              <span className="kbd-badge">{liveProject.categoryLabel}</span>
            </div>
            <h3 className="case-modal-title">{liveProject.title}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>
              {liveProject.shortDescription}
            </p>
          </div>

          <button
            type="button"
            className="btn-ghost"
            style={{ padding: '8px' }}
            onClick={onClose}
            aria-label="Close modal"
          >
            <CloseIcon size={17} />
          </button>
        </div>

        <div className="case-modal-body">
          <div className="case-metrics-grid">
            {liveProject.architectureSummary.map((item) => (
              <div className="case-metric-box" key={item.label}>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>

          <div className="case-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'overview'}
              className={`case-tab${activeTab === 'overview' ? ' active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              01_OVERVIEW
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'architecture'}
              className={`case-tab${activeTab === 'architecture' ? ' active' : ''}`}
              onClick={() => setActiveTab('architecture')}
            >
              02_ARCHITECTURE
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'features'}
              className={`case-tab${activeTab === 'features' ? ' active' : ''}`}
              onClick={() => setActiveTab('features')}
            >
              03_FEATURES &amp; STACK
            </button>
          </div>

          {activeTab === 'overview' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <ProjectVisualPreview project={liveProject} variant="modal" />

              <div className="case-panel">
                <h4>Project Overview</h4>
                <p>{liveProject.description}</p>
              </div>

              {liveProject.migrationNote && (
                <div className="case-panel" style={{ borderColor: 'rgba(52, 211, 153, 0.35)' }}>
                  <h4>Current Backend Evolution</h4>
                  <p>{liveProject.migrationNote}</p>
                </div>
              )}

              <div className="case-two-col">
                <div className="case-panel">
                  <h4>Problem Focus</h4>
                  <p>
                    {liveProject.problem ??
                      'Structured full-stack and backend engineering problem.'}
                  </p>
                </div>
                <div className="case-panel">
                  <h4>Implementation Approach</h4>
                  <p>
                    {liveProject.solution ??
                      'Modular REST API design with structured database persistence.'}
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'architecture' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px',
                }}
              >
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                  Select any layer or trace the request flow:
                </p>

                <button
                  type="button"
                  className="btn-secondary"
                  style={{ padding: '6px 12px', fontSize: '0.73rem' }}
                  onClick={() => {
                    if (liveProject.architectureNodes[0]) {
                      setActiveNodeId(liveProject.architectureNodes[0].id);
                    }
                    setSimulating(true);
                  }}
                  disabled={simulating}
                >
                  {simulating ? 'Tracing Flow...' : '▶ Simulate Request Flow'}
                </button>
              </div>

              <div className="arch-diagram">
                {liveProject.architectureNodes.map((node) => (
                  <button
                    key={node.id}
                    type="button"
                    className={`arch-node-btn${selectedNode?.id === node.id ? ' active' : ''}`}
                    onClick={() => {
                      setSimulating(false);
                      setActiveNodeId(node.id);
                    }}
                  >
                    <span className="arch-node-layer">{node.layer}</span>
                    <span className="arch-node-title">{node.title}</span>
                    <span className="arch-node-tech">{node.tech}</span>
                  </button>
                ))}
              </div>

              {selectedNode && (
                <div className="arch-inspector">
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.74rem',
                      color: 'var(--accent-cyan)',
                      marginBottom: '6px',
                    }}
                  >
                    <LayersIcon size={14} />
                    <span>
                      {selectedNode.layer} · {selectedNode.title} ({selectedNode.tech})
                    </span>
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.89rem', lineHeight: 1.65 }}>
                    {selectedNode.detail}
                  </p>
                </div>
              )}

              {liveProject.architecture && (
                <div className="case-panel">
                  <h4>System Flow</h4>
                  <p>{liveProject.architecture}</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'features' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div className="case-panel">
                <h4>Implemented Features</h4>
                <ul
                  style={{
                    paddingLeft: '18px',
                    display: 'grid',
                    gap: '7px',
                    color: 'var(--text-secondary)',
                    fontSize: '0.89rem',
                  }}
                >
                  {liveProject.features.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="case-panel">
                <h4>Technology Stack</h4>
                <div className="project-tags-row" style={{ marginTop: '6px' }}>
                  {liveProject.technologies.map((tech) => (
                    <span className="aurora-project-tag highlighted" key={tech.id}>
                      {tech.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="case-modal-footer">
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
            {liveProject.githubUrl ? (
              <a
                href={liveProject.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
              >
                <GithubIcon size={14} />
                View Repository
                <ArrowUpRightIcon size={13} />
              </a>
            ) : liveProject.isPrivateRepo ? (
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.73rem',
                  color: 'var(--text-muted)',
                }}
              >
                Private Repository — walkthrough available upon request
              </span>
            ) : null}

            {liveProject.demoUrl && (
              <a
                href={liveProject.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                Live Demo
                <ArrowUpRightIcon size={13} />
              </a>
            )}
          </div>

          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            {prevProject && (
              <button
                type="button"
                className="btn-ghost"
                onClick={() => onSelectProject(prevProject)}
              >
                ← Prev
              </button>
            )}
            {nextProject && (
              <button
                type="button"
                className="btn-ghost"
                onClick={() => onSelectProject(nextProject)}
              >
                Next: {nextProject.title}
                <ChevronRightIcon size={14} />
              </button>
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
}
