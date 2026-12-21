import { useState } from 'react';
import type { MouseEvent } from 'react';
import type { Experience } from '../types/portfolio';
import { ArrowUpRightIcon, BriefcaseIcon, LayersIcon } from './Icons';

interface ExperienceProps {
  experiences: Experience[];
}

type ExpTab = 'overview' | 'focus' | 'credential';

const FOCUS_PILLARS = [
  {
    id: 'backend-logic',
    code: '01',
    title: 'Backend Engineering',
    summary:
      'Focused on structured backend application logic, modular service organization, and maintainable code structure.',
    skillKeyword: 'Backend',
  },
  {
    id: 'rest-api',
    code: '02',
    title: 'REST API Development',
    summary:
      'Worked on RESTful API design, request/response handling, and predictable endpoint integration patterns.',
    skillKeyword: 'REST APIs',
  },
  {
    id: 'data-mgmt',
    code: '03',
    title: 'Structured Data Management',
    summary:
      'Applied database modeling principles and structured persistence workflows for backend application state.',
    skillKeyword: 'SQL',
  },
] as const;

function handleCardSpotlight(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
}

function formatDateRange(exp: Experience): string {
  if (!exp.startDate) {
    return 'Engineering Internship';
  }
  const start = new Date(exp.startDate);
  const startLabel = Number.isNaN(start.getTime())
    ? exp.startDate
    : start.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  if (exp.isCurrent || !exp.endDate) {
    return `${startLabel} — Present`;
  }
  const end = new Date(exp.endDate);
  const endLabel = Number.isNaN(end.getTime())
    ? exp.endDate
    : end.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  return `${startLabel} — ${endLabel}`;
}

