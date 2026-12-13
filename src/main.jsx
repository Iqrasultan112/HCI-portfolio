import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, ArrowLeft, Menu, X, Star } from 'lucide-react';
import { projects } from './projects';
import './style.css';
import './gallery.css';
import './portfolio-refinements.css';

const galleryLabels = ['Overview', 'Details', 'Explore', 'Activity', 'Your space'];
const navItems = [['Home', 'home'], ['About', 'about'], ['Challenges', 'challenges'], ['Design Process', 'process'], ['Contact', 'contact']];

function App() {
  const [route, setRoute] = useState(location.pathname);
  const [menuOpen, setMenuOpen] = useState(false);

  function go(path) {
    history.pushState({}, '', path);
    setRoute(path);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  window.onpopstate = () => setRoute(location.pathname);

  function section(id) {
    if (route !== '/') {
      go('/');
      window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 100);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      setMenuOpen(false);
    }
  }

  const project = projects.find(item => route === `/project/${item.file}`);
  const header = (
    <header className="nav">
      <a className="brand" href="/" onClick={event => { event.preventDefault(); go('/'); }}>IS<span>.</span></a>
      <button className="mobile-menu" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <X /> : <Menu />}
      </button>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
        {navItems.map(([label, id]) => <a key={id} href={`/#${id}`} onClick={event => { event.preventDefault(); section(id); }}>{label}</a>)}
        <button className="nav-cta" onClick={() => section('challenges')}>View My Work <ArrowUpRight size={15} /></button>
      </nav>
    </header>
  );

  const footer = (
    <footer>
      <a className="brand" href="/" onClick={event => { event.preventDefault(); go('/'); }}>IS<span>.</span></a>
      <p>Designed with creativity and attention to detail.</p>
      <span>© 2026 IQRA SULTAN. ALL RIGHTS RESERVED.</span>
    </footer>
  );

  const sectionTop = (label, number) => <div className="section-top"><p className="eyebrow">{label}</p><span>{number}</span></div>;

  if (project) {
    return <>{header}<main className="detail">
      <button className="back" onClick={() => go('/')}><ArrowLeft size={16} /> All challenges</button>
      <div className="detail-intro">
        <p className="eyebrow">{project.challenge} · {project.tag}</p>
        <h1>{project.title}<br /><em>{project.sub}</em></h1>
        <p className="detail-lead">{project.desc}</p>
        <div className="meta"><span>ROLE<b>UI/UX design concept</b></span><span>TOOL<b>Figma</b></span><span>TYPE<b>University design challenge</b></span></div>
      </div>
      <div className="showcase">
        <img className="showcase-photo" src={`/images/screens/${project.file}-02.svg`} alt={`${project.title} designed interface screen`} />
        <div className="showcase-copy">
          <span className="concept-label">DESIGNED FRONTEND · UI CONCEPT</span>
          <h2>Creating a clearer path<br />through the everyday.</h2>
          <p>Five original interface screens designed for this portfolio, showing the core journey and key states for this challenge.</p>
          <span className="screen-index">{project.num} / 06</span>
          <span className="detail-photo-credit">FIVE DESIGNED UI SCREENS</span>
        </div>
        <img className="detail-screen" src={`/images/screens/${project.file}-01.svg`} alt={`${project.title} overview screen`} />
      </div>
      <section className="photo-gallery" aria-labelledby="screen-gallery-title">
        <div className="gallery-heading">
          <div><span className="eyebrow">DESIGNED FRONTEND · SCREENSHOTS</span><h2 id="screen-gallery-title">{project.title} challenge screens</h2></div>
          <span>01 — 05 / UI DESIGN</span>
        </div>
        <div className="gallery-grid">{galleryLabels.map((label, index) => <figure className="gallery-photo" key={label}>
          <img src={`/images/screens/${project.file}-${String(index + 1).padStart(2, '0')}.svg`} alt={`${project.title} ${label} screen`} />
          <figcaption>{label}</figcaption>
        </figure>)}</div>
      </section>
      <div className="detail-grid">
        <aside><span className="eyebrow">THE PROJECT</span><h2>Thoughtful design starts with a clear question.</h2><p>Each project explores a different everyday digital experience through a focused UI/UX design challenge.</p></aside>
        <div className="detail-sections">
          {[
            ['Project Overview', project.desc],
            ['Challenge Objective', project.objective],
            ['Problem Statement', project.problem],
            ['Design Approach', project.approach],
            ['Design Solution', project.solution],
            ['Key Design Features', project.features],
            ['Design Decisions', project.decisions],
            ['Expected Outcomes', project.outcomes],
            ['What I Learned', project.learned],
          ].map(([title, body]) => <section key={title}><h3>{title}</h3>{Array.isArray(body) ? <ul>{body.map(feature => <li key={feature}>{feature}</li>)}</ul> : <p>{body}</p>}</section>)}
        </div>
      </div>
      <div className="detail-bottom"><p>Six challenges, one thoughtful step at a time.</p><button onClick={() => go(`/project/${projects[(projects.indexOf(project) + 1) % projects.length].file}`)}>Next challenge <ArrowUpRight size={16} /></button></div>
    </main>{footer}</>;
  }

  return <>{header}<main>
    <section className="hero" id="home">
      <div className="hero-copy">
        <p className="eyebrow"><i className="dot" /> IQRA SULTAN · UI/UX DESIGNER & SOFTWARE ENGINEERING STUDENT</p>
        <h1>Creating Experiences<br />Through <em>Thoughtful</em><br /><em>Design.</em></h1>
        <p className="intro">Exploring creativity, usability, and visual storytelling through six UI/UX design challenges.</p>
        <p className="intro hero-personal">Hello! I’m Iqra, a Software Engineering student interested in creating meaningful digital experiences. This portfolio showcases six UI/UX design challenges where I explored visual design, usability, layout structure, user interaction, and creative problem-solving.</p>
        <div className="hero-actions"><button className="button-primary" onClick={() => section('challenges')}>Explore My Challenges <ArrowUpRight size={16} /></button><button className="button-link" onClick={() => section('about')}>About Me ↗</button></div>
        <div className="hero-foot"><span>KARACHI, PAKISTAN</span><span>SCROLL TO EXPLORE ↓</span></div>
      </div>
      <div className="hero-art"><div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-card card-back"><span>LESS, BUT</span><b>more<br /><i>meaningful.</i></b><hr /></div><div className="art-card card-front"><span>DESIGN NOTES · 01—06</span><div className="art-circle">i<span>.</span></div><b>Form follows<br />how it feels.</b><small>Small details. Thoughtful decisions.</small><div className="art-card-footer">IQRA SULTAN <ArrowUpRight size={15} /></div></div><div className="floating-note">♡ made with intention</div></div>
    </section>
    <section className="marquee"><span>CURIOUS BY NATURE</span><i>✳</i><span>DESIGNING FOR PEOPLE</span><i>✳</i><span>ALWAYS LEARNING</span><i>✳</i></section>

    <section className="section about" id="about">
      {sectionTop('A LITTLE INTRODUCTION', '01 / ABOUT')}
      <div className="about-grid"><h2>About Me<br /><em>Designing with intention.</em></h2><div className="about-text"><p>I’m a Software Engineering student at Jinnah University for Women with an interest in UI/UX design and creating user-friendly digital experiences. Through these design challenges, I explored different digital products and learned how to organize information, improve usability, create visual consistency, and solve design problems.</p><p className="muted">I enjoy turning everyday friction into considered design opportunities.</p></div></div>
      <div className="skills-row">
        {[
          ['01', 'UI Design', 'Thoughtful interfaces'], ['02', 'UX Thinking', 'People-first choices'], ['03', 'Visual Design', 'Clarity with character'],
        ].map(([number, title, description]) => <div className="skill" key={number}><span>{number}</span><b>{title}</b><small>{description}</small></div>)}
        <div className="stat"><strong>06</strong><small>DESIGN CHALLENGES</small></div>
        <div className="stat"><strong>Figma</strong><small>DESIGN TOOL</small></div>
      </div>
      <p className="focus-note">DESIGN FOCUS <b>User-centered design</b></p>
    </section>

    <section className="work section" id="challenges">
      {sectionTop('SIX UNIVERSITY DESIGN CHALLENGES', '02 / THE WORK')}
      <div className="work-heading"><h2>Different needs.<br /><em>Thoughtful solutions.</em></h2><p>Six Daily UI challenges, each with its own goal, visual direction, and five-screen interface showcase.</p></div>
      <div className="project-grid">{projects.map((item, index) => <article className={`project-card card-${index}`} key={item.file}>
        <button className="project-hit" onClick={() => go(`/project/${item.file}`)} aria-label={`View ${item.title} project details`}>
          <div className="project-image"><img className="project-photo" src={`/images/screens/${item.file}-01.svg`} alt={`${item.title} designed frontend screen`} loading="lazy" /><div className="image-shade" /><div className="image-caption">{item.challenge}<span className="image-mark"><ArrowUpRight size={16} /></span></div><img className="project-screen" src={`/images/screens/${item.file}-02.svg`} alt={`${item.title} second UI screen`} /><span className="photo-credit">SCREEN 01 / 05</span></div>
          <div className="project-info"><span className="project-cat">{item.tag}</span><h3>{item.title}</h3><p>{item.desc}</p><div className="project-foot">VIEW DETAILS <ArrowUpRight size={15} /></div></div>
        </button>
      </article>)}</div>
      <p className="concept-note">Five original frontend screens for each challenge, designed as one cohesive app experience.</p>
    </section>

    <section className="process section" id="process">
      {sectionTop('HOW I THINK THROUGH A BRIEF', '03 / THE PROCESS')}
      <div className="process-head"><h2>My design process<br /><em>starts with questions.</em></h2><p>A four-step process keeps the work clear, intentional, and open to refinement.</p></div>
      <div className="process-grid">{[['01', 'Understand', 'Understand the purpose of the challenge and identify user needs.'], ['02', 'Plan', 'Organize information, identify important features, and plan the layout.'], ['03', 'Design', 'Create the interface with suitable typography, colors, components, and layouts.'], ['04', 'Refine', 'Review the design for consistency, usability, readability, and visual clarity.']].map(([number, title, body]) => <div className="process-card" key={number}><span>{number}</span><h3>{title}</h3><p>{body}</p><ArrowUpRight size={15} /></div>)}</div>
    </section>

    <section className="learning section" id="skills">
      <div className="learning-left"><p className="eyebrow">SMALL STEPS, REAL LEARNING</p><h2>Skills Developed<br /><em>through practice.</em></h2><p>Each challenge helped me make the next design decision with more intention and consider how people use a screen.</p><div className="tools-chip">DESIGN TOOL <b>Figma</b></div></div>
      <div className="learning-list">{['Understanding user-centered design', 'Creating visually consistent interfaces', 'Improving layout and content organization', 'Using color and typography effectively', 'Designing for different user needs', 'Understanding how usability shapes experience', 'Communicating through visual hierarchy'].map((text, index) => <div key={text}><span>{String(index + 1).padStart(2, '0')}</span><p>{text}</p><Star size={12} /></div>)}</div>
      <div className="skills-cloud">{['UI Design', 'UX Fundamentals', 'Visual Hierarchy', 'Typography', 'Color Theory', 'Layout Design', 'Information Architecture', 'User-Centered Design', 'Design Inspiration Resources', 'UI Design References'].map(skill => <span key={skill}>{skill}</span>)}</div>
    </section>

    <section className="contact section" id="contact">
      {sectionTop('AN OPEN INVITATION', '04 / CONNECT')}
      <div className="contact-main"><div><h2>Let’s Connect<br /><em>and keep learning.</em></h2><p>Thank you for exploring my UI/UX design portfolio. I’m always interested in learning, improving, and exploring new design opportunities.</p></div>
        <div className="contact-card"><span>GET IN TOUCH</span><h3>Iqra Sultan</h3><p>Software Engineering Student</p><p>Jinnah University for Women</p>
          <a className="editable" href="mailto:iqrasultan8731@gmail.com"><b>Email</b><span>iqrasultan8731@gmail.com</span></a>
          <a className="editable" href="https://www.linkedin.com/in/iqra-sultan-6912b732a/" target="_blank" rel="noreferrer"><b>LinkedIn</b><span>View profile ↗</span></a>
          <div className="editable"><b>Figma</b><span>Add your profile link</span></div>
        </div>
      </div>
    </section>
  </main>{footer}</>;
}

createRoot(document.getElementById('root')).render(<App />);
