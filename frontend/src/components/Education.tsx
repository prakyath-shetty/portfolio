import { useState } from 'react';
import type { MouseEvent } from 'react';
import { ACADEMIC_STATUS } from '../data/portfolioData';
import type { Education } from '../types/portfolio';
import { ArrowUpRightIcon, GraduationCapIcon } from './Icons';

interface EducationProps {
  education: Education[];
}

type EduViewMode = 'interactive' | 'timeline';

function handleCardSpotlight(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
}

function getShortTabLabel(item: Education, index: number): { kicker: string; title: string } {
  if (item.degree.includes('Bachelor')) {
    return { kicker: '01 · UNDERGRADUATE', title: 'B.E. — Info Science' };
  }
  if (item.degree.includes('Pre-University')) {
    return { kicker: '02 · CLASS XII', title: 'PUC — Science' };
  }
  if (item.degree.includes('SSLC')) {
    return { kicker: '03 · CLASS X', title: 'SSLC — High School' };
  }
  return { kicker: `0${index + 1} · CREDENTIAL`, title: item.degree };
}

export default function EducationSection({ education }: EducationProps) {
  const [selectedId, setSelectedId] = useState<number>(education[0]?.id ?? 1);
  const [viewMode, setViewMode] = useState<EduViewMode>('interactive');

  const activeEdu =
    education.find((item) => item.id === selectedId) ?? education[0];

  return (
    <section
      id="education"
      className="aurora-card reveal-section"
      onMouseMove={handleCardSpotlight}
    >
      <div className="aurora-section-head">
        <div>
          <h2 className="aurora-star-title">Academic Foundation</h2>
          <p className="aurora-sub">
            {ACADEMIC_STATUS.degree} in {ACADEMIC_STATUS.department} ·{' '}
            {ACADEMIC_STATUS.college}.
          </p>
        </div>

        <div
          className="filter-pills"
          role="tablist"
          aria-label="Academic view layout"
        >
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'interactive'}
            className={`filter-pill${viewMode === 'interactive' ? ' active' : ''}`}
            onClick={() => setViewMode('interactive')}
          >
            Interactive Tabs
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'timeline'}
            className={`filter-pill${viewMode === 'timeline' ? ' active' : ''}`}
            onClick={() => setViewMode('timeline')}
          >
            Full Timeline
          </button>
        </div>
      </div>

      {viewMode === 'interactive' && activeEdu ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* 3-Stage Interactive Tab Selector */}
          <div
            className="edu-stage-tabs"
            role="tablist"
            aria-label="Academic milestones"
          >
            {education.map((item, idx) => {
              const isSelected = item.id === activeEdu.id;
              const label = getShortTabLabel(item, idx);
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`edu-stage-tab${isSelected ? ' active' : ''}`}
                  onClick={() => setSelectedId(item.id)}
                >
                  <div className="edu-stage-tab-top">
                    <span className="edu-stage-kicker">{label.kicker}</span>
                    {item.grade && (
                      <span className="edu-stage-badge">
                        {item.id === 1 ? 'Expected 2028' : item.grade}
                      </span>
                    )}
                  </div>
                  <strong>{label.title}</strong>
                  <span className="edu-stage-inst">{item.institution}</span>
                </button>
              );
            })}
          </div>

          {/* Active Stage Detailed Bento Panel */}
          <div className="edu-detail-bento">
            <div className="aurora-inner-box edu-detail-main">
              <div className="exp-brand-lockup" style={{ marginBottom: '12px' }}>
                <div className="edu-icon-box" aria-hidden="true">
                  <GraduationCapIcon size={18} />
                </div>
                <div>
                  <div className="exp-company-kicker">
                    {activeEdu.field ?? 'Academic Milestone'}
                  </div>
                  <h3 className="exp-role-title">
                    {activeEdu.degree}
                    {activeEdu.field ? ` — ${activeEdu.field}` : ''}
                  </h3>
                  <div className="exp-company-name">{activeEdu.institution}</div>
                </div>
              </div>

              {activeEdu.description && (
                <p className="aurora-timeline-desc" style={{ fontSize: '0.91rem' }}>
                  {activeEdu.description}
                </p>
              )}

              {activeEdu.id === 1 && (
                <div className="edu-semester-track">
                  <div className="edu-sem-step done">
                    <span>SEM 1–4</span>
                    <strong>Core CS &amp; Web</strong>
                  </div>
                  <div className="edu-sem-step current">
                    <span>CURRENT</span>
                    <strong>{ACADEMIC_STATUS.currentStatus}</strong>
                  </div>
                  <div className="edu-sem-step upcoming">
                    <span>TARGET</span>
                    <strong>Graduation {ACADEMIC_STATUS.expectedGraduation}</strong>
                  </div>
                </div>
              )}
            </div>

            <div className="aurora-inner-box edu-score-panel">
              <span className="aurora-label" style={{ marginBottom: '6px' }}>
                {activeEdu.id === 1 ? 'Current Standing' : 'Academic Result'}
              </span>
              <div className="edu-highlight-value">
                {activeEdu.id === 1
                  ? '3rd Year · Sem 5'
                  : activeEdu.grade ?? 'Completed'}
              </div>
              <p className="edu-highlight-sub">
                {activeEdu.id === 1
                  ? `Pursuing ${ACADEMIC_STATUS.degree} at Dayananda Sagar College of Engineering, Bengaluru.`
                  : `${activeEdu.degree}${activeEdu.field ? ` · ${activeEdu.field}` : ''}.`}
              </p>

              <div style={{ marginTop: 'auto', paddingTop: '12px' }}>
                <a href="#skills" className="aurora-project-link">
                  Explore Technical Stack
                  <ArrowUpRightIcon size={13} />
                </a>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="aurora-timeline">
          {education.map((item) => {
            const isSelected = selectedId === item.id;
            return (
              <article
                className="aurora-timeline-item"
                key={item.id}
                onClick={() => setSelectedId(item.id)}
                style={{
                  cursor: 'pointer',
                  padding: '12px 16px 12px 24px',
                  borderRadius: '12px',
                  background: isSelected
                    ? 'rgba(34, 211, 238, 0.05)'
                    : 'transparent',
                  transition: 'background 0.2s ease',
                }}
              >
                <div className="aurora-timeline-header">
                  <span className="aurora-timeline-title">
                    {item.degree}
                    {item.field ? ` — ${item.field}` : ''}
                  </span>
                  {item.grade && (
                    <span className="aurora-timeline-meta">{item.grade}</span>
                  )}
                </div>

                <div
                  style={{
                    fontSize: '0.88rem',
                    color: 'var(--text)',
                    fontWeight: 500,
                  }}
                >
                  {item.institution}
                </div>

                {item.description && (
                  <p className="aurora-timeline-desc">{item.description}</p>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
