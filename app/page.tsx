import Brand from "@/components/Brand";
import CopyEmail from "@/components/CopyEmail";
import { Icon } from "@/components/Icons";
import Nav from "@/components/Nav";
import Portrait from "@/components/Portrait";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import { WorkFilterProvider } from "@/components/WorkFilter";
import { certifications, education, experience, languages, links, profile, sections } from "@/data/portfolio";

const external = { target: "_blank", rel: "noopener noreferrer" };

const social = [
  { name: "GitHub", icon: "github", href: links.github },
  { name: "LinkedIn", icon: "linkedin", href: links.linkedin },
  { name: "LeetCode", icon: "leetcode", href: links.leetcode },
  { name: "Email", icon: "email", href: `mailto:${links.email}` },
] as const;

export default function Home() {
  const [firstName, ...lastName] = profile.name.split(" ");

  return (
    <WorkFilterProvider>
      <a className="skip-link" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        <div id="top" className="container hero">
          <div className="hero-text">
            <p className="hello"><span aria-hidden="true">👋</span> Hello, I&apos;m</p>
            <h1>{firstName} <span className="accent">{lastName.join(" ")}</span></h1>
            <p className="hero-role">{profile.role}</p>
            <p className="hero-intro">{profile.intro}</p>
            <div className="actions">
              <a className="button primary" href="#contact">Get in touch <Icon name="arrow" /></a>
              <a className="button" href="#projects">View projects <Icon name="grid" /></a>
            </div>
            <div className="follow">
              <span>Follow me on</span>
              <ul>
                {social.map(({ name, icon, href }) => (
                  <li key={name}>
                    <a href={href} aria-label={name} title={name} {...(name === "Email" ? {} : external)}>
                      <Icon name={icon} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <Portrait />
        </div>

        <section id="about" className="band" aria-labelledby="about-title">
          <div className="container about-grid">
            <h2 id="about-title">About Me</h2>
            <div className="about-text">
              {profile.about.map((text) => <p key={text}>{text}</p>)}
            </div>
          </div>
        </section>

        <section id="skills" className="container" aria-labelledby="skills-title">
          <h2 id="skills-title">My Skills</h2>
          <Skills />
        </section>

        <section id="projects" className="band" aria-labelledby="projects-title">
          <div className="container">
            <div className="title-row">
              <h2 id="projects-title">Featured Projects</h2>
              <a href={links.github} {...external}>View GitHub <Icon name="arrow" /></a>
            </div>
            <Projects />
          </div>
        </section>

        <section id="experience" className="container" aria-labelledby="experience-title">
          <h2 id="experience-title">Experience</h2>
          <div className="job-list">
            {experience.map((job) => (
              <article className="card job reveal" key={job.title}>
                <div className="job-side">
                  <span className="icon-tile"><Icon name="briefcase" /></span>
                  <h3>{job.title}</h3>
                  <p className="muted">{job.company}</p>
                  <p className="meta">{job.period}<br />{job.type}</p>
                  <ul className="tags">
                    {job.tags.map((tag) => <li key={tag}><span className="tag">{tag}</span></li>)}
                  </ul>
                </div>
                <div>
                  <ul className="points">{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
                  {job.badges && (
                    <>
                      <h4>Superbadges earned</h4>
                      <ul className="badges">
                        {job.badges.map((badge) => <li key={badge}><Icon name="award" />{badge}</li>)}
                      </ul>
                    </>
                  )}
                  {job.link && (
                    <a className="button" href={job.link.url} {...external}>{job.link.label} <Icon name="external" /></a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="education" className="band" aria-labelledby="education-title">
          <div className="container">
            <h2 id="education-title">Education</h2>
            <div className="grid-2">
              {education.map((item) => (
                <article className="card reveal" key={item.degree}>
                  <span className="icon-tile"><Icon name="cap" /></span>
                  <h3>{item.degree}</h3>
                  <p className="muted">{item.school}</p>
                  <p className="meta">
                    {item.period}
                    {item.note && <> <span aria-hidden="true">•</span> {item.note}</>}
                  </p>
                </article>
              ))}
            </div>
            <h3 className="subheading">Certifications</h3>
            <ul className="grid-3">
              {certifications.map(({ name, issuer, date, url }) => {
                const content = (
                  <>
                    <span className="icon-tile"><Icon name="award" /></span>
                    <strong>{name}</strong>
                    <span className="muted">{issuer}</span>
                    {date && <span className="meta">{date}</span>}
                    {url && <span className="cert-link">View certificate <Icon name="external" /></span>}
                  </>
                );
                return (
                  <li className="reveal" key={name}>
                    {url ? (
                      <a className="card cert" href={url} {...external}>{content}</a>
                    ) : (
                      <div className="card cert">{content}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section id="languages" className="container" aria-labelledby="languages-title">
          <h2 id="languages-title">Languages</h2>
          <ul className="grid-3">
            {languages.map(({ name, native, code, note }) => (
              <li className="card language reveal" key={code}>
                <span className="native" lang={code} aria-hidden="true">{native}</span>
                <span className="language-name">
                  <strong>{name}</strong>
                  {note && <span className="tag">{note}</span>}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section id="contact" className="band" aria-labelledby="contact-title">
          <div className="container contact">
            <div className="contact-intro">
              <Icon name="email" />
              <div>
                <h2 id="contact-title">Let&apos;s Work Together!</h2>
                <p className="muted">Have a role, project or question in mind? I would be glad to hear from you.</p>
              </div>
            </div>
            <dl>
              <div>
                <dt><Icon name="email" /> Email</dt>
                <dd><a href={`mailto:${links.email}`}>{links.email}</a></dd>
              </div>
              <div>
                <dt><Icon name="linkedin" /> LinkedIn</dt>
                <dd><a href={links.linkedin} {...external}>harshith-grandhi</a></dd>
              </div>
              <div>
                <dt><Icon name="pin" /> Studying in</dt>
                <dd>Coimbatore, India</dd>
              </div>
            </dl>
            <div className="actions">
              <a className="button primary" href={`mailto:${links.email}`}>Send an email <Icon name="send" /></a>
              <CopyEmail email={links.email} />
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer">
          <div>
            <a href="#top" className="brand"><Brand /></a>
            <p className="muted">© {new Date().getFullYear()} All rights reserved.</p>
          </div>
          <nav aria-label="Footer">
            {sections.map(({ id, label }) => <a key={id} href={`#${id}`}>{label}</a>)}
          </nav>
          <a className="to-top" href="#top" aria-label="Back to top"><Icon name="up" /></a>
        </div>
      </footer>
    </WorkFilterProvider>
  );
}
