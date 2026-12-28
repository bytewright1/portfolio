import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ImgHTMLAttributes, ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpCircle,
  ArrowDownCircle,
  ChevronDown,
  ChevronUp,
  Database,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Monitor,
  Plug,
  Server,
  Smartphone,
  Wrench,
  X,
} from "lucide-react";
import { THEME, CONTENT as C } from "./theme";
import {
  CAPABILITIES,
  // EDUCATION,
  EXPERIENCES,
  // EXPERTISE,
  HERO_STATS,
  // LEARNING_TOPICS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  SKILL_ICONS,
} from "./data";

function getDuration(startDate: string): string {
  const start = new Date(startDate);
  const now = new Date();
  const months =
    (now.getFullYear() - start.getFullYear()) * 12 +
    (now.getMonth() - start.getMonth());
  if (months < 1) return "< 1 mo";
  if (months < 12) return `${months} mo${months > 1 ? "s" : ""}`;
  const years = Math.floor(months / 12);
  const rem = months % 12;
  return rem > 0 ? `${years} yr${years > 1 ? "s" : ""} ${rem} mo` : `${years} yr${years > 1 ? "s" : ""}`;
}

const ICONS = {
  Smartphone,
  Monitor,
  Server,
  Database,
  Plug,
  Wrench,
} as const;

type IconName = keyof typeof ICONS;

function DynamicIcon({ name, size = 22 }: { name: string; size?: number }) {
  const Icon = ICONS[name as IconName] ?? Smartphone;
  return <Icon size={size} strokeWidth={1.75} aria-hidden="true" />;
}

type ImageProps = ImgHTMLAttributes<HTMLImageElement>;
function Image({ src, alt = "", onError, ...props }: ImageProps) {
  return (
    <img
      {...props}
      src={src}
      alt={alt}
      onError={event => {
        const image = event.currentTarget;
        if (!image.dataset.retried && image.src.includes("/assets/")) {
          image.dataset.retried = "true";
          image.src = image.src.replace("/assets/", "/images/");
        } else {
          onError?.(event);
        }
      }}
    />
  );
}

function Button({
  children,
  href,
  secondary = false,
  small = false,
  arrow = true,
  download = false,
}: {
  children: ReactNode;
  href: string;
  secondary?: boolean;
  small?: boolean;
  arrow?: boolean;
  download?: boolean;
}) {
  const external = /^https?:/.test(href);
  return (
    <a
      className={["button", secondary ? "secondary" : "primary", small ? "small" : ""].join(" ")}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      download={download || undefined}
    >
      <span className="button-label">{children}</span>
      {arrow && <ArrowRight size={small ? 18 : 24} aria-hidden="true" />}
    </a>
  );
}

