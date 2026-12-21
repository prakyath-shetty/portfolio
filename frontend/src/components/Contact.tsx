import { useRef, useState } from 'react';
import type { FormEvent, MouseEvent } from 'react';
import { api } from '../services/api';
import type {
  ContactPayload,
  DataSourceMode,
  Profile,
} from '../types/portfolio';
import {
  ArrowUpRightIcon,
  CheckIcon,
  CodeIcon,
  CopyIcon,
  FileTextIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  SendIcon,
} from './Icons';

interface ContactProps {
  profile: Profile;
  dataSource: DataSourceMode;
  onCopyEmail: () => void;
  onDownloadResume: () => void;
  onToast: (message: string) => void;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const MESSAGE_PRESETS = [
  {
    label: 'Internship Opportunity',
    subject: 'Software Engineering / Backend Internship Opportunity',
    message:
      'Hi Prakyath, we reviewed your portfolio and would like to discuss a backend / Java full-stack internship opportunity.',
  },
  {
    label: 'Project Discussion',
    subject: 'Inquiry about AERIS & Backend Architecture',
    message:
      'Hi Prakyath, I would love to connect and discuss your work on AERIS and backend system design.',
  },
  {
    label: 'Resume & Profile Request',
    subject: 'Requesting Resume PDF & Availability',
    message:
      'Hi Prakyath, could you share your latest resume PDF and current internship availability?',
  },
  {
    label: 'General Connect',
    subject: 'Connecting via Portfolio',
    message:
      'Hi Prakyath, great work on your engineering projects! Would be glad to connect and stay in touch.',
  },
];

const ROLE_QUICK_PICKS = [
  { label: 'Java Full-Stack', preset: 'Internship Opportunity' },
  { label: 'Backend Engineering', preset: 'Project Discussion' },
  { label: 'Cloud & DevOps', preset: 'Internship Opportunity' },
] as const;

function handleCardSpotlight(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
}

export default function ContactSection({
  profile,
  dataSource,
  onCopyEmail,
  onDownloadResume,
  onToast,
}: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [activePreset, setActivePreset] = useState<string | null>(null);
  const [selectedRole, setSelectedRole] = useState<string>('Java Full-Stack');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [showPayload, setShowPayload] = useState(false);
  const [copied, setCopied] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);

  const emailDisplay = profile.email ?? 'your-email@example.com';
  const isPlaceholderEmail =
    emailDisplay === 'your-email@example.com' || emailDisplay === '';

  const applyPreset = (presetLabel: string, focusForm = false) => {
    const preset = MESSAGE_PRESETS.find((p) => p.label === presetLabel);
    if (!preset) return;
    setActivePreset(preset.label);
    setSubject(preset.subject);
    setMessage(preset.message);
    setErrors({});
    onToast(`Template applied: ${preset.label}`);
    if (focusForm) {
      nameInputRef.current?.focus();
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setActivePreset(null);
    setErrors({});
    setSubmitState(null);
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      next.name = 'Name must be at least 2 characters.';
    } else if (trimmedName.length > 100) {
      next.name = 'Name cannot exceed 100 characters.';
    }

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      next.email = 'Please enter a valid email address.';
    }

    if (trimmedSubject.length > 200) {
      next.subject = 'Subject cannot exceed 200 characters.';
    }

    if (trimmedMessage.length < 10) {
      next.message = 'Message must be at least 10 characters.';
    } else if (trimmedMessage.length > 5000) {
      next.message = 'Message cannot exceed 5000 characters.';
    }

