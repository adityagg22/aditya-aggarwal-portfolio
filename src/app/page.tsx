import Image from 'next/image';
import { Mail, ArrowUpRight, Download, Code2, Layers, Database, GitBranch, Cloud } from 'lucide-react';
import { ThemeToggle } from '@/components/theme-toggle';
import { NavLinks } from '@/components/nav-links';
import { Reveal } from '@/components/reveal';

const experience = [
  {
    role: 'Junior Software Engineer',
    org: 'MESH Research, MSU',
    period: 'May 2025 — Present',
    bullets: [
      'Design, build, and debug full-stack features in React, Python, and Flask, integrating REST APIs and OAuth2/OIDC for secure access to remote data providers.',
      'Built authenticated CRUD workflows and interactive file-tree interfaces spanning frontend, backend, API, and database layers.',
      'Extended the InvenioRDM data model to support custom metadata storage and reliable persistence for remote research collections.',
    ],
    stats: null as { value: string; label: string }[] | null,
    technologies: ['React', 'Python', 'Flask', 'REST APIs', 'OAuth2/OIDC'],
  },
  {
    role: 'Project Manager / Software Engineer',
    org: 'Delta Dental of Michigan',
    period: 'Aug 2025 — Dec 2025',
    bullets: [
      'Led a 6-member software team building an internal application that analyzed 7,000+ business rules, cutting SME review effort by 500+ hours a year.',
      'Translated stakeholder requirements into application features using FastAPI, PostgreSQL, Angular, and TypeScript.',
      'Designed backend services and relational schemas that turned structured business-rule data into application-ready datasets and workflows.',
    ],
    stats: [
      { value: '7,000+', label: 'Business rules analyzed' },
      { value: '500+', label: 'Hours saved / year' },
    ],
    technologies: ['Angular', 'TypeScript', 'FastAPI', 'PostgreSQL', 'REST APIs'],
  },
  {
    role: 'Software Development Summer Intern',
    org: 'EY — Ernst & Young',
    period: 'Jun 2024 — Aug 2024',
    bullets: [
      'Designed an AI chatbot integration framework for a public-sector platform using Python and C++, reducing system runtime by 15%.',
      'Tracked 25+ development tickets and participated in 10+ code reviews while supporting debugging and timely issue resolution.',
    ],
    stats: [
      { value: '15%', label: 'Faster runtime' },
      { value: '25+', label: 'Tickets tracked' },
    ],
    technologies: ['Python', 'C++', 'AI Integration', 'Code Reviews'],
  },
];

const projects = [
  {
    name: 'Cloudmart',
    description:
      'A cloud-native e-commerce platform deployed on AWS EKS with a cross-cloud data workflow syncing DynamoDB and BigQuery, sentiment analysis, and Terraform-provisioned infrastructure.',
    tags: ['React', 'AWS', 'Docker', 'Kubernetes', 'Terraform'],
    github: 'https://github.com/adityagg22/cloudmart',
    live: '#',
    // Drop a screenshot at public/projects/cloudmart.png and set this path to swap in the real preview.
    image: null as string | null,
  },
  {
    name: 'UserClarity',
    description:
      'A full-stack usability-testing platform for turning recorded sessions into structured, actionable product insights — video uploads, tagging, and AI-generated report summaries.',
    tags: ['Next.js', 'TypeScript', 'Azure', 'Cosmos DB'],
    github: '#',
    live: '#',
    // Drop a screenshot at public/projects/userclarity.png and set this path to swap in the real preview.
    image: null as string | null,
  },
];