function Brand() {
  return (
    <a className="brand" href="/">
      <Image src={C.site.avatar} alt="" width={40} height={40} />
      <span>{C.site.name}</span>
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return (
    <header className="site-header">
      <nav className="nav-inner" aria-label="Main navigation">
        <div className="brand-row">
          <Brand />
          <button
            className="menu-toggle"
            ref={toggleRef}
            aria-expanded={open}
            aria-controls="navigation-links"
            aria-label={open ? C.labels.closeMenu : C.labels.openMenu}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
        <div id="navigation-links" className={open ? "nav-links is-open" : "nav-links"}>
          {C.nav.map(link => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <Button href={C.site.contact} small>
            {C.hero.contactLabel}
          </Button>
        </div>
      </nav>
    </header>
  );
}

function SectionHeading({
  section,
  wide = false,
}: {
  section: keyof typeof C.headings;
  wide?: boolean;
}) {
  const heading = C.headings[section];
  return (
    <div className={wide ? "section-heading wide-desc" : "section-heading"}>
      <span className="caption">{heading.caption}</span>
      <h2>{heading.title}</h2>
      <p>{heading.description}</p>
    </div>
  );
}

function SkillTicker() {
  return (
    <div className="skill-ticker">
      <div className="skill-track">
        {[0, 1].map(copy => (
          <div className="skill-set" key={copy} aria-hidden={copy === 1 || undefined}>
            {C.ticker.map(item => (
              <div className="skill-tile" key={item.alt + copy}>
                <Image src={item.image} alt={copy ? "" : item.alt} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero section">
      <div className="container hero-row">
        <div className="hero-details">
          <div className="hero-copy">
            {PROFILE.availableForWork && (
              <div className="status">
                <span className="ping" />
                {C.hero.status}
              </div>
            )}
            <h1>{C.hero.title}</h1>
            <p>{C.hero.description}</p>
            <div className="button-row">
              <Button href="/#projects" secondary arrow={false}>
                {C.hero.worksLabel}
              </Button>
              <Button href={C.site.contact}>{C.hero.contactLabel}</Button>
            </div>
          </div>
          <SkillTicker />
        </div>
        <div className="portrait">
          <Image src={C.site.portrait} alt={C.site.name} fetchPriority="high" />
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section alternate">
      <div className="container section-content">
        <SectionHeading section="about" wide />
        <div className="meta-pills">
          <span className="meta-pill">
            <MapPin size={15} aria-hidden="true" />
            {PROFILE.location}
          </span>
          <span className="meta-pill">Currently at {PROFILE.currentCompany}</span>
        </div>
        <div className="stats-grid">
          {HERO_STATS.map(stat => {
            const value =
              stat.type === "experience"
                ? getDuration(PROFILE.professionalStartDate)
                : stat.value;
            return (
              <div className="stat-card" key={stat.label}>
                <span className="stat-value">{value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            );
          })}
        </div>
        <div className="capabilities-grid">
          {CAPABILITIES.map(item => (
            <article className="info-card" key={item.title}>
              <div className="card-icon">
                <DynamicIcon name={item.icon} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container section-content">
        <SectionHeading section="skills" />
        <div className="skill-groups">
          {SKILL_GROUPS.map(group => (
            <div className="skill-group" key={group.id}>
              <h4 className="skill-group-title">{group.title}</h4>
              <div className="skills-grid full">
                {group.skills.map(skill => {
                  const icon = SKILL_ICONS[skill];
                  return (
                    <div className="skill-pill alt-surface" key={skill}>
                      {icon && <Image src={icon} alt="" loading="lazy" />}
                      <span>{skill}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  return (
    <section id="projects" className="section alternate">
      <div className="container section-content">
        <SectionHeading section="projects" />
        <div className="project-grid">
          {PROJECTS.map(project => {
            const expanded = expandedId === project.id;
            return (
              <article className="project-card alt-card" key={project.id}>
                <div className="project-image">
                  <Image src={project.image} alt={project.alt} loading="lazy" />
                </div>
                <div className="project-details">
                  <span className="caption">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.shortDescription}</p>
                  <div className="tag-row">
                    {project.technologies.map(tech => (
                      <span className="tech-tag" key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="button-row compact">
                    {project.source && (
                      <Button href={project.source} secondary small arrow={false}>
                        {C.labels.source}
                      </Button>
                    )}
                    {project.live && (
                      <Button href={project.live} small>
                        {C.labels.live}
                      </Button>
                    )}
                    <button
                      type="button"
                      className="button secondary small"
                      onClick={() => setExpandedId(expanded ? null : project.id)}
                      aria-expanded={expanded}
                    >
                      <span className="button-label">
                        {expanded ? "Hide Details" : "View Case Study"}
                      </span>
                      {expanded ? (
                        <ChevronUp size={16} aria-hidden="true" />
                      ) : (
                        <ChevronDown size={16} aria-hidden="true" />
                      )}
                    </button>
                  </div>
                  {expanded && (
                    <div className="project-case-study">
                      <p>{project.description}</p>
                      <div>
                        <h5>Key Features</h5>
                        <ul>
                          {project.features.map(f => (
                            <li key={f}>{f}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h5>Problem &amp; Solution</h5>
                        <p>{project.problem}</p>
                        <p>{project.solution}</p>
                      </div>
                      <div>
                        <h5>Responsibilities</h5>
                        <ul>
                          {project.responsibilities.map(r => (
                            <li key={r}>{r}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h5>Challenges &amp; Learnings</h5>
                        <ul>
                          {project.challenges.map(c => (
                            <li key={c}>{c}</li>
                          ))}
                          {project.learnings.map(l => (
                            <li key={l}>{l}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  const [opened, setOpened] = useState<ReadonlySet<number>>(new Set([0]));
  const toggle = (index: number) =>
    setOpened(previous => {
      const next = new Set(previous);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  return (
    <section id="experience" className="section">
      <div className="container section-content">
        <SectionHeading section="experience" />
        <div className="experience-list">
          {EXPERIENCES.map((job, index) => {
            const open = opened.has(index);
            return (
              <article className="experience-card alt-surface" key={job.id}>
                <div className="job-heading">
                  <div>
                    <h4>{job.title}</h4>
                    <span className="job-meta">
                      {job.employmentType} · {job.workMode} · {job.location}
                    </span>
                  </div>
                  <p>{job.duration}</p>
                </div>
                <div id={"job-" + index} hidden={!open} className="job-body">
                  <ul>
                    {job.contributions.map(item => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <div className="tag-row">
                    {job.technologies.map(tech => (
                      <span className="tech-tag" key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <button
                  className="experience-toggle"
                  onClick={() => toggle(index)}
                  aria-expanded={open}
                  aria-controls={"job-" + index}
                  aria-label={(open ? "Collapse " : "Expand ") + job.title}
                >
                  {open ? <ArrowUpCircle size={24} /> : <ArrowDownCircle size={24} />}
                </button>
              </article>
            );
          })}
        </div>
        <Button href={C.site.cv} download>
          {C.labels.cv}
        </Button>
      </div>
    </section>
  );
}

/*
function Expertise() {
  return (
    <section id="expertise" className="section alternate">
      <div className="container section-content">
        <SectionHeading section="expertise" />
        <div className="expertise-grid">
          {EXPERTISE.map(item => (
            <article className="info-card" key={item.title}>
              <div className="card-icon">
                <DynamicIcon name={item.icon} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="section">
      <div className="container section-content">
        <SectionHeading section="education" />
        <div className="experience-list">
          {EDUCATION.map(edu => (
            <article className="experience-card alt-surface" key={edu.id}>
              <div className="job-heading">
                <div>
                  <h4>{edu.degree}</h4>
                  <span className="job-meta">{edu.institution}</span>
                </div>
                {edu.duration && <p>{edu.duration}</p>}
              </div>
            </article>
          ))}
        </div>
        <div className="learning-block">
          <h4 className="skill-group-title">Currently Exploring</h4>
          <div className="skills-grid full">
            {LEARNING_TOPICS.map(topic => (
              <div className="skill-pill alt-surface" key={topic}>
                <span>{topic}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
*/

function Contact() {
  return (
    <section id="contact" className="section alternate">
      <div className="container section-content">
        <SectionHeading section="contact" />
        <div className="contact-card">
          <div className="contact-meta">
            <div className="status">
              <span className="ping" />
              {PROFILE.availabilityText}
            </div>
            <span className="meta-pill">
              <MapPin size={15} aria-hidden="true" />
              {PROFILE.location}
            </span>
          </div>
          <div className="button-row">
            <Button href={PROFILE.linkedin}>Connect on LinkedIn</Button>
            <Button href={C.site.cv} secondary download>
              {C.labels.cv}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const socialIcons: Record<string, typeof Linkedin> = {
    linkedin: Linkedin,
    github: Github,
    email: Mail,
  };
  return (
    <footer className="section footer">
      <div className="container footer-content">
        <section
          className="cta"
          style={{ "--cta-image": 'url("' + C.footer.image + '")' } as CSSProperties}
        >
          <h2>{C.footer.title}</h2>
          <p>{C.footer.description}</p>
          <Button href={C.footer.ctaHref}>{C.footer.ctaLabel}</Button>
        </section>
        <div className="footer-main">
          <div className="footer-bio">
            <Brand />
            <p>{C.footer.bio}</p>
            <div className="socials">
              {C.footer.socials.map(social => {
                const Icon = socialIcons[social.id] ?? Linkedin;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                  >
                    <Icon size={20} strokeWidth={1.8} />
                  </a>
                );
              })}
            </div>
          </div>
          <nav className="footer-links" aria-label="Footer navigation">
            {C.nav.map(link => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>
        <p className="copyright">{C.site.copyright}</p>
      </div>
    </footer>
  );
}

function NotFound() {
  const reactIcon = SKILL_ICONS["React.js"];
  return (
    <section className="not-found section">
      <div className="container">
        <h1 aria-label="404">
          <span>4</span>
          <Image src={reactIcon} alt="" width={48} height={43} />
          <span>4</span>
        </h1>
        <p>{C.labels.notFound}</p>
        <Button href="/">{C.labels.home}</Button>
      </div>
    </section>
  );
}

export default function App() {
  const toKebab = (key: string) =>
    key.replace(/[A-Z]/g, match => "-" + match.toLowerCase());
  const palette = Object.fromEntries([
    ...Object.entries(THEME.colors).map(([key, value]) => ["--" + toKebab(key), value]),
    ...Object.entries(THEME.fonts).map(([key, value]) => ["--" + toKebab(key), value]),
    ...Object.entries(THEME.spacing).map(([key, value]) => ["--" + toKebab(key), value]),
    ...Object.entries(THEME.layout).map(([key, value]) => ["--" + toKebab(key), value]),
    ...Object.entries(THEME.motion).map(([key, value]) => ["--" + toKebab(key), value]),
  ]) as CSSProperties;
  const home =
    window.location.pathname === "/" || window.location.pathname === "/index.html";
  return (
    <div style={palette}>
      <a href="#main" className="skip-link">
        {C.labels.skip}
      </a>
      <Header />
      <main id="main">
        {home ? (
          <>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            {/* <Expertise /> */}
            {/* <Education /> */}
            <Contact />
          </>
        ) : (
          <NotFound />
        )}
      </main>
      <Footer />
    </div>
  );
}
