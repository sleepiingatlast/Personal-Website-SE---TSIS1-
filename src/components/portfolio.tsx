import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  BookOpen,
  Camera,
  ChevronDown,
  Dice5,
  ExternalLink,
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
  type ProjectFilter,
} from "@/lib/portfolio-content";
import portrait from "@/assets/sandugash-portrait.png.asset.json";

const projectFilters: ProjectFilter[] = [
  "all",
  "informationSystems",
  "softwareEngineering",
  "webDevelopment",
];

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
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("all");
  const t = content[language];
  const visibleProjects =
    activeFilter === "all"
      ? t.projectItems
      : t.projectItems.filter((project) => project.category === activeFilter);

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
        <nav className="sidebar-nav" aria-label={t.navigationLabel}>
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
            <span className="academic-badge academic-badge-muted">{t.schoolStatus}</span>
          </div>
        </Section>
        <Section id="experience" number="02" label={t.nav[2] ?? ""} title={t.experience}>
          <div className="experience-list">
            {t.experienceItems.map((item) => (
              <article className="experience-item" key={item.title}>
                <div className="experience-heading">
                  <div className="min-w-0">
                    <h3 className="experience-title">{item.title}</h3>
                    <p className="experience-organization">
                      {item.organization} · {item.organizationDetail}
                    </p>
                  </div>
                  <span className="experience-period">{item.period}</span>
                </div>
                <p className="experience-description">{item.description}</p>
              </article>
            ))}
          </div>
        </Section>
        <Section id="projects" number="03" label={t.nav[3] ?? ""} title={t.projects}>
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
          <div className="project-filters" role="group" aria-label={t.filterLabel}>
            {projectFilters.map((filter) => (
              <Button
                key={filter}
                type="button"
                variant="ghost"
                size="sm"
                className="project-filter"
                aria-pressed={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
              >
                {t.projectFilters[filter]}
              </Button>
            ))}
          </div>
          <div className="project-list" aria-live="polite">
            {visibleProjects.map((project, i) => (
              <article className="project-item" key={project.category}>
                <span className="project-index">{String(i + 1).padStart(2, "0")}</span>
                <div className="min-w-0">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="project-meta">
                    <p className="project-category">{t.projectFilters[project.category]}</p>
                    {project.link && (
                      <Button asChild variant="outline" size="sm" className="project-link">
                        <a href={project.link} target="_blank" rel="noopener noreferrer">
                          {t.viewProject}
                          <ExternalLink size={13} aria-hidden="true" />
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Section>
        <Section id="activities" number="04" label={t.nav[4] ?? ""} title={t.activities}>
          <p className="body-copy">{t.activitiesIntro}</p>
          <ul className="hobby-list">
            {[Camera, Dice5, BookOpen].map((Icon, i) => (
              <li key={i} className="hobby">
                <Icon size={17} />
                {t.hobbies[i]}
              </li>
            ))}
          </ul>
          <details className="favorite-books">
            <summary>
              <span>
                <BookOpen size={16} aria-hidden="true" />
                {t.favoriteBooksLabel}
              </span>
              <ChevronDown className="books-chevron" size={16} aria-hidden="true" />
            </summary>
            <ol className="book-list">
              {t.favoriteBooks.map((book) => (
                <li key={book.title}>
                  <span className="book-author">{book.author}</span>
                  <cite>{book.title}</cite>
                </li>
              ))}
            </ol>
          </details>
          <div className="future-note">
            <h3 className="eyebrow">{t.futureLabel}</h3>
            <p>{t.future}</p>
          </div>
        </Section>
        <Section id="contact" number="05" label={t.nav[5] ?? ""} title={t.contact}>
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
          <a href="#home" className="inline-flex items-center gap-2">
            {t.backTop}
            <ArrowUp size={12} />
          </a>
        </footer>
      </main>
    </div>
  );
}
