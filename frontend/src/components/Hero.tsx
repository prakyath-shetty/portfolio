import { useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import type { Profile, ThemeMode } from '../types/portfolio';
import CosmicParticlesCanvas from './CosmicParticlesCanvas';
import {
  ArrowUpRightIcon,
  CheckIcon,
  CommandIcon,
  CopyIcon,
  FileTextIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
} from './Icons';

interface HeroProps {
  profile: Profile;
  theme: ThemeMode;
  onCopyEmail: () => void;
  onDownloadResume: () => void;
  onOpenPalette: () => void;
  onToast: (msg: string) => void;
}

const DEVELOPER_RAW = `const developer = {
  name: 'G. Prakyath S. Shetty',
  focus: [
    'Java Full-Stack Development',
    'Backend Engineering & APIs',
    'Cloud Computing & DevOps',
  ],
  stack: [
    'React.js / TypeScript',
    'Node.js / Express.js',
    'Java 21 / Spring Boot',
    'PostgreSQL / MongoDB / Docker',
  ],
  principle: 'Maintainable, secure, scalable systems.',
};`;

const AERIS_RAW = `public record AerisArchitecture(
  String frontend,
  String backend,
  String realtime,
  String database
) {
  static current = new AerisArchitecture(
    "React + TypeScript + Vite",
    "Java 21 + Spring Boot 4",
    "REST + STOMP WebSockets",
    "MongoDB + JWT + Docker"
  );
}`;

export default function Hero({
  profile,
  theme,
  onCopyEmail,
  onDownloadResume,
  onOpenPalette,
  onToast,
}: HeroProps) {
  const [codeTab, setCodeTab] = useState<'developer' | 'aeris'>('developer');
  const [codeCopied, setCodeCopied] = useState(false);
  const [showRunOutput, setShowRunOutput] = useState(false);
  const codeCardRef = useRef<HTMLDivElement | null>(null);

  const handleCodeTilt = (e: MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!codeCardRef.current) return;
    const rect = codeCardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    codeCardRef.current.style.transform = `perspective(1100px) rotateY(${(x * 12 - 3).toFixed(2)}deg) rotateX(${(-y * 10 + 1).toFixed(2)}deg)`;
  };

  const resetCodeTilt = () => {
    if (!codeCardRef.current) return;
    codeCardRef.current.style.transform = '';
  };

  const handleCopyCode = () => {
    const snippet = codeTab === 'developer' ? DEVELOPER_RAW : AERIS_RAW;
    navigator.clipboard?.writeText(snippet).catch(() => {});
    setCodeCopied(true);
    onToast(`Copied ${codeTab === 'developer' ? 'developer.ts' : 'AerisStack.java'}`);
    window.setTimeout(() => setCodeCopied(false), 1800);
  };

  return (
    <section id="home" className="cosmic-hero">
      <CosmicParticlesCanvas theme={theme} />

      <div className="cosmic-hero-grid">
        {/* Left Hero Intro */}
        <div>
          <div className="status-pill-badge">
            <span className="pulse-green-dot" />
            <span>B.E. ISE · 3rd Year (5th Sem) · Open to Internships</span>
          </div>

          <h1 className="cosmic-hero-title">
            <span className="hero-greeting-line">Hi, I&apos;m</span>
            <span className="cosmic-name-gradient">{profile.name}</span>
            <span className="cosmic-subrole">
              Building Scalable Applications.
            </span>
          </h1>

          <p className="cosmic-hero-subtitle">
            An aspiring <strong>Java Full-Stack Developer</strong> focused on
            Backend Engineering, Cloud Computing and DevOps — engineering
            reliable systems with Java, Spring Boot, REST APIs, databases, and
            Docker.
          </p>

          <div className="cosmic-hero-ctas">
            <a href="#projects" className="pill-btn-primary">
              Explore My Work
              <ArrowUpRightIcon size={15} />
            </a>

            <a href="#contact" className="pill-btn-secondary">
              Contact Me
              <ArrowUpRightIcon size={15} />
            </a>
          </div>

          <div className="hero-social-strip">
            {profile.githubUrl && (
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="social-square-btn"
                aria-label="GitHub"
                title="GitHub"
              >
                <GithubIcon size={17} />
              </a>
            )}

            {profile.linkedinUrl ? (
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="social-square-btn"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <LinkedinIcon size={17} />
              </a>
            ) : (
              <a
                href="#contact"
                className="social-square-btn"
                aria-label="Connect via Contact"
              >
                <LinkedinIcon size={17} />
              </a>
            )}

            <button
              type="button"
              className="social-square-btn"
              onClick={onCopyEmail}
              aria-label="Copy Email"
              title="Copy Email"
            >
              <MailIcon size={17} />
            </button>

            <button
              type="button"
              className="social-square-btn"
              onClick={onDownloadResume}
              aria-label="Download Resume"
              title="Download Resume"
            >
              <FileTextIcon size={17} />
            </button>

            <button
              type="button"
              className="social-square-btn"
              onClick={onOpenPalette}
              aria-label="Open Command Palette"
              title="Quick Jump (Ctrl+K)"
            >
              <CommandIcon size={16} />
            </button>
          </div>
        </div>

        {/* Right Hero 3D-Tilted Interactive Code Card */}
        <div
          className="code-card-perspective"
          onMouseMove={handleCodeTilt}
          onMouseLeave={resetCodeTilt}
        >
          <div
            ref={codeCardRef}
            className="code-card-3d"
            aria-label="Interactive developer code card"
          >
            <div className="code-card-header">
              <div className="code-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>

              <div className="code-tab-switch" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={codeTab === 'developer'}
                  className={`code-file-tab${codeTab === 'developer' ? ' active' : ''}`}
                  onClick={() => setCodeTab('developer')}
                >
                  developer.ts
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={codeTab === 'aeris'}
                  className={`code-file-tab${codeTab === 'aeris' ? ' active' : ''}`}
                  onClick={() => setCodeTab('aeris')}
                >
                  AerisStack.java
                </button>
              </div>

              <button
                type="button"
                className="code-file-tab"
                onClick={handleCopyCode}
                title="Copy snippet"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}
              >
                {codeCopied ? <CheckIcon size={12} /> : <CopyIcon size={12} />}
                <span>{codeCopied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="code-card-body-grid">
              <div className="code-line-nums" aria-hidden="true">
                {Array.from({ length: 14 }, (_, i) => (
                  <span key={i}>{i + 1}</span>
                ))}
              </div>

              {codeTab === 'developer' ? (
                <pre className="code-card-pre">
                  <span className="tok-kw">const</span>{' '}
                  <span className="tok-var">developer</span>{' '}
                  <span className="tok-punct">= {'{'}</span>
                  {'\n  '}
                  <span className="tok-key">name:</span>{' '}
                  <span className="tok-str">&apos;G. Prakyath S. Shetty&apos;</span>
                  <span className="tok-punct">,</span>
                  {'\n  '}
                  <span className="tok-key">focus:</span>{' '}
                  <span className="tok-punct">[</span>
                  {'\n    '}
                  <span className="tok-str">&apos;Java Full-Stack Development&apos;</span>
                  <span className="tok-punct">,</span>
                  {'\n    '}
                  <span className="tok-str">&apos;Backend Engineering &amp; APIs&apos;</span>
                  <span className="tok-punct">,</span>
                  {'\n    '}
                  <span className="tok-str">&apos;Cloud Computing &amp; DevOps&apos;</span>
                  <span className="tok-punct">,</span>
                  {'\n  '}
                  <span className="tok-punct">],</span>
                  {'\n  '}
                  <span className="tok-key">stack:</span>{' '}
                  <span className="tok-punct">[</span>
                  {'\n    '}
                  <span className="tok-str">&apos;React.js / TypeScript&apos;</span>
                  <span className="tok-punct">,</span>
                  {'\n    '}
                  <span className="tok-str">&apos;Node.js / Express.js&apos;</span>
                  <span className="tok-punct">,</span>
                  {'\n    '}
                  <span className="tok-str">&apos;Java 21 / Spring Boot&apos;</span>
                  <span className="tok-punct">,</span>
                  {'\n    '}
                  <span className="tok-str">&apos;PostgreSQL / MongoDB / Docker&apos;</span>
                  <span className="tok-punct">,</span>
                  {'\n  '}
                  <span className="tok-punct">],</span>
                  {'\n  '}
                  <span className="tok-key">principle:</span>{' '}
                  <span className="tok-str">
                    &apos;Maintainable, secure, scalable systems.&apos;
                  </span>
                  {'\n'}
                  <span className="tok-punct">{'}'}</span>
                </pre>
              ) : (
                <pre className="code-card-pre">
                  <span className="tok-kw">public record</span>{' '}
                  <span className="tok-type">AerisArchitecture</span>
                  <span className="tok-punct">(</span>
                  {'\n  '}
                  <span className="tok-type">String</span>{' '}
                  <span className="tok-var">frontend</span>
                  <span className="tok-punct">,</span>
                  {'\n  '}
                  <span className="tok-type">String</span>{' '}
                  <span className="tok-var">backend</span>
                  <span className="tok-punct">,</span>
                  {'\n  '}
                  <span className="tok-type">String</span>{' '}
                  <span className="tok-var">realtime</span>
                  <span className="tok-punct">,</span>
                  {'\n  '}
                  <span className="tok-type">String</span>{' '}
                  <span className="tok-var">database</span>
                  {'\n'}
                  <span className="tok-punct">) {'{'}</span>
                  {'\n  '}
                  <span className="tok-kw">static</span>{' '}
                  <span className="tok-var">current</span>{' '}
                  <span className="tok-punct">=</span>{' '}
                  <span className="tok-kw">new</span>{' '}
                  <span className="tok-type">AerisArchitecture</span>
                  <span className="tok-punct">(</span>
                  {'\n    '}
                  <span className="tok-str">&quot;React + TypeScript + Vite&quot;</span>
                  <span className="tok-punct">,</span>
                  {'\n    '}
                  <span className="tok-str">&quot;Java 21 + Spring Boot 4&quot;</span>
                  <span className="tok-punct">,</span>
                  {'\n    '}
                  <span className="tok-str">&quot;REST + STOMP WebSockets&quot;</span>
                  <span className="tok-punct">,</span>
                  {'\n    '}
                  <span className="tok-str">&quot;MongoDB + JWT + Docker&quot;</span>
                  {'\n  '}
                  <span className="tok-punct">);</span>
                  {'\n'}
                  <span className="tok-punct">{'}'}</span>
                </pre>
              )}
            </div>

            {showRunOutput && (
              <div className="code-console-drawer">
                {codeTab === 'developer'
                  ? '> output: { role: "Aspiring Java Full-Stack & Backend Engineer", college: "DSCE Bengaluru", graduation: 2028 }'
                  : '> AerisArchitecture: Migrated Node.js/Express -> Java 21 + Spring Boot 4 + MongoDB (React frontend retained)'}
              </div>
            )}

            <div className="code-card-footer">
              <span>DSCE Bengaluru · Expected 2028</span>
              <button
                type="button"
                className="code-file-tab active"
                onClick={() => setShowRunOutput((prev) => !prev)}
              >
                {showRunOutput ? '■ Hide Output' : '▶ Inspect Output'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
