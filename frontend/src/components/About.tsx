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

function parseTopicNode(raw: string): {
  title: string;
  subItems: string[];
  glyph: string;
  jumpKeyword: string;
} {
  const parenMatch = /^([^(]+)\(([^)]+)\)$/.exec(raw.trim());
  const rawTitle = parenMatch ? parenMatch[1].trim() : raw.trim();
  const hasCommaList = !parenMatch && raw.includes(',');
  const subItems = parenMatch
    ? parenMatch[2]
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
    : hasCommaList
      ? raw
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean)
      : [];

  const cleanWords = rawTitle
    .replaceAll(',', ' ')
    .replaceAll('&', ' ')
    .replaceAll('/', ' ')
    .split(/\s+/)
    .filter(Boolean);

  const title = hasCommaList
    ? `${cleanWords[0] ?? 'Systems'} & Networking`
    : rawTitle;

  const glyph =
    cleanWords.length >= 2
      ? `${cleanWords[0][0]}${cleanWords[1][0]}`.toUpperCase()
      : rawTitle.slice(0, 2).toUpperCase();

  return {
    title,
    subItems,
    glyph,
    jumpKeyword: cleanWords[0] ?? rawTitle,
  };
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

      {/* Clean 2-Column Bento: Narrative + Core Interests */}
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
            <span>Select any interest to switch focus track below.</span>
            <a href="#projects" className="aurora-project-link">
              View Projects
              <ArrowUpRightIcon size={12} />
            </a>
          </div>
        </div>
      </div>

      {/* Clean Interactive Career Direction Explorer */}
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
                  const node = parseTopicNode(item);
                  const hasSubModules = node.subItems.length > 0;

                  return (
                    <div
                      key={item}
                      className={`eco-node-card${hasSubModules ? ' expanded' : ''}`}
                    >
                      <div className="eco-node-top">
                        <button
                          type="button"
                          className="eco-node-main"
                          onClick={() => {
                            if (onQuickJumpSkill) {
                              onQuickJumpSkill(node.jumpKeyword);
                            }
                          }}
                        >
                          <span className="eco-node-glyph">{node.glyph}</span>
                          <span className="eco-node-title">{node.title}</span>
                        </button>

                        {onQuickJumpSkill && (
                          <button
                            type="button"
                            className="eco-jump-btn"
                            onClick={() => onQuickJumpSkill(node.jumpKeyword)}
                            aria-label={`Inspect ${node.title} in Skills`}
                          >
                            <ArrowUpRightIcon size={12} />
                          </button>
                        )}
                      </div>

                      {hasSubModules && (
                        <div className="eco-submodules-row">
                          {node.subItems.map((sub) => (
                            <button
                              key={sub}
                              type="button"
                              className="eco-sub-pill"
                              onClick={() => {
                                if (onQuickJumpSkill) {
                                  onQuickJumpSkill(sub.split(' ')[0]);
                                }
                              }}
                            >
                              {sub}
                            </button>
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
