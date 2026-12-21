import { useCallback, useEffect, useMemo, useState } from 'react';
import About from './components/About';
import CertificatesSection from './components/Certificates';
import CommandPalette from './components/CommandPalette';
import ContactSection from './components/Contact';
import EducationSection from './components/Education';
import ExperienceSection from './components/Experience';
import Footer from './components/Footer';
import Hero from './components/Hero';
import { ArrowUpRightIcon, CheckIcon } from './components/Icons';
import Navbar from './components/Navbar';
import ProjectModal from './components/ProjectModal';
import Projects from './components/Projects';
import Skills from './components/Skills';
import {
  ALLOWED_PROJECT_SLUGS,
  enrichProject,
  FALLBACK_CERTIFICATES,
  FALLBACK_EDUCATION,
  FALLBACK_EXPERIENCE,
  FALLBACK_PROFILE,
  FALLBACK_PROJECTS,
} from './data/portfolioData';
import { api } from './services/api';
import type {
  Certificate,
  DataSourceMode,
  Education,
  EnrichedProject,
  Experience,
  Profile,
  Project,
  ThemeMode,
} from './types/portfolio';

const SECTION_IDS = [
  'home',
  'about',
  'experience',
  'education',
  'projects',
  'skills',
  'certificates',
  'contact',
];

function sortProjectsBySpec(items: Project[]): Project[] {
  const allowed = items.filter((p) => ALLOWED_PROJECT_SLUGS.includes(p.slug));
  const source = allowed.length ? allowed : FALLBACK_PROJECTS;

  return ALLOWED_PROJECT_SLUGS.map((slug) => {
    const fromSource = source.find((p) => p.slug === slug);
    const fromFallback = FALLBACK_PROJECTS.find((p) => p.slug === slug)!;
    return fromSource ?? fromFallback;
  });
}

