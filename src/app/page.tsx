import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Building,
  Calendar,
  Clock3,
  FileText,
  Globe,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { HorizontalProjects } from "@/components/HorizontalProjects";
import { HeroSummary } from "@/components/HeroSummary";
import { Nav } from "@/components/Nav";
import { ResumeOpenButton, ResumeProvider } from "@/components/ResumeViewer";
import { SkillBoard } from "@/components/SkillBoard";
import { StackOrbit } from "@/components/StackOrbit";
import { experience, site } from "@/data/site";

export default function Home() {
  return (
    <ResumeProvider>
      <Nav />
      <main id="main">
        <section id="top" className="hero">
          <div className="hero-copy">
            <h1>
              {site.role}. <em>web apps and APIs.</em>
            </h1>
            <HeroSummary />
            <div className="hero-actions">
              <a className="btn btn-dark" href="#projects">
                Explore my work
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <ResumeOpenButton className="btn btn-line">
                <FileText size={16} aria-hidden="true" />
                View resume
              </ResumeOpenButton>
              <a className="btn btn-line" href="#contact">
                <MessageCircle size={16} aria-hidden="true" />
                Let&apos;s talk
              </a>
            </div>
          </div>
          <div className="hero-side">
            <StackOrbit />
          </div>
        </section>

        <section id="about" className="section">
          <p className="section-index">
            <span>About</span>
          </p>
          <h2>
            Two years of shipping <em>usable products.</em>
          </h2>
          <div className="about-grid">
            <p>
              I build product screens and the API work behind them:
              authentication, live updates, and payment workflows. I am based in
              Rawalpindi, and at Kodetics I develop React.js and Next.js
              systems, including ArcturusPro.
            </p>
            <div className="fact-grid">
              <article>
                <span className="fact-icon" aria-hidden="true">
                  <Clock3 size={16} />
                </span>
                <strong>{site.experienceYears}</strong>
                <span>Production web apps</span>
              </article>
              <article>
                <span className="fact-icon" aria-hidden="true">
                  <Layers size={16} />
                </span>
                <strong>2 systems</strong>
                <span>BidSphere and ArcturusPro</span>
              </article>
              <article>
                <span className="fact-icon" aria-hidden="true">
                  <Building size={16} />
                </span>
                <strong>Kodetics</strong>
                <span>Frontend Developer</span>
              </article>
              <article>
                <span className="fact-icon" aria-hidden="true">
                  <GraduationCap size={16} />
                </span>
                <strong>BS IT</strong>
                <span>University of Education, Lahore</span>
              </article>
            </div>
          </div>
        </section>

        <section id="skills" className="section section-alt">
          <p className="section-index">
            <span>Skills</span>
          </p>
          <h2>
            A full-stack toolkit, <em>used on real apps.</em>
          </h2>
          <SkillBoard />
        </section>

        <HorizontalProjects />

        <section id="experience" className="section">
          <p className="section-index">
            <span>Experience</span>
          </p>
          <h2>
            Experience that stays <em>hands-on.</em>
          </h2>
          <article className="experience-card">
            <div className="experience-head">
              <div>
                <h3>{experience.title}</h3>
                <p className="experience-company">
                  <Building size={16} aria-hidden="true" />
                  {experience.company}
                </p>
              </div>
              <ul className="experience-meta">
                <li>
                  <MapPin size={16} aria-hidden="true" />
                  {experience.place}
                </li>
                <li>
                  <Calendar size={16} aria-hidden="true" />
                  {experience.period}
                </li>
              </ul>
            </div>
            <p className="experience-summary">{experience.summary}</p>
            <ul className="experience-points">
              {experience.points.map((point) => (
                <li key={point}>
                  <ArrowRight size={15} aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>
        </section>

        <section id="contact" className="section section-alt">
          <p className="section-index">
            <span>Contact</span>
          </p>
          <h2>
            Start a conversation <em>from here.</em>
          </h2>
          <div className="contact-intro">
            <p>
              Email is the fastest way to reach me for a role or freelance
              project. A short note about the work is enough.
            </p>
            <ul className="contact-notes">
              <li>
                <MapPin size={16} aria-hidden="true" />
                Based in Rawalpindi
              </li>
              <li>
                <Globe size={16} aria-hidden="true" />
                Open to remote conversations
              </li>
              <li>
                <MessageCircle size={16} aria-hidden="true" />
                Call, LinkedIn, or GitHub also work
              </li>
            </ul>
          </div>
          <div className="contact-grid">
            <a href={`mailto:${site.email}`}>
              <span className="meta-icon" aria-hidden="true">
                <Mail size={18} />
              </span>
              <span className="contact-card-copy">
                <span>Email</span>
                <strong>
                  {site.email.split("@")[0]}@
                  <wbr />
                  {site.email.split("@")[1]}
                </strong>
                <em>Send a message</em>
              </span>
              <ArrowUpRight
                className="contact-card-go"
                size={18}
                aria-hidden="true"
              />
            </a>
            <a href={site.phoneHref}>
              <span className="meta-icon" aria-hidden="true">
                <Phone size={18} />
              </span>
              <span className="contact-card-copy">
                <span>Phone</span>
                <strong>{site.phone}</strong>
                <em>Call this number</em>
              </span>
              <ArrowUpRight
                className="contact-card-go"
                size={18}
                aria-hidden="true"
              />
            </a>
            <a href={site.linkedin} target="_blank" rel="noreferrer">
              <span className="meta-icon" aria-hidden="true">
                <LinkedinIcon size={18} />
              </span>
              <span className="contact-card-copy">
                <span>LinkedIn</span>
                <strong>linkedin.com/in/awais-shakoor4b3947141</strong>
                <em>Open profile</em>
              </span>
              <ArrowUpRight
                className="contact-card-go"
                size={18}
                aria-hidden="true"
              />
            </a>
            <a href={site.github} target="_blank" rel="noreferrer">
              <span className="meta-icon" aria-hidden="true">
                <GithubIcon size={18} />
              </span>
              <span className="contact-card-copy">
                <span>GitHub</span>
                <strong>github.com/AwaisShakoor</strong>
                <em>Open repositories</em>
              </span>
              <ArrowUpRight
                className="contact-card-go"
                size={18}
                aria-hidden="true"
              />
            </a>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <p>
          {site.name} · {site.location}
        </p>
        <a href="#top">
          Back to top
          <ArrowUp size={16} aria-hidden="true" />
        </a>
      </footer>
    </ResumeProvider>
  );
}
