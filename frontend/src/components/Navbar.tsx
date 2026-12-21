import { useEffect, useState } from 'react';
import type { Profile, ThemeMode } from '../types/portfolio';
import {
  AwardIcon,
  BriefcaseIcon,
  CloseIcon,
  CodeIcon,
  CommandIcon,
  CpuIcon,
  FileTextIcon,
  GraduationCapIcon,
  HomeIcon,
  MenuIcon,
  MoonIcon,
  SendIcon,
  SunIcon,
  UserIcon,
} from './Icons';

interface NavbarProps {
  profile: Profile;
  activeSection: string;
  theme: ThemeMode;
  onSelectSection: (sectionId: string) => void;
  onToggleTheme: () => void;
  onDownloadResume: () => void;
  onOpenPalette: () => void;
}

const NAV_ITEMS = [
  { label: 'Home', href: '#home', id: 'home', Icon: HomeIcon },
  { label: 'About', href: '#about', id: 'about', Icon: UserIcon },
  { label: 'Experience', href: '#experience', id: 'experience', Icon: BriefcaseIcon },
  { label: 'Education', href: '#education', id: 'education', Icon: GraduationCapIcon },
  { label: 'Projects', href: '#projects', id: 'projects', Icon: CodeIcon },
  { label: 'Skills', href: '#skills', id: 'skills', Icon: CpuIcon },
  { label: 'Certificates', href: '#certificates', id: 'certificates', Icon: AwardIcon },
  { label: 'Contact', href: '#contact', id: 'contact', Icon: SendIcon },
];

export default function Navbar({
  profile,
  activeSection,
  theme,
  onSelectSection,
  onToggleTheme,
  onDownloadResume,
  onOpenPalette,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header className={`navbar${scrolled ? ' scrolled' : ''}`}>
        <div className="navbar-inner">
          <a
            href="#home"
            className="navbar-brand"
            aria-label="Go to top"
            onClick={() => onSelectSection('home')}
          >
            <span className="avatar-circle">
              G
              <span className="avatar-online-dot" aria-hidden="true" />
            </span>
            <span className="brand-text-col">
              <span className="brand-name">{profile.name}</span>
              <span className="brand-role">Java Full-Stack · Backend</span>
            </span>
          </a>

          <nav className="navbar-pill-dock" aria-label="Main navigation">
            {NAV_ITEMS.map(({ label, href, id, Icon }) => (
              <a
                key={id}
                href={href}
                className={`navbar-link${activeSection === id ? ' active' : ''}`}
                onClick={() => onSelectSection(id)}
              >
                <Icon size={13} />
                <span>{label}</span>
              </a>
            ))}
          </nav>

          <div className="navbar-actions">
            <button
              type="button"
              className="nav-kbd-btn"
              onClick={onOpenPalette}
              aria-label="Open command palette"
            >
              <CommandIcon size={13} />
              <span>⌘K</span>
            </button>

            <button
              type="button"
              className="icon-circle-btn"
              onClick={onToggleTheme}
              aria-label="Toggle dark or light theme"
            >
              {theme === 'cosmic' ? <SunIcon size={15} /> : <MoonIcon size={15} />}
            </button>

            <button
              type="button"
              className="resume-pill-btn"
              onClick={onDownloadResume}
            >
              <FileTextIcon size={14} />
              <span>Resume</span>
            </button>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <CloseIcon size={17} /> : <MenuIcon size={17} />}
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-drawer${mobileOpen ? ' open' : ''}`}>
        {NAV_ITEMS.map(({ label, href, id, Icon }) => (
          <a
            key={id}
            href={href}
            className={activeSection === id ? 'active' : undefined}
            onClick={() => {
              onSelectSection(id);
              setMobileOpen(false);
            }}
          >
            <Icon size={15} />
            <span>{label}</span>
          </a>
        ))}
      </div>
    </>
  );
}