function App() {
  const [profile, setProfile] = useState<Profile>(FALLBACK_PROFILE);
  const [rawProjects, setRawProjects] = useState<Project[]>(FALLBACK_PROJECTS);
  const [experiences, setExperiences] =
    useState<Experience[]>(FALLBACK_EXPERIENCE);
  const [education] = useState<Education[]>(FALLBACK_EDUCATION);
  const [certificates] = useState<Certificate[]>(FALLBACK_CERTIFICATES);

  const [dataSource, setDataSource] = useState<DataSourceMode>('checking');
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);

  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [activeProject, setActiveProject] = useState<EnrichedProject | null>(
    null,
  );
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = window.localStorage.getItem('portfolio-theme');
    return saved === 'light' ? 'light' : 'cosmic';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: ThemeMode = prev === 'cosmic' ? 'light' : 'cosmic';
      setToastMessage(
        next === 'cosmic' ? 'Theme: Cosmic Dark' : 'Theme: Daylight',
      );
      return next;
    });
  }, []);

  const projects = useMemo(
    () => sortProjectsBySpec(rawProjects).map(enrichProject),
    [rawProjects],
  );

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const checkHealth = useCallback(async (): Promise<boolean> => {
    setDataSource('checking');
    try {
      const health = await api.getHealth();
      if (health.success) {
        setDataSource('live');
        return true;
      }
      setDataSource('snapshot');
      return false;
    } catch {
      setDataSource('snapshot');
      return false;
    }
  }, []);

  useEffect(() => {
    let active = true;

    const hydratePortfolio = async () => {
      const [healthRes, profileRes, projectsRes, experienceRes] =
        await Promise.allSettled([
          api.getHealth(),
          api.getProfile(),
          api.getProjects(),
          api.getExperience(),
        ]);

      if (!active) return;

      if (healthRes.status === 'fulfilled' && healthRes.value.success) {
        setDataSource('live');
      } else {
        setDataSource('snapshot');
      }

      if (profileRes.status === 'fulfilled' && profileRes.value.data) {
        setProfile((prev) => ({
          ...prev,
          email: profileRes.value.data.email || prev.email,
          githubUrl: profileRes.value.data.githubUrl || prev.githubUrl,
          linkedinUrl: profileRes.value.data.linkedinUrl || prev.linkedinUrl,
          resumeUrl: profileRes.value.data.resumeUrl || prev.resumeUrl,
          profileImageUrl:
            profileRes.value.data.profileImageUrl || prev.profileImageUrl,
        }));
      }

      if (projectsRes.status === 'fulfilled' && projectsRes.value.data?.length) {
        setRawProjects(projectsRes.value.data);
      }

      if (
        experienceRes.status === 'fulfilled' &&
        experienceRes.value.data?.length
      ) {
        setExperiences(experienceRes.value.data);
      }
    };

    void hydratePortfolio();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let rafId = 0;

    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        if (docHeight > 0) {
          setScrollProgress(
            Math.min(1, Math.max(0, window.scrollY / docHeight)),
          );
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0 },
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08 },
    );

    document.querySelectorAll('.reveal-section').forEach((el) => {
      revealObserver.observe(el);
    });

    return () => {
      sectionObserver.disconnect();
      revealObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const handleGlobalKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, []);

  const handleCopyEmail = useCallback(() => {
    const targetEmail = profile.email ?? 'your-email@example.com';
    if (targetEmail === 'your-email@example.com' || !targetEmail) {
      showToast('Use the Contact form below to send a direct message.');
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    navigator.clipboard?.writeText(targetEmail).catch(() => {});
    showToast(`Copied ${targetEmail} to clipboard`);
  }, [profile.email, showToast]);

  const handleDownloadResume = useCallback(() => {
    if (profile.resumeUrl) {
      window.open(profile.resumeUrl, '_blank', 'noreferrer');
      return;
    }
    showToast('Resume PDF available on request via Contact.');
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  }, [profile.resumeUrl, showToast]);

  const handleCheckHealthWithToast = useCallback(async () => {
    const ok = await checkHealth();
    showToast(
      ok
        ? 'Backend API & PostgreSQL are online.'
        : 'Backend offline — static portfolio snapshot active.',
    );
    return ok;
  }, [checkHealth, showToast]);

  const handleQuickJumpSkill = useCallback((skillName: string) => {
    setSelectedSkill(skillName);
    document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <>
      <div className="scroll-progress-track" aria-hidden="true">
        <div
          className="scroll-progress-bar"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      <Navbar
        profile={profile}
        activeSection={activeSection}
        theme={theme}
        onSelectSection={setActiveSection}
        onToggleTheme={toggleTheme}
        onDownloadResume={handleDownloadResume}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <main>
        <Hero
          profile={profile}
          theme={theme}
          onCopyEmail={handleCopyEmail}
          onDownloadResume={handleDownloadResume}
          onOpenPalette={() => setPaletteOpen(true)}
          onToast={showToast}
        />

        <div className="aurora-flow-canvas">
          <div className="aurora-stack">
            <About onQuickJumpSkill={handleQuickJumpSkill} />

            <ExperienceSection experiences={experiences} />

            <EducationSection education={education} />

            <Projects
              projects={projects}
              selectedSkill={selectedSkill}
              onClearSkill={() => setSelectedSkill(null)}
              onInspectProject={setActiveProject}
            />

            <Skills
              projects={projects}
              selectedSkill={selectedSkill}
              onSelectSkill={setSelectedSkill}
              onInspectProject={setActiveProject}
            />

            <CertificatesSection certificates={certificates} />

            <ContactSection
              profile={profile}
              dataSource={dataSource}
              onCopyEmail={handleCopyEmail}
              onDownloadResume={handleDownloadResume}
              onToast={showToast}
            />

            <Footer
              profile={profile}
              dataSource={dataSource}
              onOpenPalette={() => setPaletteOpen(true)}
            />
          </div>
        </div>
      </main>

      {activeProject && (
        <ProjectModal
          key={activeProject.slug}
          project={activeProject}
          allProjects={projects}
          isLiveApi={dataSource === 'live'}
          onClose={() => setActiveProject(null)}
          onSelectProject={setActiveProject}
        />
      )}

      {paletteOpen && (
        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          projects={projects}
          profile={profile}
          onSelectProject={setActiveProject}
          onCopyEmail={handleCopyEmail}
          onCheckHealth={() => void handleCheckHealthWithToast()}
          onToggleTheme={toggleTheme}
        />
      )}

      {scrollProgress > 0.14 && (
        <a
          href="#home"
          className="floating-top-btn"
          aria-label="Back to top"
        >
          <span>Top</span>
          <ArrowUpRightIcon size={13} />
        </a>
      )}

      {toastMessage && (
        <div className="toast" role="status" aria-live="polite">
          <CheckIcon size={14} />
          <span>{toastMessage}</span>
        </div>
      )}
    </>
  );
}

export default App;