const skills = [
  {
    label: 'Languages',
    icon: Code2,
    items: ['Python', 'SQL', 'JavaScript', 'TypeScript', 'C++', 'OOP'],
    span: 5,
  },
  {
    label: 'Frameworks & Web',
    icon: Layers,
    items: ['React', 'Angular', 'Next.js', 'Flask', 'FastAPI', 'REST APIs', 'HTML/CSS', 'OAuth2/OIDC'],
    span: 7,
  },
  {
    label: 'Databases',
    icon: Database,
    items: ['PostgreSQL', 'DynamoDB', 'Azure Cosmos DB', 'Google BigQuery', 'Schema Modeling'],
    span: 4,
  },
  {
    label: 'Software Engineering',
    icon: GitBranch,
    items: ['SDLC', 'Agile/Scrum', 'Git & GitHub', 'Code Reviews', 'API Testing', 'Debugging', 'CI/CD'],
    span: 4,
  },
  {
    label: 'Cloud & Tools',
    icon: Cloud,
    items: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'Postman', 'Terraform', 'Unix/Linux'],
    span: 4,
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header shell">
        <a className="brand" href="#top">Aditya Aggarwal</a>
        <NavLinks />
        <div className="header-actions">
          <ThemeToggle />
        </div>
      </header>

      <section id="top" className="hero shell">
        <div className="hero-grid">
          <div>
            <p className="status-pill"><span className="status-dot" /> Open to full-time Software Engineering, Backend & Data roles</p>
            <p className="eyebrow">Software Engineer · East Lansing, MI</p>
            <h1>Aditya Aggarwal</h1>
            <p className="hero-lede">
              I build reliable backend systems, APIs, and data-driven applications.
            </p>
            <p className="hero-copy">
              Computer Science graduate from Michigan State University with an Artificial Intelligence
              concentration. Currently shipping full-stack research software at MESH Research, with
              production experience across enterprise and cloud-native systems.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="/Aditya_Aggarwal_Resume.pdf" download>
                Download Résumé <Download size={16} />
              </a>
              <a className="button secondary" href="mailto:aggarw75@msu.edu">
                Email Me <Mail size={16} />
              </a>
            </div>
            <div className="hero-meta">
              <a href="https://github.com/adityagg22" target="_blank" rel="noreferrer">GitHub</a>
              <span className="sep">·</span>
              <a href="https://www.linkedin.com/in/aditya-aggarwal-52a2a2210/" target="_blank" rel="noreferrer">LinkedIn</a>
              <span className="sep">·</span>
              <span>aggarw75@msu.edu</span>
            </div>
          </div>

          <Reveal delay={150} className="hero-panel">
            <p className="hero-panel-label">Current focus</p>
            <ul>
              <li><span>01</span>Software Engineering</li>
              <li><span>02</span>Backend &amp; APIs</li>
              <li><span>03</span>Data &amp; Cloud</li>
            </ul>
          </Reveal>
        </div>
      </section>

      <section id="about" className="section shell two-col">
        <div>
          <p className="section-kicker">01 / About</p>
          <h2>Turning ambiguous problems into dependable software.</h2>
        </div>
        <div>
          <div className="body-copy">
            <p>
              My experience spans full-stack development, REST APIs, cloud infrastructure, relational
              and NoSQL databases, and hands-on debugging and testing across production systems —
              from a university research lab to a healthcare enterprise to a global consulting firm.
            </p>
            <p>
              I&rsquo;m particularly drawn to software engineering, backend, and data-focused roles: building
              systems that stay reliable as they grow, and making complex information easier to use.
            </p>
          </div>
          <dl className="at-a-glance">
            <div>
              <dt>Location</dt>
              <dd>East Lansing, MI</dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>Backend, APIs &amp; Data</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>Open to full-time roles</dd>
            </div>
            <div>
              <dt>Résumé</dt>
              <dd><a href="/Aditya_Aggarwal_Resume.pdf" download>Download PDF</a></dd>
            </div>
          </dl>
        </div>
      </section>

      <section id="education" className="section shell">
        <p className="section-kicker">02 / Education</p>
        <h2>Michigan State University</h2>
        <div className="education-card">
          <div>
            <h3>Bachelor of Science, Computer Science</h3>
            <p className="education-degree">Artificial Intelligence Concentration · College of Engineering, Honors College</p>
            <div className="education-meta">
              <span><strong>GPA:</strong> 3.70</span>
              <span><strong>Location:</strong> East Lansing, MI</span>
            </div>
          </div>
          <p className="experience-period">Aug 2022 — May 2026</p>
        </div>
      </section>

      <section id="experience" className="section shell experience-section">
        <p className="section-kicker">03 / Experience</p>
        <h2 className="experience-heading">
          Building software across research, enterprise, and cloud environments.
        </h2>
        <div className="experience-list">
          {experience.map((item, index) => (
            <Reveal key={`${item.role}-${item.org}`} delay={index * 60}>
              <div className="experience-row">
                <div className="experience-main">
                  <h3>{item.role}</h3>
                  <p className="experience-company">{item.org}</p>

                  <ul className="experience-bullets">
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>

                  {item.stats ? (
                    <div className="experience-stats">
                      {item.stats.map((stat) => (
                        <div key={stat.label}>
                          <span className="stat-value">{stat.value}</span>
                          <span className="stat-label">{stat.label}</span>
                        </div>
                      ))}
                    </div>
                  ) : null}

                  <div className="experience-tags">
                    {item.technologies.map((technology) => (
                      <span key={technology} className="experience-tag">
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="experience-period">{item.period}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="projects" className="section shell">
        <p className="section-kicker">04 / Featured Projects</p>
        <h2>Selected work.</h2>
        <div className="projects-stack">
          {projects.map((project, index) => {
            const media = project.image ? (
              <Image src={project.image} alt={`${project.name} screenshot`} fill sizes="(max-width: 760px) 100vw, 640px" />
            ) : (
              <div className="project-feature-placeholder">{project.name}</div>
            );

            const actions = (
              <div className="project-actions">
                <a href={project.live} className="button primary">
                  Live Demo <ArrowUpRight size={15} />
                </a>
                <a href={project.github} className="button secondary">
                  GitHub <ArrowUpRight size={15} />
                </a>
              </div>
            );

            if (index === 0) {
              return (
                <Reveal key={project.name}>
                  <article className="project-feature-primary">
                    <div className="project-feature-media">{media}</div>
                    <div className="project-feature-body">
                      <div>
                        <div className="project-number">0{index + 1}</div>
                        <h3>{project.name}</h3>
                        <p>{project.description}</p>
                      </div>
                      <div>
                        <div className="tags">
                          {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                        </div>
                        {actions}
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            }

            return (
              <Reveal key={project.name} delay={80}>
                <article className="project-feature-secondary">
                  <div className="project-feature-media">{media}</div>
                  <div>
                    <div className="project-number">0{index + 1}</div>
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>
                    <div className="tags">
                      {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                    </div>
                    {actions}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section id="skills" className="section shell">
        <p className="section-kicker">05 / Skills</p>
        <h2>What I work with.</h2>
        <div className="skills-bento">
          {skills.map((skill, index) => (
            <Reveal key={skill.label} delay={index * 50} className={`skills-cell span-${skill.span}`}>
              <div className="skills-cell-head">
                <span className="skills-cell-icon"><skill.icon size={17} /></span>
                <h3>{skill.label}</h3>
              </div>
              <div className="skills-chips">
                {skill.items.map((item) => (
                  <span key={item} className="skills-chip">{item}</span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="contact" className="section contact shell">
        <p className="section-kicker">06 / Contact</p>
        <h2>Let&rsquo;s talk.</h2>
        <p>I&rsquo;m actively looking for full-time Software Engineering, backend, and data-focused roles — reach out if there&rsquo;s a fit.</p>
        <div className="contact-links">
          <a href="mailto:aggarw75@msu.edu">aggarw75@msu.edu <ArrowUpRight size={16} /></a>
          <a href="https://www.linkedin.com/in/aditya-aggarwal-52a2a2210/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={16} /></a>
          <a href="https://github.com/adityagg22" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16} /></a>
        </div>
      </section>

      <footer className="footer shell">
        <span>Aditya Aggarwal · East Lansing, MI</span>
        <a href="#top">Back to top</a>
      </footer>
    </main>
  );
}
