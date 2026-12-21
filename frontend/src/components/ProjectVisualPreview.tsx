import { useState } from 'react';
import type { EnrichedProject } from '../types/portfolio';

interface ProjectVisualPreviewProps {
  project: EnrichedProject;
  variant?: 'card' | 'modal';
  onClick?: () => void;
}

const CHROME_META: Record<
  string,
  { path: string; badge: string; label: string }
> = {
  aeris: {
    path: 'aeris://command-dispatch · ws/stomp',
    badge: 'JAVA 21 · SPRING BOOT 4',
    label: 'Interface & Architecture Preview',
  },
  'cryptocurrency-portfolio-tracker': {
    path: 'crypto-tracker://markets · coingecko-rest',
    badge: 'REACT · EXPRESS · POSTGRES',
    label: 'Market & Portfolio Preview',
  },
  'usage-metering-billing-system': {
    path: 'metering-api://POST /api/v1/usage-events',
    badge: 'HMAC-SHA256 · IDEMPOTENT',
    label: 'Backend Pipeline Preview',
  },
};

function AerisGraphic() {
  return (
    <div className="visual-scene visual-scene-aeris" aria-hidden="true">
      <svg
        viewBox="0 0 480 230"
        className="visual-svg-canvas"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="aerisRadar" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(34, 211, 238, 0.28)" />
            <stop offset="70%" stopColor="rgba(34, 211, 238, 0.04)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
          <linearGradient id="aerisRoute" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#fb7185" />
            <stop offset="50%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>
        </defs>

        {/* Subtle Leaflet-inspired coordinate grid */}
        <g stroke="rgba(148, 163, 184, 0.1)" strokeWidth="1">
          <line x1="0" y1="46" x2="480" y2="46" />
          <line x1="0" y1="92" x2="480" y2="92" />
          <line x1="0" y1="138" x2="480" y2="138" />
          <line x1="0" y1="184" x2="480" y2="184" />
          <line x1="96" y1="0" x2="96" y2="230" />
          <line x1="192" y1="0" x2="192" y2="230" />
          <line x1="288" y1="0" x2="288" y2="230" />
          <line x1="384" y1="0" x2="384" y2="230" />
        </g>

        {/* Radar zone */}
        <circle cx="176" cy="118" r="76" fill="url(#aerisRadar)" />
        <circle
          cx="176"
          cy="118"
          r="56"
          stroke="rgba(34, 211, 238, 0.25)"
          strokeDasharray="4 4"
        />
        <circle
          cx="176"
          cy="118"
          r="30"
          stroke="rgba(251, 113, 133, 0.4)"
          strokeWidth="1.2"
        />

        {/* Dispatch arc from SOS beacon to Authority Hub & Nearby Resource */}
        <path
          d="M176 118 Q 252 54 336 88"
          stroke="url(#aerisRoute)"
          strokeWidth="2"
          strokeDasharray="5 4"
        />
        <path
          d="M176 118 Q 232 166 322 156"
          stroke="rgba(34, 211, 238, 0.55)"
          strokeWidth="1.6"
        />

        {/* SOS Beacon */}
        <circle cx="176" cy="118" r="8" fill="#fb7185" />
        <circle cx="176" cy="118" r="15" stroke="#fb7185" strokeOpacity="0.45" />

        {/* Resource & Authority Nodes */}
        <rect
          x="294"
          y="64"
          width="156"
          height="42"
          rx="8"
          fill="rgba(10, 14, 28, 0.86)"
          stroke="rgba(34, 211, 238, 0.4)"
        />
        <circle cx="310" cy="85" r="4" fill="#22d3ee" />
        <text x="322" y="82" fill="#e2e8f0" fontSize="10" fontWeight="700">
          Authority Console
        </text>
        <text x="322" y="96" fill="#94a3b8" fontSize="8.5" fontFamily="monospace">
          RBAC · JWT · STOMP Feed
        </text>

        <rect
          x="294"
          y="132"
          width="156"
          height="42"
          rx="8"
          fill="rgba(10, 14, 28, 0.86)"
          stroke="rgba(168, 85, 247, 0.35)"
        />
        <circle cx="310" cy="153" r="4" fill="#a855f7" />
        <text x="322" y="150" fill="#e2e8f0" fontSize="10" fontWeight="700">
          AI Triage &amp; Resources
        </text>
        <text x="322" y="164" fill="#94a3b8" fontSize="8.5" fontFamily="monospace">
          Ollama · Leaflet · MongoDB
        </text>

        {/* Bottom overlay tags */}
        <rect
          x="18"
          y="18"
          width="124"
          height="24"
          rx="6"
          fill="rgba(251, 113, 133, 0.16)"
          stroke="rgba(251, 113, 133, 0.4)"
        />
        <text x="28" y="34" fill="#fda4af" fontSize="9.5" fontFamily="monospace">
          SOS · GPS INCIDENT
        </text>

        <rect
          x="18"
          y="186"
          width="144"
          height="24"
          rx="6"
          fill="rgba(34, 211, 238, 0.12)"
          stroke="rgba(34, 211, 238, 0.32)"
        />
        <text x="28" y="202" fill="#a5f3fc" fontSize="9" fontFamily="monospace">
          EN · ಕನ್ನಡ · हिन्दी
        </text>
      </svg>
    </div>
  );
}

