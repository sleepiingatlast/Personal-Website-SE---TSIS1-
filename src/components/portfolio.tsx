import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  BookOpen,
  Camera,
  Dice5,
  Github,
  GraduationCap,
  Mail,
  MapPin,
  School,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  content,
  languages,
  sectionIds,
  socialLinks,
  type Language,
} from "@/lib/portfolio-content";
import portrait from "@/assets/sandugash-portrait.png.asset.json";

function Section({
  id,
  number,
  label,
  title,
  children,
}: {
  id: string;
  number: string;
  label: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="content-section">
      <div className="section-kicker">
        <span className="section-number">{number}</span>
        <span>{label}</span>
      </div>
      <h2 className="section-heading">{title}</h2>
      {children}
    </section>
  );
}

export function Portfolio() {
  const [language, setLanguage] = useState<Language>("en");
  const [activeSection, setActiveSection] = useState<string>("home");
  const t = content[language];

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        const first = visible[0];
        if (first) setActiveSection(first.target.id);
      },
      { rootMargin: "-5% 0px -65% 0px", threshold: 0 },
    );
    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="portfolio-layout fade-in">
      <aside className="profile-sidebar">
        <div className="profile-header">
          <img
            src={portrait.url}
            alt={t.portraitAlt}
            width="138"
            height="138"
            className="portrait"
          />
          <div className="min-w-0">
            <h1 className="profile-name">{t.name}</h1>
            <p className="profile-tagline">{t.tagline}</p>
            <p className="profile-location">
              <MapPin size={12} aria-hidden="true" />
              {t.location}
            </p>
          </div>
        </div>
        <nav className="sidebar-nav" aria-label={t.nav[0]}>
          {sectionIds.map((id, i) => (
            <a
              key={id}
              href={`#${id}`}
              data-active={activeSection === id}
              aria-current={activeSection === id ? "location" : undefined}
              onClick={() => setActiveSection(id)}
            >
              <span className="nav-marker" />
              {t.nav[i]}
            </a>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="language-controls" role="group" aria-label={t.languageLabel}>
            {languages.map((lang, i) => (
              <span key={lang} className="inline-flex items-center gap-1">
                <Button
                  variant="ghost"
                  className="language-button"
                  aria-pressed={language === lang}
                  onClick={() => setLanguage(lang)}
                  lang={lang}
                >
                  {lang.toUpperCase()}
                </Button>
                {i < 2 && (
                  <span className="language-divider" aria-hidden="true">
                    |
                  </span>
                )}
              </span>
            ))}
          </div>
          <div className="sidebar-socials">
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
            >
              <Github size={18} />
            </a>
            <a href={socialLinks.email} aria-label={t.emailLabel} title={t.emailLabel}>
              <Mail size={19} />
            </a>
          </div>
        </div>
      </aside>
      <main className="main-column">
        <section id="home" className="intro-section">
          <p className="eyebrow">{t.greeting}</p>
          <h2 className="intro-heading">{t.headline}</h2>
          <p className="body-copy">{t.intro}</p>
          <p className="intro-end">{t.introEnd}</p>
          <div className="intro-actions">
            <Button asChild size="sm">
              <a href="#contact">
                {t.contactCta}
                <ArrowRight size={14} />
              </a>
            </Button>
            <a href="#projects" className="text-link">
              {t.projectsCta}
              <ArrowDown size={13} />
            </a>
          </div>
        </section>
        <Section id="education" number="01" label={t.nav[1] ?? ""} title={t.education}>
          <div className="education-item">
            <span className="education-icon">
              <GraduationCap size={19} />
            </span>
            <div className="min-w-0">
              <h3 className="education-title">{t.university}</h3>
              <p className="education-detail">{t.degree}</p>
            </div>
            <span className="academic-badge">{t.current}</span>
          </div>
          <div className="education-item">
            <span className="education-icon">
              <School size={17} />
            </span>
            <div className="min-w-0">
              <h3 className="education-title">{t.school}</h3>
              <p className="education-detail">{t.schoolLevel}</p>
            </div>
          </div>
        </Section>
        <Section id="projects" number="02" label={t.nav[2] ?? ""} title={t.projects}>
          <p className="body-copy">{t.projectsIntro}</p>
          <p className="eyebrow mt-7">{t.subjectsLabel}</p>
          <ul className="subject-list">
            {t.subjects.map((subject) => (
              <li className="subject" key={subject}>
                {subject}
              </li>
            ))}
          </ul>
          <p className="eyebrow">{t.selectedLabel}</p>
          <div className="project-list">
            {t.projectItems.map((project, i) => (
              <article className="project-item" key={i}>
                <span className="project-index">0{i + 1}</span>
                <div className="min-w-0">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <p className="project-category">{project.category}</p>
                </div>
              </article>
            ))}
          </div>
        </Section>
        <Section id="activities" number="03" label={t.nav[3] ?? ""} title={t.activities}>
          <p className="body-copy">{t.activitiesIntro}</p>
          <ul className="hobby-list">
            {[Camera, Dice5, BookOpen].map((Icon, i) => (
              <li key={i} className="hobby">
                <Icon size={17} />
                {t.hobbies[i]}
              </li>
            ))}
          </ul>
          <div className="future-note">
            <h3 className="eyebrow">{t.futureLabel}</h3>
            <p>{t.future}</p>
          </div>
        </Section>
        <Section id="contact" number="04" label={t.nav[4] ?? ""} title={t.contact}>
          <p className="body-copy">{t.contactIntro}</p>
          <div className="contact-links">
            <a href={socialLinks.email}>
              <Mail size={17} />
              {t.emailLabel}
              <ArrowRight size={13} />
            </a>
            <a href={socialLinks.github} target="_blank" rel="noopener noreferrer">
              <Github size={16} />
              GitHub
              <ArrowRight size={13} />
            </a>
          </div>
          <h3 className="eyebrow">{t.privacyLabel}</h3>
          <p className="privacy-copy">{t.privacy}</p>
        </Section>
        <footer className="portfolio-footer">
          <span>
            © 2026 {t.name}. {t.footer}
          </span>
          <a href="#home" className="inline-flex items-center gap-2">
            {t.backTop}
            <ArrowUp size={12} />
          </a>
        </footer>
      </main>
    </div>
  );
}
