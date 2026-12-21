import { useState } from 'react';
import type { MouseEvent } from 'react';
import type { Certificate } from '../types/portfolio';
import { ArrowUpRightIcon, AwardIcon } from './Icons';

interface CertificatesProps {
  certificates: Certificate[];
}

function handleCardSpotlight(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
}

function getCertCode(issuer: string): string {
  const lower = issuer.toLowerCase();
  if (lower.includes('flyrank')) return 'FA';
  if (lower.includes('nptel')) return 'NP';
  return issuer.slice(0, 2).toUpperCase();
}

export default function CertificatesSection({
  certificates,
}: CertificatesProps) {
  const [selectedId, setSelectedId] = useState<number>(
    certificates[0]?.id ?? 1,
  );

  const visibleCerts = certificates.slice(0, 2);
  const activeCert =
    visibleCerts.find((c) => c.id === selectedId) ?? visibleCerts[0];

  return (
    <section
      id="certificates"
      className="aurora-card reveal-section"
      onMouseMove={handleCardSpotlight}
    >
      <div className="aurora-section-head">
        <div>
          <h2 className="aurora-star-title">Certifications</h2>
          <p className="aurora-sub">
            Completed certifications and coursework in backend engineering and
            database management.
          </p>
        </div>
      </div>

      <div className="cert-grid">
        {visibleCerts.map((cert, index) => {
          const isSelected = cert.id === activeCert?.id;
          const verifyUrl = cert.credentialUrl ?? cert.certificateUrl;

          return (
            <article
              key={cert.id}
              className={`cert-card cert-interactive-card${isSelected ? ' selected' : ''}`}
              onClick={() => setSelectedId(cert.id)}
            >
              <div>
                <div className="cert-card-top">
                  <div className="cert-brand-group">
                    <span className="cert-monogram">
                      {getCertCode(cert.issuer)}
                    </span>
                    <div>
                      <span className="cert-index">
                        0{index + 1} · {cert.periodLabel ?? 'CREDENTIAL'}
                      </span>
                      <div className="cert-issuer-line">{cert.issuer}</div>
                    </div>
                  </div>

                  <span className="cert-completed-pill">
                    <AwardIcon size={13} />
                    {cert.badgeText ?? 'Completed'}
                  </span>
                </div>

                <h3 className="cert-card-title">{cert.name}</h3>

                {cert.description && (
                  <p className="cert-card-desc">{cert.description}</p>
                )}
              </div>

              <div className="cert-card-bottom">
                {cert.topics && cert.topics.length > 0 && (
                  <div className="cert-topics-row">
                    {cert.topics.map((topic) => (
                      <span key={topic} className="cert-topic-chip">
                        {topic}
                      </span>
                    ))}
                  </div>
                )}

                {verifyUrl ? (
                  <a
                    href={verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="aurora-project-link"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Verify
                    <ArrowUpRightIcon size={12} />
                  </a>
                ) : (
                  cert.credentialNote && (
                    <span className="cert-note-text">
                      {cert.credentialNote}
                    </span>
                  )
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