export default function ExperienceSection({ experiences }: ExperienceProps) {
  const [selectedExpId, setSelectedExpId] = useState<number>(
    experiences[0]?.id ?? 1,
  );
  const [activeTab, setActiveTab] = useState<ExpTab>('overview');
  const [activePillarId, setActivePillarId] = useState<string>(
    FOCUS_PILLARS[0].id,
  );

  const activeExp =
    experiences.find((item) => item.id === selectedExpId) ?? experiences[0];
  const activePillar =
    FOCUS_PILLARS.find((pillar) => pillar.id === activePillarId) ??
    FOCUS_PILLARS[0];

  if (!activeExp) return null;

  return (
    <section
      id="experience"
      className="aurora-card reveal-section"
      onMouseMove={handleCardSpotlight}
    >
      <div className="aurora-section-head">
        <div>
          <h2 className="aurora-star-title">Chronology &amp; Experience</h2>
          <p className="aurora-sub">
            Practical internship exposure in backend engineering and REST API
            development.
          </p>
        </div>

        <div
          className="filter-pills"
          role="tablist"
          aria-label="Experience detail tabs"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'overview'}
            className={`filter-pill${activeTab === 'overview' ? ' active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            Role Overview
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'focus'}
            className={`filter-pill${activeTab === 'focus' ? ' active' : ''}`}
            onClick={() => setActiveTab('focus')}
          >
            Focus Areas
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'credential'}
            className={`filter-pill${activeTab === 'credential' ? ' active' : ''}`}
            onClick={() => setActiveTab('credential')}
          >
            Certificate &amp; Record
          </button>
        </div>
      </div>

      {experiences.length > 1 && (
        <div className="career-tabs-bar" role="tablist" aria-label="Experience entries">
          {experiences.map((exp) => (
            <button
              key={exp.id}
              type="button"
              role="tab"
              aria-selected={exp.id === activeExp.id}
              className={`career-tab-pill${exp.id === activeExp.id ? ' active' : ''}`}
              onClick={() => setSelectedExpId(exp.id)}
            >
              <strong>{exp.company}</strong>
              <span>{exp.role}</span>
            </button>
          ))}
        </div>
      )}

      <div className="exp-workbench-grid">
        {/* Left: Active Role Interactive Panel */}
        <article className="aurora-inner-box exp-main-card">
          <div className="exp-role-header">
            <div className="exp-brand-lockup">
              <div className="exp-monogram" aria-hidden="true">
                {activeExp.company.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <div className="exp-company-kicker">INTERNSHIP EXPERIENCE</div>
                <h3 className="exp-role-title">{activeExp.role}</h3>
                <div className="exp-company-name">{activeExp.company}</div>
              </div>
            </div>

            <span className="aurora-timeline-meta">
              {formatDateRange(activeExp)}
            </span>
          </div>

          {activeTab === 'overview' && (
            <div className="exp-tab-panel">
              {activeExp.description && (
                <p className="aurora-timeline-desc" style={{ fontSize: '0.92rem' }}>
                  {activeExp.description}
                </p>
              )}

              <div className="exp-meta-strip">
                <div className="about-stat-tile">
                  <span>ORGANIZATION</span>
                  <strong>{activeExp.company}</strong>
                </div>
                <div className="about-stat-tile">
                  <span>PRIMARY FOCUS</span>
                  <strong>Backend &amp; APIs</strong>
                </div>
                <div className="about-stat-tile">
                  <span>DOCUMENTATION</span>
                  <strong>Internship Certificate</strong>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'focus' && (
            <div className="exp-tab-panel">
              <div className="exp-pillars-row">
                {FOCUS_PILLARS.map((pillar) => {
                  const isActive = pillar.id === activePillar.id;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      className={`inline-arch-node${isActive ? ' active' : ''}`}
                      onClick={() => setActivePillarId(pillar.id)}
                    >
                      <span>{pillar.code} · FOCUS AREA</span>
                      <strong>{pillar.title}</strong>
                    </button>
                  );
                })}
              </div>

              <div className="inline-arch-detail">
                <strong style={{ color: 'var(--text)' }}>
                  {activePillar.title}:
                </strong>{' '}
                {activePillar.summary}
              </div>
            </div>
          )}

          {activeTab === 'credential' && (
            <div className="exp-tab-panel">
              <div className="exp-credential-box">
                <div>
                  <span className="aurora-label" style={{ marginBottom: '4px' }}>
                    Verified Completion Record
                  </span>
                  <strong style={{ display: 'block', color: 'var(--text)', fontSize: '0.94rem' }}>
                    {activeExp.company} — {activeExp.role} Certificate
                  </strong>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.84rem', marginTop: '4px' }}>
                    Completed hands-on internship focusing on backend engineering,
                    REST API design, and structured data workflows. Verification
                    copy available upon request.
                  </p>
                </div>

                <a href="#certificates" className="btn-secondary" style={{ flexShrink: 0 }}>
                  View in Certifications
                  <ArrowUpRightIcon size={13} />
                </a>
              </div>
            </div>
          )}
        </article>

        {/* Right: Quick Interactive Actions & Links */}
        <aside className="aurora-inner-box exp-side-card">
          <div>
            <div className="aurora-label">Engineering Alignment</div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.65 }}>
              Applying backend API fundamentals gained at{' '}
              <strong style={{ color: 'var(--text)' }}>{activeExp.company}</strong>{' '}
              toward Java 21, Spring Boot, PostgreSQL, and containerized system architecture.
            </p>
          </div>

          <div className="exp-side-tags">
            <span className="aurora-project-tag">Backend Engineering</span>
            <span className="aurora-project-tag">REST APIs</span>
            <span className="aurora-project-tag">Data Modeling</span>
          </div>

          <div className="exp-side-actions">
            <a href="#projects" className="btn-primary" style={{ width: '100%' }}>
              <LayersIcon size={14} />
              Inspect Backend Projects
            </a>
            <a href="#certificates" className="btn-ghost" style={{ width: '100%' }}>
              <BriefcaseIcon size={14} />
              See Internship Credential
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
