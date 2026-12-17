import { useEffect, useRef, useState } from 'react';
import UseAnimations from 'react-useanimations';
import githubAnimation from 'react-useanimations/lib/github';
import arrowRightAnimation from 'react-useanimations/lib/arrowRight';
import mailAnimation from 'react-useanimations/lib/mail';
import ConstellationField from './components/ConstellationField.tsx';
import DotImageReveal from './components/DotImageReveal.tsx';

const sections = ['About', 'Focus', 'Projects', 'Journey', 'Contact'];
const projects = [
  { n: '01', name: 'Efoot-Auction', kind: 'REAL-TIME MULTIPLAYER', desc: 'A live football player auction for 2–8 managers, with shared rooms, synced bidding, budgets, timers, squads, and tournament results.', build: 'Built the shared auction flow with Socket.IO so bids, budgets, timers, squads, and results stay in sync for every manager.', tags: ['Node.js', 'Express', 'Socket.IO'], color: 'lime', image: 'LIVE AUCTION / MANAGERS IN SYNC', repo: 'https://github.com/maditya1412/Efoot-Auction', live: 'https://efoot-auction.netlify.app/', media: null },
  { n: '02', name: 'Afterglow', kind: 'SPOTIFY-POWERED MUSIC APP', desc: 'A custom music app for searching tracks, listening through Spotify, and managing playlists.', build: 'Connected Spotify search and playback to playlist features in a custom-built web experience.', tags: ['JavaScript', 'Spotify Web API', 'Playback SDK'], color: 'plum', image: 'AFTERGLOW / LISTENING ROOM', repo: 'https://github.com/maditya1412/Afterglow', live: 'https://afterglow-2511.netlify.app/', media: null },
  { n: '03', name: 'Offline Dictionary', kind: 'DESKTOP APP · FIRST PROJECT', desc: 'An English dictionary that works offline, saves entries and search history locally, and reads words, meanings, and examples aloud.', build: 'Built the Tkinter interface, local SQLite storage, and offline speech output with pyttsx3. My first project.', tags: ['Python', 'Tkinter', 'SQLite', 'pyttsx3'], color: 'blue', image: 'WORDS / SPOKEN ALOUD', repo: 'https://github.com/maditya1412/Offline-Text-to-Speech-Dictionary', media: null },
];

