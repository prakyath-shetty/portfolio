import { useRef, useState } from 'react';
import type { FormEvent, MouseEvent } from 'react';
import { api } from '../services/api';
import type { ContactPayload, Profile } from '../types/portfolio';
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  FileTextIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  SendIcon,
} from './Icons';

interface ContactProps {
  profile: Profile;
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
    label: 'Resume Request',
    subject: 'Requesting Latest Resume PDF',
    message:
      'Hi Prakyath, could you share your latest resume PDF and internship availability?',
  },
  {
    label: 'General Connect',
    subject: 'Connecting via Portfolio',
    message:
      'Hi Prakyath, I came across your portfolio and would be glad to connect.',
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
  const [copied, setCopied] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);
  const directEmail = profile.email || 'gprakyathsshetty@gmail.com';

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

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitState(null);

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const payload: ContactPayload = {
      name: name.trim(),
      email: email.trim(),
      ...(subject.trim() ? { subject: subject.trim() } : {}),
      message: message.trim(),
    };

    setSubmitting(true);
    try {
      const res = await api.sendContactMessage(payload);
      onToast('Message sent successfully!');
      handleReset();
      setSubmitState({
        type: 'success',
        text: res.message || 'Message received successfully.',
      });
    } catch {
      setSubmitState({
        type: 'error',
        text: `Unable to deliver via the form right now. Please email directly at ${directEmail}.`,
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
            Open to software engineering internships across Full-Stack, Backend
            Engineering, and DevOps roles.
          </p>
        </div>

        <span className="status-pill-badge">
          <span className="pulse-green-dot" />
          <span>Bengaluru, India · Open to Internships</span>
        </span>
      </div>

      <div className="contact-banner-grid">
        {/* Left Bento Panel: Availability + Channels */}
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
                <span>AVAILABILITY</span>
                <strong>Internships</strong>
              </div>
            </div>
          </div>

          <div>
            <div className="aurora-label">Direct Channels</div>
            <div className="channel-list">
              <div className="channel-row">
                <a href={`mailto:${directEmail}`} className="channel-left">
                  <span className="channel-icon-badge">
                    <MailIcon size={15} />
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <div className="channel-label">EMAIL</div>
                    <div className="channel-value">{directEmail}</div>
                  </div>
                </a>
                <button
                  type="button"
                  className="btn-ghost"
                  style={{ padding: '5px 10px', fontSize: '0.72rem', flexShrink: 0 }}
                  onClick={handleCopy}
                >
                  {copied ? <CheckIcon size={13} /> : <CopyIcon size={13} />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>

              {profile.githubUrl && (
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
                  <ArrowUpRightIcon size={14} style={{ color: 'var(--accent-cyan)', flexShrink: 0 }} />
                </a>
              )}

              {profile.linkedinUrl && (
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
                      <div className="channel-value">G. Prakyath S. Shetty</div>
                    </div>
                  </div>
                  <ArrowUpRightIcon size={14} style={{ color: 'var(--accent-cyan)', flexShrink: 0 }} />
                </a>
              )}

              {profile.resumeUrl ? (
                <div className="channel-row">
                  <div className="channel-left">
                    <span className="channel-icon-badge">
                      <FileTextIcon size={15} />
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <div className="channel-label">RESUME PDF</div>
                      <div className="channel-value">Download latest PDF</div>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn-ghost"
                    style={{ padding: '5px 10px', fontSize: '0.72rem', flexShrink: 0 }}
                    onClick={onDownloadResume}
                  >
                    Download
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  className="channel-row"
                  onClick={() => applyPreset('Resume Request', true)}
                >
                  <div className="channel-left">
                    <span className="channel-icon-badge">
                      <FileTextIcon size={15} />
                    </span>
                    <div style={{ minWidth: 0, textAlign: 'left' }}>
                      <div className="channel-label">RESUME PDF</div>
                      <div className="channel-value">
                        Request resume copy via message
                      </div>
                    </div>
                  </div>
                  <ArrowUpRightIcon size={14} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                </button>
              )}
            </div>
          </div>

          <div className="contact-role-strip">
            <span className="aurora-label" style={{ marginBottom: '8px' }}>
              Quick Role Alignment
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

        {/* Right Bento Panel: Direct Message Composer */}
        <div className="aurora-inner-box contact-form-panel">
          <div className="contact-form-top">
            <div>
              <div className="aurora-label" style={{ marginBottom: '2px' }}>
                Direct Message
              </div>
              <span className="contact-endpoint-tag">
                Choose a starter topic or write your inquiry below
              </span>
            </div>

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
              {submitState.type === 'error' && (
                <a
                  href={`mailto:${directEmail}`}
                  className="aurora-project-link"
                  style={{ flexShrink: 0 }}
                >
                  Email Directly ↗
                </a>
              )}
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
        </div>
      </div>
    </section>
  );
}
