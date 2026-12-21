import type { Profile } from '../types/portfolio';
import { ArrowUpRightIcon } from './Icons';

interface FooterProps {
  profile: Profile;
  onOpenPalette: () => void;
}

export default function Footer({ profile, onOpenPalette }: FooterProps) {
  return (
    <footer className="aurora-card">
      <div className="aurora-footer-card">
        <div>
          © {new Date().getFullYear()} <strong>{profile.name}</strong> ·{' '}
          {profile.location ?? 'Karnataka, India'}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn-ghost"
            style={{ padding: '5px 10px', fontSize: '0.72rem' }}
            onClick={onOpenPalette}
          >
            Quick Jump <kbd className="kbd-badge">Ctrl K</kbd>
          </button>

          <a href="#home" className="aurora-project-link">
            Top
            <ArrowUpRightIcon size={13} />
          </a>
        </div>
      </div>
    </footer>
  );
}