    return next;
  };

  const payloadPreview: ContactPayload = {
    name: name.trim(),
    email: email.trim(),
    ...(subject.trim() ? { subject: subject.trim() } : {}),
    message: message.trim(),
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitState(null);

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.sendContactMessage(payloadPreview);
      onToast('Message sent successfully!');
      handleReset();
      setSubmitState({
        type: 'success',
        text: res.message || 'Message received successfully.',
      });
    } catch (err) {
      const errorMessage =
        err instanceof Error && err.name !== 'AbortError'
          ? err.message
          : 'Backend message service is currently offline — start the Express API server or update direct channels.';
      setSubmitState({
        type: 'error',
        text: errorMessage,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopy = () => {
    onCopyEmail();
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const isNameValid = name.trim().length >= 2 && name.trim().length <= 100;
  const isEmailValid = EMAIL_REGEX.test(email.trim());
  const isMessageValid =
    message.trim().length >= 10 && message.trim().length <= 5000;
  const hasAnyInput = Boolean(name || email || subject || message);

  return (
    <section
      id="contact"
      className="aurora-card reveal-section"
      onMouseMove={handleCardSpotlight}
    >
      <div className="aurora-section-head">
        <div>
          <h2 className="aurora-star-title">Connect</h2>
          <p className="aurora-sub">
            Open to software engineering internships across Java Full-Stack,
            Backend Engineering, and DevOps roles.
          </p>
        </div>

        <span className="status-pill-badge">
          <span className="pulse-green-dot" />
          <span>Bengaluru, India · Open to Internships</span>
        </span>
      </div>

      <div className="contact-banner-grid">
        {/* Left Bento Panel: Availability + Role Sync + Channels */}
        <div className="aurora-inner-box contact-info-panel">
          <div>
            <div className="aurora-label">Availability &amp; Focus</div>
            <div className="contact-snapshot-grid">
              <div className="about-stat-tile">
                <span>EDUCATION</span>
                <strong>B.E. ISE · 2028</strong>
              </div>
              <div className="about-stat-tile">
                <span>LOCATION</span>
                <strong>Bengaluru, IN</strong>
              </div>
              <div className="about-stat-tile">
                <span>MESSAGE API</span>
                <strong>{dataSource === 'live' ? 'Online' : 'Standby'}</strong>
              </div>
            </div>
          </div>

          <div>
            <div className="aurora-label">Direct Channels</div>
            <div className="channel-list">
              {isPlaceholderEmail ? (
                <button
                  type="button"
                  className="channel-row"
                  onClick={() => applyPreset('General Connect', true)}
                >
                  <div className="channel-left">
                    <span className="channel-icon-badge">
                      <MailIcon size={15} />
                    </span>
                    <div style={{ minWidth: 0, textAlign: 'left' }}>
                      <div className="channel-label">DIRECT MESSAGE</div>
                      <div className="channel-value">
                        Write directly via composer →
                      </div>
                    </div>
                  </div>
                  <ArrowUpRightIcon size={14} style={{ color: 'var(--accent-cyan)' }} />
                </button>
              ) : (
                <div className="channel-row">
                  <div className="channel-left">
                    <span className="channel-icon-badge">
                      <MailIcon size={15} />
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <div className="channel-label">EMAIL</div>
                      <div className="channel-value">{emailDisplay}</div>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn-ghost"
                    style={{ padding: '5px 10px', fontSize: '0.72rem' }}
                    onClick={handleCopy}
                  >
                    {copied ? <CheckIcon size={13} /> : <CopyIcon size={13} />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
              )}

              {profile.githubUrl ? (
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="channel-row"
                >
                  <div className="channel-left">
                    <span className="channel-icon-badge">
                      <GithubIcon size={15} />
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <div className="channel-label">GITHUB</div>
                      <div className="channel-value">
                        {profile.githubUrl.replace('https://', '')}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRightIcon size={14} style={{ color: 'var(--accent-cyan)' }} />
                </a>
              ) : null}

              {profile.linkedinUrl ? (
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="channel-row"
                >
                  <div className="channel-left">
                    <span className="channel-icon-badge">
                      <LinkedinIcon size={15} />
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <div className="channel-label">LINKEDIN</div>
                      <div className="channel-value">
                        {profile.linkedinUrl.replace('https://', '')}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRightIcon size={14} style={{ color: 'var(--accent-cyan)' }} />
                </a>
              ) : (
                <button
                  type="button"
                  className="channel-row"
                  onClick={() => applyPreset('General Connect', true)}
                >
                  <div className="channel-left">
                    <span className="channel-icon-badge">
                      <LinkedinIcon size={15} />
                    </span>
                    <div style={{ minWidth: 0, textAlign: 'left' }}>
                      <div className="channel-label">LINKEDIN</div>
                      <div className="channel-value">
                        Profile link pending · Send note
                      </div>
                    </div>
                  </div>
                  <ArrowUpRightIcon size={14} style={{ color: 'var(--text-muted)' }} />
                </button>
              )}

              {profile.resumeUrl ? (
                <div className="channel-row">
                  <div className="channel-left">
                    <span className="channel-icon-badge">
                      <FileTextIcon size={15} />
                    </span>
                    <div>
                      <div className="channel-label">RESUME PDF</div>
                      <div className="channel-value">Download latest PDF</div>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn-ghost"
                    style={{ padding: '5px 10px', fontSize: '0.72rem' }}
                    onClick={onDownloadResume}
                  >
                    Download
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  className="channel-row"
                  onClick={() => applyPreset('Resume & Profile Request', true)}
                >
                  <div className="channel-left">
                    <span className="channel-icon-badge">
                      <FileTextIcon size={15} />
                    </span>
                    <div style={{ minWidth: 0, textAlign: 'left' }}>
                      <div className="channel-label">RESUME PDF</div>
                      <div className="channel-value">
                        Request resume copy via composer
                      </div>
                    </div>
                  </div>
                  <ArrowUpRightIcon size={14} style={{ color: 'var(--text-muted)' }} />
                </button>
              )}
            </div>
          </div>

          <div className="contact-role-strip">
            <span className="aurora-label" style={{ marginBottom: '8px' }}>
              Quick Role Alignment (Click to Pre-Fill)
            </span>
            <div className="interests-wrap">
              {ROLE_QUICK_PICKS.map((role) => {
                const isSelected = selectedRole === role.label;
                return (
                  <button
                    key={role.label}
                    type="button"
                    className={`aurora-pill-tag${isSelected ? ' active' : ''}`}
                    onClick={() => {
                      setSelectedRole(role.label);
                      setActivePreset(role.preset);
                      setSubject(`${role.label} — Opportunity Inquiry`);
                      setMessage(
                        `Hi Prakyath, we noticed your focus in ${role.label} and would like to connect regarding an opportunity.`,
                      );
                      setErrors({});
                      nameInputRef.current?.focus();
                    }}
                  >
                    {role.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Bento Panel: Interactive Message Composer */}
        <div className="aurora-inner-box contact-form-panel">
          <div className="contact-form-top">
            <div>
              <div className="aurora-label" style={{ marginBottom: '2px' }}>
                Direct Message Composer
              </div>
              <span className="contact-endpoint-tag">
                Choose a quick starter or compose directly
              </span>
            </div>

            <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
              {hasAnyInput && (
                <button
                  type="button"
                  className="btn-ghost"
                  style={{ padding: '5px 10px', fontSize: '0.71rem' }}
                  onClick={handleReset}
                >
                  Reset
                </button>
              )}
              <button
                type="button"
                className={`btn-ghost${showPayload ? ' active-toggle' : ''}`}
                style={{ padding: '5px 10px', fontSize: '0.71rem' }}
                onClick={() => setShowPayload((prev) => !prev)}
              >
                <CodeIcon size={13} />
                {showPayload ? 'Hide JSON' : 'JSON Preview'}
              </button>
            </div>
          </div>

          <div className="quick-preset-row">
            {MESSAGE_PRESETS.map((preset) => {
              const isSelected = activePreset === preset.label;
              return (
                <button
                  key={preset.label}
                  type="button"
                  className={`quick-preset-btn${isSelected ? ' active' : ''}`}
                  onClick={() => applyPreset(preset.label)}
                >
                  {isSelected ? '✓ ' : '+ '}
                  {preset.label}
                </button>
              );
            })}
          </div>

          {submitState && (
            <div className={`form-banner ${submitState.type}`} role="status">
              <span>{submitState.text}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="contact-form-body">
            <div className="form-grid">
              <div className="form-field">
                <div className="form-label-row">
                  <label htmlFor="contact-name">NAME *</label>
                  {isNameValid && (
                    <span style={{ color: 'var(--emerald)' }}>✓ Ready</span>
                  )}
                </div>
                <input
                  ref={nameInputRef}
                  id="contact-name"
                  type="text"
                  className="form-input"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                {errors.name && (
                  <span className="field-error">{errors.name}</span>
                )}
              </div>

              <div className="form-field">
                <div className="form-label-row">
                  <label htmlFor="contact-email">EMAIL *</label>
                  {isEmailValid && (
                    <span style={{ color: 'var(--emerald)' }}>✓ Valid</span>
                  )}
                </div>
                <input
                  id="contact-email"
                  type="email"
                  className="form-input"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                {errors.email && (
                  <span className="field-error">{errors.email}</span>
                )}
              </div>
            </div>

            <div className="form-field">
              <div className="form-label-row">
                <label htmlFor="contact-subject">SUBJECT</label>
                {subject.length > 0 && <span>{subject.length}/200</span>}
              </div>
              <input
                id="contact-subject"
                type="text"
                className="form-input"
                placeholder="Internship opportunity or project discussion"
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  setActivePreset(null);
                }}
              />
              {errors.subject && (
                <span className="field-error">{errors.subject}</span>
              )}
            </div>

            <div className="form-field" style={{ flex: 1 }}>
              <div className="form-label-row">
                <label htmlFor="contact-message">MESSAGE *</label>
                <span>
                  {isMessageValid ? (
                    <span style={{ color: 'var(--emerald)' }}>✓ Valid length</span>
                  ) : (
                    message.trim().length > 0 && `${message.trim().length}/5000`
                  )}
                </span>
              </div>
              <textarea
                id="contact-message"
                className="form-textarea"
                placeholder="Share opportunity details, project inquiry, or a quick note..."
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  setActivePreset(null);
                }}
                required
              />
              {errors.message && (
                <span className="field-error">{errors.message}</span>
              )}
            </div>

            <button
              type="submit"
              className="contact-submit-btn"
              disabled={submitting}
              style={{ opacity: submitting ? 0.7 : 1 }}
            >
              <SendIcon size={15} />
              <span>{submitting ? 'Sending Message...' : 'Send Message'}</span>
              <ArrowUpRightIcon size={14} />
            </button>
          </form>

          {showPayload && (
            <pre className="payload-preview" aria-label="Live JSON payload preview">
              {`POST ${api.baseUrl}/contact\n` +
                JSON.stringify(payloadPreview, null, 2)}
            </pre>
          )}
        </div>
      </div>
    </section>
  );
}