function Icon({ name }) {
  const animated = { github: githubAnimation, arrow: arrowRightAnimation, mail: mailAnimation };
  if (animated[name]) return <span className="animated-icon"><UseAnimations animation={animated[name]} size={18} /></span>;
  const paths = {
    arrow: <><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,
    github: <><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
    close: <><path d="m18 6-12 12M6 6l12 12"/></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
  };
  return <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

function App() {
  const [loading, setLoading] = useState(true);
  const [loaderMessage, setLoaderMessage] = useState('LOADING A LITTLE CURIOSITY');
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [flippedSkills, setFlippedSkills] = useState({});
  const [projectOpen, setProjectOpen] = useState(false);
  const [projectHover, setProjectHover] = useState(false);
  const cursorRef = useRef(null);
  const menuTriggerRef = useRef(null);
  const swipeStart = useRef(null);
  const loaderTimer = useRef(null);
  const actionTimer = useRef(null);
  const touch = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;

  useEffect(() => {
    loaderTimer.current = window.setTimeout(() => setLoading(false), 950);
    return () => {
      window.clearTimeout(loaderTimer.current);
      window.clearTimeout(actionTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuTriggerRef.current?.focus();
      }
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  useEffect(() => {
    const node = cursorRef.current;
    if (!node || touch || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y, raf;
    const move = (e) => { tx = e.clientX; ty = e.clientY; };
    const draw = () => { x += (tx - x) * .14; y += (ty - y) * .14; node.style.transform = `translate3d(${x}px, ${y}px, 0)`; raf = requestAnimationFrame(draw); };
    addEventListener('pointermove', move); draw();
    return () => { removeEventListener('pointermove', move); cancelAnimationFrame(raf); };
  }, [touch]);

  useEffect(() => {
    const els = [...document.querySelectorAll('[data-reveal]')];
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      entry.target.classList.toggle('is-visible', entry.isIntersecting);
    }), { threshold: .14, rootMargin: '0px 0px -45px 0px' });
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [loading]);

  const runTransition = (action, message) => {
    window.clearTimeout(loaderTimer.current);
    window.clearTimeout(actionTimer.current);
    setLoaderMessage(message);
    setLoading(true);
    actionTimer.current = window.setTimeout(() => {
      action();
      actionTimer.current = null;
    }, 170);
    loaderTimer.current = window.setTimeout(() => {
      setLoading(false);
      loaderTimer.current = null;
    }, 690);
  };

  const jump = (id) => runTransition(() => {
    if (menuOpen) {
      setMenuOpen(false);
      requestAnimationFrame(() => menuTriggerRef.current?.focus());
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }, 'SECTION SHIFT / ' + id.toUpperCase());

  const changeProject = (index) => {
    setActive(index);
    setProjectOpen(false);
    setProjectHover(false);
  };

  const flipSkillCard = (id) => runTransition(() => {
    setFlippedSkills((previous) => ({ ...previous, [id]: !previous[id] }));
  }, 'REVEALING SKILLS');

  const toggleProjectDetails = () => runTransition(() => {
    setProjectOpen((previous) => !previous);
  }, 'SWITCHING PROJECT VIEW');
  const moveGlyph = (event) => {
    if (event.pointerType !== 'mouse' || touch) return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--glyph-x', `${((event.clientX - rect.left) / rect.width) * 100}%`);
    event.currentTarget.style.setProperty('--glyph-y', `${((event.clientY - rect.top) / rect.height) * 100}%`);
  };

  return <>
    <ConstellationField background="#12151d" baseColor="#a9afc1" accentColor="#ae9bff" density={78} dotSize={55} speed={18} hover={12} linkDistance={145} style={{ position: 'fixed', inset: 0, zIndex: 0, minWidth: 0, minHeight: 0, width: '100vw', height: '100vh', pointerEvents: 'none' }} />
    <div className={`preloader ${loading ? 'preloader--on' : 'preloader--off'}`} aria-hidden={!loading}>
      <div className="loader-container" aria-hidden="true"><div className="loader-3d"><div className="loader-inner"><i className="loader-face loader-face-front"/><i className="loader-face loader-face-back"/><i className="loader-face loader-face-right"/><i className="loader-face loader-face-left"/><i className="loader-face loader-face-top"/><i className="loader-face loader-face-bottom"/></div></div></div><p role="status" aria-live="polite">{loaderMessage}</p>
    </div>
    <div className="cursor-aura" ref={cursorRef} aria-hidden="true" />
    <a className="skip-link" href="#main-content">Skip to content</a>
    <header className="topbar">
      <a className="brand" href="#home" onClick={(e) => { e.preventDefault(); jump('home'); }}><span className="brand-dot">A</span><span>ADITYA<br/>MEHTA</span></a>
      <span className="topbar-note">AVAILABLE FOR SELECT PROJECTS & COLLABORATIONS</span>
      <button ref={menuTriggerRef} className={`menu-trigger ${menuOpen ? 'is-open' : ''}`} onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="section-navigation"><Icon name={menuOpen ? 'close' : 'menu'} /><span>{menuOpen ? 'CLOSE' : 'MENU'}</span></button>
    </header>
    <nav id="section-navigation" aria-label="Section navigation" className={`nav-overlay ${menuOpen ? 'nav-overlay--open' : ''}`} aria-hidden={!menuOpen}>
      <div className="nav-overlay-inner"><span className="eyebrow">TAKE THE SHORTCUT</span>{sections.map((label, i) => <button key={label} onClick={() => jump(label.toLowerCase())} tabIndex={menuOpen ? 0 : -1}><small>0{i + 1}</small>{label}<Icon name="arrow" /></button>)}<span className="nav-foot">SCROLL AT YOUR OWN PACE <b>↘</b></span></div>
    </nav>

    <main id="main-content" tabIndex="-1">
      <section className="hero" id="home">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-copy">
          <div className="eyebrow hero-eyebrow" data-reveal>COMPUTER SCIENCE · CYBERSECURITY + SOFTWARE</div>
          <h1 className="hero-title" data-reveal><span>Aditya</span><span>Mehta<span className="hero-title-period">.</span></span></h1>
          <p className="hero-line" data-reveal>I turn curiosity into<br/><em>things you can use.</em></p>
          <div className="hero-bottom-row" data-reveal><button className="round-link" onClick={() => jump('about')} aria-label="Scroll to about"><span>SCROLL TO<br/>MEET ME</span><b>↓</b></button><p>Exploring how systems work.<br/>Building ideas into something real.</p></div>
        </div>
        <div className="hero-art-stage hero-photo-stage" data-reveal role="img" aria-label="Portrait of Aditya Mehta revealed through a dot portal">
          <div className="portal-shell">
            <DotImageReveal image="/assets/profile-cutout.png" dots={20} gap={8} intensity={6} radius={170} background="transparent" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", borderRadius: "50%", overflow: "hidden", background: "transparent" }} />
          </div>
        </div>
        <div className="hero-index"><span>PORTFOLIO / 2026</span><span>01 — 06</span></div>
      </section>

      <section className="about section-pad" id="about">
        <div className="section-label" data-reveal><span>01</span><b>A LITTLE ABOUT ME</b><i /></div>
        <div className="about-layout"><h2 data-reveal>Curious about<br/>what’s <span>under the hood.</span></h2><div className="about-body" data-reveal><p>I’m a computer science student drawn to the way software, systems, and security fit together. I learn by making things: trying an idea, figuring out what breaks, and building it better.</p><div className="about-triad"><article><small>CURRENT FOCUS</small><h3>Cybersecurity<br/>& software</h3></article><article><small>APPROACH</small><h3>Learn by<br/>building</h3></article><article><small>MINDSET</small><h3>Stay curious.<br/>Keep improving.</h3></article></div></div></div>
        <div className="section-stamp">NOT AN EXPERT IN EVERYTHING.<br/>JUST CURIOUS ENOUGH TO TRY.</div>
      </section>

      <section className="focus section-pad" id="focus">
        <div className="section-label" data-reveal><span>02</span><b>WHAT I’M EXPLORING</b><i /></div>
        <h2 data-reveal>A growing <span>toolkit.</span></h2>
        <div className="focus-grid">
          <button type="button" className={'focus-card focus-card--wide ' + (flippedSkills.programming ? 'is-flipped' : '')} data-reveal aria-expanded={Boolean(flippedSkills.programming)} onClick={() => flipSkillCard('programming')}>
            <span className="focus-card-inner">
              <span className="focus-face focus-face-front" aria-hidden={Boolean(flippedSkills.programming)}>
                <span className="focus-num">01 / CODE</span>
                <span className="focus-art code-art"><span>&lt;/&gt;</span><i>0101<br/>1010<br/>0110</i></span>
                <span className="focus-card-title">Programming</span>
                <span className="focus-card-cta">CLICK TO EXPLORE</span>
                <span className="focus-arrow">↗</span>
              </span>
              <span className="focus-face focus-face-back" aria-hidden={!flippedSkills.programming}>
                <span className="focus-num">01 / PROGRAMMING</span>
                <span className="focus-back-title">Code & build</span>
                <span className="skill-list">{['Java', 'Python', 'C', 'JavaScript', 'HTML', 'CSS', 'Node.js', 'Express', 'Socket.IO'].map((skill) => <span className="skill-chip" key={skill}>{skill}</span>)}</span>
                <span className="focus-card-cta">CLICK TO RETURN</span>
              </span>
            </span>
          </button>
          <button type="button" className={'focus-card ' + (flippedSkills.security ? 'is-flipped' : '')} data-reveal aria-expanded={Boolean(flippedSkills.security)} onClick={() => flipSkillCard('security')}>
            <span className="focus-card-inner">
              <span className="focus-face focus-face-front" aria-hidden={Boolean(flippedSkills.security)}>
                <span className="focus-num">02 / DEFENSE</span>
                <span className="focus-art security-art"><span>◈</span><i className="ring ring-1"/><i className="ring ring-2"/></span>
                <span className="focus-card-title">Cybersecurity</span>
                <span className="focus-card-cta">CLICK TO EXPLORE</span>
                <span className="focus-arrow">↗</span>
              </span>
              <span className="focus-face focus-face-back" aria-hidden={!flippedSkills.security}>
                <span className="focus-num">02 / CYBERSECURITY</span>
                <span className="focus-back-title">Security foundations</span>
                <span className="skill-list">{['Networks', 'Cryptography', 'Security fundamentals'].map((skill) => <span className="skill-chip" key={skill}>{skill}</span>)}</span>
                <span className="focus-card-cta">CLICK TO RETURN</span>
              </span>
            </span>
          </button>
          <button type="button" className={'focus-card ' + (flippedSkills.systems ? 'is-flipped' : '')} data-reveal aria-expanded={Boolean(flippedSkills.systems)} onClick={() => flipSkillCard('systems')}>
            <span className="focus-card-inner">
              <span className="focus-face focus-face-front" aria-hidden={Boolean(flippedSkills.systems)}>
                <span className="focus-num">03 / SYSTEMS</span>
                <span className="focus-art systems-art"><span>~/</span><i>root@curious:~$</i></span>
                <span className="focus-card-title">Systems & tools</span>
                <span className="focus-card-cta">CLICK TO EXPLORE</span>
                <span className="focus-arrow">↗</span>
              </span>
              <span className="focus-face focus-face-back" aria-hidden={!flippedSkills.systems}>
                <span className="focus-num">03 / SYSTEMS & TOOLS</span>
                <span className="focus-back-title">Tools I use</span>
                <span className="skill-list">{['Linux', 'Git', 'Command line', 'SQLite', 'Tkinter', 'pyttsx3', 'Spotify Web API', 'Playback SDK'].map((skill) => <span className="skill-chip" key={skill}>{skill}</span>)}</span>
                <span className="focus-card-cta">CLICK TO RETURN</span>
              </span>
            </span>
          </button>
        </div>
      </section>

      <section className="projects section-pad" id="projects">
        <div className="section-label" data-reveal><span>03</span><b>SELECTED EXPERIMENTS</b><i /></div>
        <div className="projects-heading" data-reveal>
          <h2>Built to learn.<br/><span>Made to work.</span></h2>
          <div className="carousel-controls">
            <button onClick={() => changeProject((active + projects.length - 1) % projects.length)} aria-label="Previous project">←</button>
            <span>0{active + 1} <i>/</i> 0{projects.length}</span>
            <button onClick={() => changeProject((active + 1) % projects.length)} aria-label="Next project">→</button>
          </div>
        </div>
        <div className={'project-view project-view--' + projects[active].color + (projectOpen ? ' project-view--open' : '') + (projectHover ? ' project-view--hover' : '')} role="region" aria-roledescription="carousel" aria-label="Selected projects" tabIndex="0"
          onPointerEnter={(event) => { if (event.pointerType === 'mouse') setProjectHover(true); }}
          onPointerLeave={(event) => { if (event.pointerType === 'mouse') setProjectHover(false); }}
          onFocusCapture={() => setProjectHover(true)}
          onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setProjectHover(false); }}
          onKeyDown={(event) => {
            if (event.key === 'ArrowRight') { event.preventDefault(); changeProject((active + 1) % projects.length); }
            if (event.key === 'ArrowLeft') { event.preventDefault(); changeProject((active + projects.length - 1) % projects.length); }
          }}
          onPointerDown={(event) => {
            if (event.target instanceof Element && event.target.closest('button, a')) return;
            swipeStart.current = event.clientX;
          }}
          onPointerUp={(event) => {
            if (swipeStart.current === null) return;
            const delta = event.clientX - swipeStart.current;
            if (Math.abs(delta) > 55) changeProject((active + (delta < 0 ? 1 : projects.length - 1)) % projects.length);
            swipeStart.current = null;
          }}
          onPointerCancel={() => { swipeStart.current = null; }}>
          <div className="project-visual" key={projects[active].n}>
            {projects[active].media?.type === 'image' && <img className="project-media" src={projects[active].media.src} alt={projects[active].name + ' project preview'} />}
            {projects[active].media?.type === 'video' && <video className="project-media" src={projects[active].media.src} poster={projects[active].media.poster} autoPlay muted loop playsInline controls aria-label={projects[active].name + ' project preview'} />}
            {!projects[active].media && <>
              <div className="visual-grain"/>
              <span className="visual-caption">{projects[active].image}</span>
              <div className="visual-window">
                <div className="window-top"><i/><i/><i/><span>VISUAL CONCEPT · {projects[active].n}</span></div>
                {active === 0 && <div className="preview-content auction-preview"><div className="preview-overline"><span>ROOM 8F2A</span><b>LIVE</b></div><small>PLAYER ON THE BLOCK</small><strong>J. BELLINGHAM</strong><div className="player-meta">MIDFIELDER <span>REAL MADRID</span></div><div className="bid-strip"><div><small>TOP BID</small><b>€ 84.0M</b></div><div><small>TIME LEFT</small><b>00:08</b></div></div><div className="preview-pill">PLACE A BID ↗</div></div>}
                {active === 1 && <div className="preview-content music-preview"><div className="album-art"><span>AFTER<br/>GLOW</span><i/></div><div className="music-meta"><small>NOW PLAYING</small><b>Midnight City</b><span>M83 · Hurry Up, We're Dreaming</span></div><div className="music-progress"><i/></div><div className="music-controls"><span>◀</span><b>Ⅱ</b><span>▶</span></div></div>}
                {active === 2 && <div className="preview-content dictionary-preview"><small>OFFLINE DICTIONARY</small><b>serendipity</b><span className="phonetic">/ˌser.ənˈdɪp.ə.ti/ <i>▶</i></span><p>The occurrence of events by chance in a happy or beneficial way.</p><div className="dictionary-example">“Finding the old photo was pure serendipity.”</div><div className="preview-pill">SAVED LOCALLY · OFFLINE</div></div>}
              </div>
              <span className="visual-number">{projects[active].n}</span>
            </>}
          </div>
          <div className="project-info" aria-live="polite" aria-atomic="true">
                        <div className="project-info-top"><span>{projects[active].kind}</span><span>{projects[active].n} / 03</span></div>
            <div className="project-info-main">
            <h3>{projects[active].name}</h3>
            <p>{projects[active].desc}</p>
            <p className="project-build">{projects[active].build}</p>
            <div className="project-tags">{projects[active].tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            </div>
            <div className="project-actions">
            <div className="project-links">
              <a href={projects[active].repo} target="_blank" rel="noreferrer" aria-label={'View ' + projects[active].name + ' source on GitHub'}>SOURCE <Icon name="github"/></a>
              {projects[active].live ? <a href={projects[active].live} target="_blank" rel="noreferrer" aria-label={'Open ' + projects[active].name + ' live demo'}>LIVE DEMO <Icon name="arrow"/></a> : <span className="demo-pending">DESKTOP APP</span>}
            </div>
            <div className="project-dots">{projects.map((project, index) => <button key={project.n} aria-label={'Show project ' + (index + 1)} className={active === index ? 'selected' : ''} onClick={() => changeProject(index)}/>)}</div>
            </div>
          </div>
          <button type="button" className="project-detail-toggle" onClick={toggleProjectDetails} aria-expanded={projectOpen}>
            {projectOpen ? 'CLOSE DETAILS' : 'TAP TO EXPLORE'}
          </button>
        </div>
        <p className="project-hint"><span className="project-hint-desktop">MOVE OVER THE IMAGE TO REVEAL DETAILS</span><span className="project-hint-mobile">TAP TO REVEAL DETAILS</span> · ARROWS TO BROWSE</p>
      </section>

      <section className="journey section-pad" id="journey">
        <div className="section-label" data-reveal><span>04</span><b>THE JOURNEY SO FAR</b><i /></div><div className="journey-layout"><h2 data-reveal>Early days.<br/><span>Long runway.</span></h2><div className="journey-copy" data-reveal><p>I’m building my computer science foundations one project at a time—learning to code, exploring systems, and following my curiosity about security.</p><p>Next up: get deeper with the fundamentals, keep shipping small useful things, and find harder problems worth solving.</p><div className="journey-mark"><span>IN PROGRESS</span><div><i/><i/><i/><i/><i/><span className="journey-arrow">↗</span></div><small>PLENTY LEFT TO EXPLORE</small></div></div></div>
      </section>

      <section className="contact section-pad" id="contact"><div className="section-label" data-reveal><span>05</span><b>OPEN INVITATION</b><i /></div><div className="contact-layout" data-reveal><div><p className="availability-note">AVAILABLE FOR SELECT PROJECTS & COLLABORATIONS</p><h2>Have a good<br/>problem? <span>Let’s talk.</span></h2></div><div className="contact-right"><p>For projects, learning opportunities, or a conversation about how things work.</p><a className="contact-button" href="mailto:aa.mehta1412@gmail.com"><span>GET IN TOUCH</span><Icon name="arrow"/></a><div className="social-links"><a href="https://github.com/maditya1412" target="_blank" rel="noreferrer">GITHUB <Icon name="github"/></a><a href="https://linkedin.com/in/aditya-mehta-2b09b8347" target="_blank" rel="noreferrer">LINKEDIN <Icon name="arrow"/></a></div></div></div></section>
    </main>
    <footer className="footer"><a className="brand" href="#home" onClick={(e)=>{e.preventDefault();jump('home')}}><span className="brand-dot">A</span><span>ADITYA<br/>MEHTA</span></a><span>MADE WITH CURIOSITY <b>✳</b></span><span>© {new Date().getFullYear()}</span><a href="#home" onClick={(e)=>{e.preventDefault();jump('home')}}>BACK TO TOP ↑</a></footer>
  </>;
}

export default App;












