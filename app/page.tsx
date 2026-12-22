import type { CSSProperties } from "react";
import Image from "next/image";
import { FiArrowDown, FiArrowRight, FiArrowUpRight, FiDownload, FiGithub, FiLinkedin, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import Certificates from "@/components/Certificates";
import ContactForm from "@/components/ContactForm";
import { HeroAudioProvider } from "@/components/HeroAudio";
import HeroVisual from "@/components/HeroVisual";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import { TechTag } from "@/components/TechTag";
import WhatsAppButton from "@/components/WhatsAppButton";
import { projects } from "@/lib/projects";
import { skillGroups } from "@/lib/technology";

const firstName = "Pamod";
const lastName = "Dhananjana";
const fullName = `${firstName} ${lastName}`;

function HeroNameLetters({ word, offset = 0 }: { word: string; offset?: number }) {
  return Array.from(word, (letter, index) => (
    <span className="hero-letter" key={index}
      style={{ "--hero-letter-index": offset + index } as CSSProperties}>{letter}</span>
  ));
}

const contacts = [
  { label: "pamoddananjana487@gmail.com", href: "mailto:pamoddananjana487@gmail.com", icon: FiMail },
  { label: "+94 76 722 6743", href: "tel:+94767226743", icon: FiPhone },
  { label: "LinkedIn", href: "https://linkedin.com/in/pamod-dhananjana-4799943a7", icon: FiLinkedin },
  { label: "GitHub", href: "https://github.com/pamod100", icon: FiGithub },
];

function DownloadCV() {
  return <a href="/Pamod_Dhananjana.pdf" download="Pamod_Dhananjana.pdf" className="button secondary"><FiDownload /> Download CV</a>;
}

export default function Home() {
  return <HeroAudioProvider>
    <a className="skip-link" href="#content">Skip to content</a>
    <Navbar />
    <main id="content">
      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="container hero-layout">
          <div className="hero-copy" style={{ "--hero-name-length": firstName.length + lastName.length } as CSSProperties}>
            <p className="availability"><span /> Open to Opportunities</p>
            <h1 id="hero-title" aria-label={fullName}>
              <span aria-hidden="true" className="hero-name-line"><HeroNameLetters word={firstName} /></span>{" "}
              <span aria-hidden="true" className="hero-name-line hero-last-name"><HeroNameLetters word={lastName} offset={firstName.length} /></span>
            </h1>
            <p className="hero-role">Software Engineer <span>|</span> Data Science Undergraduate</p>
            <p className="hero-intro">I build full-stack web applications, native Android apps, and relational databases, with hands-on experience in software quality assurance.</p>
            <div className="actions">
              <a className="button primary" href="#projects">View projects <FiArrowRight /></a>
              <DownloadCV />
            </div>
            <div className="hero-social">
              <a aria-label="GitHub" href={contacts[3].href} target="_blank" rel="noreferrer"><FiGithub /></a>
              <a aria-label="LinkedIn" href={contacts[2].href} target="_blank" rel="noreferrer"><FiLinkedin /></a>
              <a aria-label="Email" href={contacts[0].href}><FiMail /></a>
              <span><FiMapPin /> Kiribathgoda, Sri Lanka</span>
            </div>
          </div>
          <HeroVisual />
        </div>
        <div className="container hero-bottom">
          <a href="#about"><FiArrowDown /> About me</a>
          <a href="#contact">Get in touch <FiArrowUpRight /></a>
        </div>
      </section>

      <section className="section" id="about" aria-labelledby="about-title">
        <div className="container about-layout">
          <div className="about-profile">
            <h2 id="about-title">About me</h2>
            <div className="about-photo">
              <Image src="/profile.jpg.jpeg" alt="Pamod Dhananjana" width={1051} height={1600} sizes="250px" />
            </div>
          </div>
          <div>
            <p>I am a Higher Diploma-qualified Software Engineering graduate currently pursuing a BSc (Hons) in Data Science at ICBT Campus, associated with Cardiff Metropolitan University. I have hands-on experience in full-stack web development, native Android applications, relational database design, software quality assurance and service-oriented architecture. I am passionate about developing practical, reliable and user-friendly software solutions.</p>
            <div className="actions"><a href="#contact" className="text-link">Let’s work together <FiArrowUpRight /></a><DownloadCV /></div>
          </div>
        </div>
      </section>

      <section className="section section-tint" id="education" aria-labelledby="education-title">
        <div className="container">
          <h2 id="education-title">Education</h2>
          <ol className="timeline">
            <li className="panel">
              <div className="education-logo"><Image src="/education/icbt.png" alt="ICBT Campus" width={132} height={58} /></div>
              <div>
                <p className="meta">2026 – Present <span>·</span> Currently Pursuing</p>
                <h3>BSc (Hons) in Data Science</h3>
                <p>ICBT Campus · Associated with Cardiff Metropolitan University</p>
              </div>
            </li>
            <li className="panel">
              <div className="education-logo"><Image src="/education/cardiff-met.jpg" alt="Cardiff Metropolitan University" width={132} height={58} /></div>
              <div>
                <p className="meta">November 2024 – May 2026 <span>·</span> Completed</p>
                <h3>Higher Diploma in Computing and Software Engineering</h3>
                <p>Cardiff Metropolitan University · Teaching institution: ICBT Campus</p>
                <div className="tags"><span className="tag">Merit</span><span className="tag">240 credits</span><span className="tag">Awarded 27 July 2026</span></div>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <section className="section" id="projects" aria-labelledby="projects-title">
        <div className="container">
          <div className="section-head">
            <h2 id="projects-title">Projects</h2>
            <a className="text-link" href={contacts[3].href} target="_blank" rel="noreferrer">Explore GitHub <FiArrowUpRight /></a>
          </div>
          <Projects projects={projects} />
        </div>
      </section>

      <section className="section section-tint" id="skills" aria-labelledby="skills-title">
        <div className="container">
          <h2 id="skills-title">Technical skills</h2>
          <div className="skills-grid">
            {skillGroups.map(group => <article key={group.title} className="panel skill-card">
              <h3>{group.title}</h3>
              <div className="tags">{group.items.map(item => <TechTag name={item} key={item} />)}</div>
            </article>)}
          </div>
          <div className="panel learning"><span className="meta">Currently learning</span><h3>Data Science</h3><p>BSc (Hons) studies at ICBT Campus, associated with Cardiff Metropolitan University.</p></div>
        </div>
      </section>

      <section className="section" id="certificates" aria-labelledby="certificates-title">
        <div className="container">
          <h2 id="certificates-title">Certificates</h2>
          <Certificates />
        </div>
      </section>

      <section className="section section-tint" id="contact" aria-labelledby="contact-title">
        <div className="container contact-layout">
          <div>
            <h2 id="contact-title">Get in touch</h2>
            <p>I’m open to junior developer opportunities in Android and full-stack development.</p>
            <ul className="contact-links">
              {contacts.map(({ label, href, icon: Icon }) => <li key={href}>
                <a href={href} target={href.startsWith("https:") ? "_blank" : undefined} rel="noreferrer"><Icon /> {label}</a>
              </li>)}
            </ul>
          </div>
          <ContactForm />
        </div>
      </section>
    </main>
    <footer><div className="container footer"><p>© {new Date().getFullYear()} Pamod Dhananjana</p><a href="#top">Back to top ↑</a></div></footer>
    <WhatsAppButton />
  </HeroAudioProvider>;
}