function CryptoGraphic() {
  return (
    <div className="visual-scene visual-scene-crypto" aria-hidden="true">
      <svg
        viewBox="0 0 480 230"
        className="visual-svg-canvas"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="cryptoFill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(34, 211, 238, 0.3)" />
            <stop offset="100%" stopColor="rgba(34, 211, 238, 0)" />
          </linearGradient>
        </defs>

        {/* Left chart card */}
        <rect
          x="18"
          y="18"
          width="278"
          height="194"
          rx="10"
          fill="rgba(10, 14, 28, 0.8)"
          stroke="rgba(168, 85, 247, 0.24)"
        />
        <text x="34" y="40" fill="#94a3b8" fontSize="9" fontFamily="monospace">
          PORTFOLIO MARKET TRACKER
        </text>
        <text x="34" y="57" fill="#f8fafc" fontSize="12" fontWeight="700">
          CoinGecko REST Sync · PostgreSQL
        </text>

        {/* Grid lines */}
        <line x1="34" y1="95" x2="280" y2="95" stroke="rgba(148,163,184,0.1)" />
        <line x1="34" y1="135" x2="280" y2="135" stroke="rgba(148,163,184,0.1)" />
        <line x1="34" y1="175" x2="280" y2="175" stroke="rgba(148,163,184,0.1)" />

        {/* Trend area */}
        <path
          d="M34 168 C 68 156, 86 122, 118 128 C 148 134, 166 92, 198 98 C 228 104, 250 74, 280 80 L 280 190 L 34 190 Z"
          fill="url(#cryptoFill)"
        />
        <path
          d="M34 168 C 68 156, 86 122, 118 128 C 148 134, 166 92, 198 98 C 228 104, 250 74, 280 80"
          stroke="#22d3ee"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="280" cy="80" r="4" fill="#34d399" />

        {/* Right asset & news stack */}
        {[
          { y: 18, sym: 'BTC', sub: 'Market Feed', color: '#fbbf24' },
          { y: 84, sym: 'ETH', sub: 'Holdings Track', color: '#60a5fa' },
          { y: 150, sym: 'NEWS', sub: 'Crypto Headlines', color: '#a855f7' },
        ].map((row) => (
          <g key={row.sym}>
            <rect
              x="310"
              y={row.y}
              width="152"
              height="62"
              rx="10"
              fill="rgba(10, 14, 28, 0.8)"
              stroke="rgba(34, 211, 238, 0.22)"
            />
            <circle cx="330" cy={row.y + 31} r="8" fill={row.color} fillOpacity="0.22" />
            <circle cx="330" cy={row.y + 31} r="3.5" fill={row.color} />
            <text x="348" y={row.y + 27} fill="#f8fafc" fontSize="10.5" fontWeight="700">
              {row.sym}
            </text>
            <text x="348" y={row.y + 42} fill="#94a3b8" fontSize="8.5" fontFamily="monospace">
              {row.sub}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

function MeteringGraphic() {
  return (
    <div className="visual-scene visual-scene-metering" aria-hidden="true">
      <svg
        viewBox="0 0 480 230"
        className="visual-svg-canvas"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Pipeline stages */}
        {[
          { x: 18, title: '01 INGEST', sub: 'Usage Event', border: 'rgba(96, 165, 250, 0.45)' },
          { x: 132, title: '02 VERIFY', sub: 'HMAC-SHA256', border: 'rgba(52, 211, 153, 0.45)' },
          { x: 246, title: '03 GUARD', sub: 'Idempotency', border: 'rgba(34, 211, 238, 0.45)' },
          { x: 360, title: '04 BILLING', sub: 'PostgreSQL', border: 'rgba(168, 85, 247, 0.45)' },
        ].map((stage, i) => (
          <g key={stage.title}>
            <rect
              x={stage.x}
              y="22"
              width="102"
              height="62"
              rx="9"
              fill="rgba(10, 14, 28, 0.86)"
              stroke={stage.border}
            />
            <text x={stage.x + 12} y="44" fill="#22d3ee" fontSize="8.5" fontFamily="monospace">
              {stage.title}
            </text>
            <text x={stage.x + 12} y="64" fill="#f8fafc" fontSize="10" fontWeight="700">
              {stage.sub}
            </text>
            {i < 3 && (
              <path
                d={`M${stage.x + 104} 53 L${stage.x + 113} 53`}
                stroke="#64748b"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            )}
          </g>
        ))}

        {/* JSON webhook verification block */}
        <rect
          x="18"
          y="102"
          width="444"
          height="110"
          rx="10"
          fill="rgba(6, 9, 19, 0.92)"
          stroke="rgba(34, 211, 238, 0.24)"
        />
        <text x="34" y="124" fill="#64748b" fontSize="9" fontFamily="monospace">
          // Webhook Signature &amp; Idempotency Verification
        </text>
        <text x="34" y="146" fill="#c084fc" fontSize="10" fontFamily="monospace">
          POST <tspan fill="#e2e8f0">/api/v1/webhooks/usage</tspan>{' '}
          <tspan fill="#34d399">→ 200 OK</tspan>
        </text>
        <text x="34" y="168" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">
          {'{ "signature": "hmac-sha256", "idempotencyKey": "checked" }'}
        </text>
        <text x="34" y="190" fill="#22d3ee" fontSize="9.5" fontFamily="monospace">
          container: docker-compose · postgres · express-api
        </text>
      </svg>
    </div>
  );
}

export default function ProjectVisualPreview({
  project,
  variant = 'card',
  onClick,
}: ProjectVisualPreviewProps) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const meta = CHROME_META[project.slug] ?? {
    path: `project://${project.slug}`,
    badge: project.status,
    label: 'System Preview',
  };

  const hasImage = Boolean(project.imageUrl) && failedUrl !== project.imageUrl;

  const content = (
    <div className={`project-media-frame ${variant}`}>
      <div className="project-media-chrome">
        <div className="code-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="project-media-path">{meta.path}</span>
        <span className="project-media-badge">
          {hasImage ? 'SCREENSHOT' : meta.badge}
        </span>
      </div>

      <div className="project-media-stage">
        {hasImage ? (
          <img
            src={project.imageUrl ?? ''}
            alt={`${project.title} application preview`}
            className="project-media-img"
            loading="lazy"
            onError={() => setFailedUrl(project.imageUrl)}
          />
        ) : project.slug === 'aeris' ? (
          <AerisGraphic />
        ) : project.slug === 'cryptocurrency-portfolio-tracker' ? (
          <CryptoGraphic />
        ) : (
          <MeteringGraphic />
        )}

        <div className="project-media-caption">
          <span>{hasImage ? 'Live Interface Screenshot' : meta.label}</span>
          {variant === 'card' && (
            <span className="project-media-cta">Open Case Study ↗</span>
          )}
        </div>
      </div>
    </div>
  );

  if (onClick) {
    return (
      <button
        type="button"
        className="project-media-trigger"
        onClick={onClick}
        aria-label={`Inspect ${project.title} preview and architecture`}
      >
        {content}
      </button>
    );
  }

  return content;
}
