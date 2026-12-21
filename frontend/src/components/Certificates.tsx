import { useState } from 'react';
import type { MouseEvent } from 'react';
import type { Certificate } from '../types/portfolio';
import { ArrowUpRightIcon, ShieldCheckIcon } from './Icons';

interface CertificatesProps {
  certificates: Certificate[];
}

const CERT_TOPICS: Record<string, string[]> = {
  flyrankai: ['Backend Engineering', 'REST API Development', 'Structured Data'],
  nptel: ['Relational Modeling', 'Normalization', 'SQL Querying', 'Transactions & Indexing'],
};

function handleCardSpotlight(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
}

function getIssuerMeta(issuer: string): { code: string; topics: string[] } {
  const lower = issuer.toLowerCase();
  if (lower.includes('flyrank')) {
    return { code: 'FA', topics: CERT_TOPICS.flyrankai };
  }
  if (lower.includes('nptel')) {
    return { code: 'NP', topics: CERT_TOPICS.nptel };
  }
  return { code: issuer.slice(0, 2).toUpperCase(), topics: [] };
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
  const activeMeta = activeCert ? getIssuerMeta(activeCert.issuer) : null;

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
            Select a credential card to inspect its verified scope and key
            topics covered.
          </p>
        </div>
      </div>

      <div className="cert-grid">
        {visibleCerts.map((cert, index) => {
          const isSelected = cert.id === activeCert?.id;
          const verifyUrl = cert.credentialUrl ?? cert.certificateUrl;
          const meta = getIssuerMeta(cert.issuer);

          return (
            <article
              key={cert.id}
              className={`cert-card cert-interactive-card${isSelected ? ' selected' : ''}`}
              onClick={() => setSelectedId(cert.id)}
            >
              <div>
                <div className="cert-card-top">
                  <div className="cert-brand-group">
                    <span className="cert-monogram">{meta.code}</span>
                    <div>
                      <span className="cert-index">0{index + 1} · VERIFIED</span>
                      <div className="cert-issuer-line">{cert.issuer}</div>
                    </div>
                  </div>

                  <span className="cert-verified-pill">
                    <ShieldCheckIcon size={13} />
                    Completed
                  </span>
                </div>

                <h3 className="cert-card-title">{cert.name}</h3>

                {cert.description && (
                  <p className="cert-card-desc">{cert.description}</p>
                )}
              </div>

              <div className="cert-card-bottom">
                <div className="cert-topics-row">
                  {meta.topics.map((topic) => (
                    <span key={topic} className="cert-topic-chip">
                      {topic}
                    </span>
                  ))}
                </div>

                {verifyUrl && (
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
                )}
              </div>
            </article>
          );
        })}
      </div>

      {activeCert && activeMeta && (
        <div className="cert-inspector-bar">
          <div>
            <span className="aurora-label" style={{ marginBottom: '2px' }}>
              Selected Credential
            </span>
            <strong style={{ fontSize: '0.94rem', color: 'var(--text)' }}>
              {activeCert.name} — {activeCert.issuer}
            </strong>
          </div>

          <span className="kbd-badge">
            {activeCert.credentialUrl || activeCert.certificateUrl
              ? 'Credential link verified'
              : 'Verification link available upon request'}
          </span>
        </div>
      )}
    </section>
  );
}
