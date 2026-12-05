import { useState } from 'react';
import { toast } from 'sonner';
import { ArrowDown, ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MapPin, Phone, Sparkles } from 'lucide-react';
import { education, experiences, profile, projects, skillGroups } from '@/data/portfolio';

const resume = `${import.meta.env.BASE_URL}Mehedi_Hasan_CV.pdf`;

export function Hero() {
  return <section id="top" className="hero wrap" aria-labelledby="hero-title">
    <div className="hero-copy">
      <p className="eyebrow"><span className="status-dot" /> Software engineering · Bangladesh</p>
      <h1 id="hero-title">Building useful systems<br /><span>for complex work.</span></h1>
      <p className="hero-role">{profile.headline}</p>
      <p className="hero-intro">I build enterprise applications, AI-assisted workflows, and cloud-integrated platforms, from secure APIs to polished interfaces.</p>
      <div className="hero-actions"><a className="button button-primary" href="#projects">Explore projects <ArrowDown size={16} /></a><a className="button button-secondary" href={resume} download="Mehedi_Hasan_CV.pdf">Download CV <ArrowDown size={16} /></a></div>
      <div className="hero-social" aria-label="Social profiles"><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github /></a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><Linkedin /></a><a href={profile.facebook} target="_blank" rel="noreferrer" aria-label="Facebook profile">f</a></div>
    </div>
    <div className="hero-visual"><div className="portrait-frame"><img src={`${import.meta.env.BASE_URL}Mehedi.jpg`} alt="Mehedi Hasan" width="600" height="600" fetchPriority="high" /></div><div className="portrait-caption"><span className="monogram">MH</span><div><strong>Mehedi Hasan</strong><span>Senior Full-Stack Engineer</span></div></div><div className="hero-note"><Sparkles size={16} /><span>AI · Cloud · Full-stack</span></div></div>
  </section>;
}

export function Highlights() {
  return <section className="highlights wrap" aria-label="Career at a glance">
    <div><strong>10+</strong><span>Years in software</span></div><div><strong>{experiences.length}</strong><span>Organizations</span></div><div><strong>{projects.length}</strong><span>Featured projects</span></div><p>Experience across enterprise software, smart infrastructure, and AI platforms.</p>
  </section>;
}

export function About() {
  return <section id="about" className="section wrap"><SectionHeading number="01" eyebrow="A little about me" title="Engineering with range, grounded in delivery." /><div className="about-content"><p>{profile.summary}</p><div className="contact-facts"><span><MapPin size={16} />{profile.location}</span><a href={`mailto:${profile.email}`}><Mail size={16} />{profile.email}</a><a href={`tel:${profile.phone}`}><Phone size={16} />{profile.phone}</a></div></div></section>;
}

export function Skills() {
  return <section id="skills" className="section section-soft"><div className="wrap"><SectionHeading number="02" eyebrow="Technical expertise" title="A toolkit for the full system." /><div className="skills-grid">{skillGroups.map((group, index) => <article className="skill-group" key={group.name}><span className="skill-index">0{index + 1}</span><h3>{group.name}</h3><ul>{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul></article>)}</div></div></section>;
}

export function Experience() {
  return <section id="experience" className="section wrap"><SectionHeading number="03" eyebrow="Career" title="Experience built across industries." /><div className="timeline">{experiences.map((item, index) => <article className="timeline-item" key={item.company}><div className="timeline-marker"><span>{String(index + 1).padStart(2, '0')}</span></div><div className="timeline-content"><div className="timeline-heading"><div><h3>{item.role}</h3><p>{item.company}</p></div><time>{item.period}</time></div><ul>{item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul></div></article>)}</div></section>;
}

export function Projects() {
  return <section id="projects" className="section section-soft"><div className="wrap"><SectionHeading number="04" eyebrow="Selected work" title="Systems made for real-world complexity." /><div className="projects-grid">{projects.map((project, index) => <article className="project-item" key={project.name}><div className="project-meta"><span>0{index + 1}</span><ArrowUpRight size={18} aria-hidden="true" /></div><h3>{project.name}</h3><p>{project.description}</p><div className="project-stack">{project.stack.split(', ').map((technology) => <span key={technology}>{technology}</span>)}</div></article>)}</div></div></section>;
}

export function Education() {
  return <section className="section wrap"><SectionHeading number="05" eyebrow="Education" title="A strong foundation in computer science." /><div className="education-list">{education.map((item) => <article key={item.degree}><div><h3>{item.degree}</h3><p>{item.institution}</p></div><div><span>{item.year}</span><p>{item.result}</p></div></article>)}</div></section>;
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  async function copyEmail() {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); toast.success('Email copied to clipboard'); window.setTimeout(() => setCopied(false), 1800); }
    catch { toast.error('Could not copy email. Please use the email link.'); }
  }
  return <section id="contact" className="contact-band"><div className="wrap contact-inner">
    <div className="contact-copy">
      <p className="eyebrow">Have a project in mind?</p>
      <h2>Let's build something<br />that matters.</h2>
      <div className="contact-details">
        <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight size={18} aria-hidden="true" /></a>
        <a className="contact-phone" href={`tel:${profile.phone}`}><Phone size={17} aria-hidden="true" /><span>{profile.phone}</span></a>
      </div>
    </div>
    <div className="contact-actions">
      <button className="button button-light" onClick={copyEmail}><span>{copied ? <Check size={16} /> : <Copy size={16} />}</span>{copied ? 'Copied' : 'Copy email'}</button>
      <a className="button button-outline-light" href={`tel:${profile.phone}`}><Phone size={16} aria-hidden="true" />Call me</a>
      <a className="button button-outline-light" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} aria-hidden="true" />Connect on LinkedIn</a>
    </div>
  </div></section>;
}

function SectionHeading({ number, eyebrow, title }: { number: string; eyebrow: string; title: string }) {
  return <div className="section-heading"><span>{number}</span><div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></div></div>;
}
