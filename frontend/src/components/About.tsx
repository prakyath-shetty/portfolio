import { useState } from 'react';
import type { MouseEvent } from 'react';
import {
  ABOUT_PARAGRAPHS,
  ACADEMIC_STATUS,
  CAREER_FOCUS_TRACKS,
  PROFESSIONAL_INTERESTS,
  PROFESSIONAL_OBJECTIVE,
} from '../data/portfolioData';
import { ArrowUpRightIcon } from './Icons';

interface AboutProps {
  onQuickJumpSkill?: (skill: string) => void;
}

type NarrativeTab = 'story' | 'objective';

function handleCardSpotlight(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
}

function mapInterestToTrack(interest: string): string {
  const lower = interest.toLowerCase();
  if (lower.includes('java')) return 'java-fullstack';
  if (
    lower.includes('cloud') ||
    lower.includes('devops') ||
    lower.includes('ci/cd')
  ) {
    return 'devops-cloud';
  }
  return 'backend-engineering';
}

export default function About({ onQuickJumpSkill }: AboutProps) {
  const [narrativeTab, setNarrativeTab] = useState<NarrativeTab>('story');
  const [activeTrackId, setActiveTrackId] = useState(CAREER_FOCUS_TRACKS[0].id);
  const [selectedInterest, setSelectedInterest] = useState<string | null>(null);

  const activeTrack =
    CAREER_FOCUS_TRACKS.find((t) => t.id === activeTrackId) ??
    CAREER_FOCUS_TRACKS[0];

  const handleInterestClick = (interest: string) => {
    setSelectedInterest((prev) => (prev === interest ? null : interest));
    setActiveTrackId(mapInterestToTrack(interest));
  };

  const narrativeItems =
    narrativeTab === 'story' ? ABOUT_PARAGRAPHS : PROFESSIONAL_OBJECTIVE;

  return (
    <section
      id="about"
      className="aurora-card reveal-section"
      onMouseMove={handleCardSpotlight}
    >
      <div className="aurora-section-head">
        <div>
          <h2 className="aurora-star-title">About Me</h2>
          <p className="aurora-sub">
            {ACADEMIC_STATUS.degree} in {ACADEMIC_STATUS.department} ·{' '}
            {ACADEMIC_STATUS.college}
          </p>
        </div>

        <div
          className="filter-pills"
          role="tablist"
          aria-label="Profile narrative view"
        >
          <button
            type="button"
            role="tab"
            aria-selected={narrativeTab === 'story'}
            className={`filter-pill${narrativeTab === 'story' ? ' active' : ''}`}
            onClick={() => setNarrativeTab('story')}
          >
            About Me
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={narrativeTab === 'objective'}
            className={`filter-pill${narrativeTab === 'objective' ? ' active' : ''}`}
            onClick={() => setNarrativeTab('objective')}
          >
            Career Objective
          </button>
        </div>
      </div>

      {/* 2-Column Bento: Concise Narrative + Interests */}
      <div className="about-two-col">
        <div className="aurora-inner-box about-story-card">
          <div className="aurora-prose about-prose-panel">
            {narrativeItems.map((paragraph, idx) => (
              <p
                key={paragraph}
                className={idx === 0 ? 'about-lead-quote' : undefined}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <div className="aurora-inner-box about-snapshot-card">
          <div className="about-card-bar" style={{ marginBottom: '4px' }}>
            <span className="aurora-label" style={{ marginBottom: 0 }}>
              Professional Interests
            </span>
            {selectedInterest && (
              <span className="about-sync-pill">{activeTrack.title}</span>
            )}
          </div>

          <div className="interests-wrap">
            {PROFESSIONAL_INTERESTS.map((interest) => {
              const isSelected = selectedInterest === interest;
              return (
                <button
                  type="button"
                  key={interest}
                  className={`aurora-pill-tag${isSelected ? ' active' : ''}`}
                  onClick={() => handleInterestClick(interest)}
                >
                  {interest}
                </button>
              );
            })}
          </div>

          <div className="about-card-footer">
            <span>Select an interest to preview its engineering track below.</span>
            <a href="#projects" className="aurora-project-link">
              View Projects
              <ArrowUpRightIcon size={12} />
            </a>
          </div>
        </div>
      </div>

      {/* Interactive Career Direction Explorer */}
      <div className="aurora-inner-box">
        <div
          className="career-tabs-grid"
          role="tablist"
          aria-label="Career direction tracks"
        >
          {CAREER_FOCUS_TRACKS.map((track) => {
            const totalItems = track.groups.reduce(
              (sum, group) => sum + group.items.length,
              0,
            );
            const isSelected = track.id === activeTrack.id;
            return (
              <button
                key={track.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`career-tab-pill${isSelected ? ' active' : ''}`}
                onClick={() => setActiveTrackId(track.id)}
              >
                <div className="career-tab-head">
                  <strong>{track.title}</strong>
                  <span className="kbd-badge">{totalItems}</span>
                </div>
                <span>{track.subtitle}</span>
              </button>
            );
          })}
        </div>

        <p className="eco-track-summary">{activeTrack.summary}</p>

        <div className="career-groups-grid">
          {activeTrack.groups.map((group) => (
            <div key={group.label} className="eco-group-panel">
              <div className="eco-group-header">
                <span className="aurora-label" style={{ marginBottom: 0 }}>
                  {group.label}
                </span>
                <span className="kbd-badge">{group.items.length}</span>
              </div>

              <div className="eco-nodes-list">
                {group.items.map((item) => {
                  const hasSubItems = Boolean(item.subItems?.length);
                  const canJump = Boolean(item.projectSkill && onQuickJumpSkill);

                  return (
                    <div
                      key={item.title}
                      className={`eco-node-card${hasSubItems ? ' expanded' : ''}`}
                    >
                      <div className="eco-node-top">
                        <div className="eco-node-main">
                          <span className="eco-node-glyph">{item.glyph}</span>
                          <span className="eco-node-title">{item.title}</span>
                        </div>

                        {canJump && (
                          <button
                            type="button"
                            className="eco-jump-btn"
                            onClick={() => onQuickJumpSkill?.(item.projectSkill!)}
                            aria-label={`Filter projects using ${item.projectSkill}`}
                          >
                            <ArrowUpRightIcon size={12} />
                          </button>
                        )}
                      </div>

                      {item.subItems && item.subItems.length > 0 && (
                        <div className="eco-submodules-row">
                          {item.subItems.map((sub) => (
                            <span key={sub} className="eco-sub-pill">
                              {sub}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
