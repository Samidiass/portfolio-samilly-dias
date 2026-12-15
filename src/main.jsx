import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const projects = [
  {
    id: '01',
    category: 'CUSTOMER SUCCESS / INTERNO',
    title: 'Izzyway',
    subtitle: 'Tudo do sucesso do cliente em um só lugar.',
    description: 'Projeto desenvolvido por mim e minha colega de trabalho para apoiar nossa rotina de Customer Success, reunindo informações e fluxos importantes do dia a dia em uma única experiência.',
    tags: ['Customer Success', 'Operação', 'Colaboração'],
    accent: '#f04444',
    year: '2025',
    visual: 'archive',
    cardImage: '/manus-storage/public/async-images/LyXYc5xYSDD7SlcjB8rZJJ/image-1.webp',
    image: '/project-previews/izzyway.webp'
  },
  {
    id: '02',
    category: 'PDV / PRODUTO DIGITAL',
    title: 'Mesa Fácil',
    subtitle: 'Um ponto de venda direto, visual e fácil de usar.',
    description: 'Projeto de PDV pensado para deixar a operação mais clara, agilizar o atendimento e transformar tarefas repetitivas em um fluxo simples.',
    tags: ['PDV', 'Produto digital', 'Fluxo de venda'],
    accent: '#b437ff',
    year: '2024',
    visual: 'lumen',
    cardImage: '/manus-storage/public/async-images/LyXYc5xYSDD7SlcjB8rZJJ/image-2.webp',
    image: '/project-previews/mesa-facil.webp'
  },
  {
    id: '03',
    category: 'GESTÃO / FERRAMENTA WEB',
    title: 'Controle 95',
    subtitle: 'Controle claro para decisões mais rápidas.',
    description: 'Ferramenta web para centralizar controles e acompanhar informações importantes com uma interface objetiva, prática e fácil de consultar.',
    tags: ['Gestão', 'Interface', 'Web'],
    accent: '#ff6b3d',
    year: '2024',
    visual: 'signal',
    cardImage: '/manus-storage/public/async-images/LyXYc5xYSDD7SlcjB8rZJJ/image-3.webp',
    image: '/project-previews/controle-95.png'
  }
];

const stack = [
  { name: 'JavaScript', type: 'Linguagem', level: '90%', note: 'lógica & interação' },
  { name: 'React', type: 'Interface', level: '86%', note: 'componentes vivos' },
  { name: 'TypeScript', type: 'Linguagem', level: '78%', note: 'clareza em escala' },
  { name: 'CSS / Motion', type: 'Expressão', level: '92%', note: 'detalhe & ritmo' },
  { name: 'Figma', type: 'Produto', level: '82%', note: 'ideia antes do código' },
  { name: 'Git / GitHub', type: 'Processo', level: '84%', note: 'colaboração aberta' }
];

const lights = [
  { label: 'S', word: 'sobre', position: 'one' },
  { label: 'P', word: 'projetos', position: 'two' },
  { label: 'T', word: 'tecnologias', position: 'three' },
  { label: 'C', word: 'contato', position: 'four' }
];

const icons = {
  arrow: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" /></svg>,
  external: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 5h5v5M19 5l-9 9" /><path d="M18 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></svg>,
  close: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>,
  github: <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 .7A11.3 11.3 0 0 0 8.4 22.9c.57.1.78-.25.78-.55v-2c-3.18.7-3.85-1.34-3.85-1.34-.52-1.32-1.27-1.67-1.27-1.67-1.04-.72.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.25 3.33.95.1-.74.4-1.25.73-1.54-2.54-.29-5.2-1.27-5.2-5.66 0-1.25.45-2.27 1.18-3.07-.12-.3-.51-1.45.11-3.02 0 0 .96-.31 3.12 1.17a10.75 10.75 0 0 1 5.68 0c2.16-1.48 3.12-1.17 3.12-1.17.62 1.57.23 2.72.12 3.02.73.8 1.17 1.82 1.17 3.07 0 4.4-2.67 5.37-5.22 5.65.41.35.78 1.04.78 2.1v3.1c0 .3.21.66.8.55A11.3 11.3 0 0 0 12 .7Z" /></svg>,
  linkedin: <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M5.2 3.6A2.2 2.2 0 1 1 .8 3.6a2.2 2.2 0 0 1 4.4 0ZM1.1 8h4.2v12.7H1.1V8Zm6.8 0h4v1.74h.06c.56-1.06 1.92-2.18 3.95-2.18 4.23 0 5 2.78 5 6.4v6.74h-4.18v-5.98c0-1.43-.03-3.27-2.06-3.27-2.07 0-2.38 1.56-2.38 3.17v6.08H7.9V8Z" /></svg>,
  mail: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 6 8 6 8-6" /><rect x="3" y="5" width="18" height="14" rx="1.5" /></svg>,
  spark: <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="m12 1.8 1.45 7.27L20.7 12l-7.25 1.45L12 20.7l-1.45-7.25L3.3 12l7.25-2.93L12 1.8Z" /></svg>,
};

function Noise() {
  return <div className="noise" aria-hidden="true" />;
}

function App() {
  const [activeProject, setActiveProject] = useState(null);
  const [filter, setFilter] = useState('todos');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [signal, setSignal] = useState(0);
  const [portalOpen, setPortalOpen] = useState(false);
  const [activeLight, setActiveLight] = useState(null);
  const [arcadeIndex, setArcadeIndex] = useState(0);
  const heroRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') setActiveProject(null);
      if (event.key === 'ArrowRight') setArcadeIndex((index) => (index + 1) % projects.length);
      if (event.key === 'ArrowLeft') setArcadeIndex((index) => (index - 1 + projects.length) % projects.length);
      if (event.key === 'Enter' && document.activeElement?.closest('.arcade-cabinet')) setActiveProject(projects[arcadeIndex]);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const filteredProjects = useMemo(() => {
    if (filter === 'todos') return projects;
    return projects.filter((project) => project.category.toLowerCase().includes(filter) || project.tags.some((tag) => tag.toLowerCase().includes(filter)));
  }, [filter]);

  useEffect(() => {
    setArcadeIndex(0);
  }, [filter]);

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const enterPortal = (id, label = 'projetos') => {
    setActiveLight(null);
    setPortalOpen(false);
    scrollTo(id);
  };

  const openArcadeProject = (index) => {
    setArcadeIndex(index);
    setActiveProject(filteredProjects[index] || projects[index]);
  };

  const moveArcade = (direction) => {
    const total = filteredProjects.length || projects.length;
    setArcadeIndex((index) => (index + direction + total) % total);
  };

  const playArcade = () => {
    setActiveProject(filteredProjects[arcadeIndex] || filteredProjects[0] || projects[0]);
  };

  const moveHero = (event) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    heroRef.current.style.setProperty('--mx', `${((event.clientX - rect.left) / rect.width - .5) * 2}`);
    heroRef.current.style.setProperty('--my', `${((event.clientY - rect.top) / rect.height - .5) * 2}`);
  };

  return (
    <div className="site-shell">
      <Noise />
      <div className="top-progress" aria-hidden="true"><span /></div>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <button className="wordmark" onClick={() => scrollTo('top')} aria-label="Voltar ao início">
          <span className="wordmark-mark">SD</span>
          <span className="wordmark-copy">Samilly<br /><b>Dias</b></span>
        </button>
        <nav className={menuOpen ? 'open' : ''} aria-label="Navegação principal">
          <button onClick={() => scrollTo('about')}><span>01</span> Sobre</button>
          <button onClick={() => scrollTo('projects')}><span>02</span> Projetos</button>
          <button onClick={() => scrollTo('stack')}><span>03</span> Stack</button>
          <button onClick={() => scrollTo('contact')}><span>04</span> Contato</button>
        </nav>
        <div className="header-status"><i /> disponível para criar <b>↗</b></div>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menu"><span /><span /></button>
      </header>

      <main>
        <section className={`hero ${portalOpen ? 'portal-open' : ''}`} id="top" ref={heroRef} onMouseMove={moveHero}>
          <div className="hero-scanlines" aria-hidden="true" />
          <div className="hero-grid" aria-hidden="true" />
          <div className="hawkins-vignette" aria-hidden="true" />
          <div className="light-wire light-wire-top" aria-hidden="true" />
          <div className="light-wire light-wire-bottom" aria-hidden="true" />
          <div className="fairy-lights" aria-hidden="true">{Array.from({ length: 18 }, (_, index) => <span key={index} className={`fairy-bulb tone-${index % 6}`} />)}</div>
          <div className="string-lights" aria-label="Navegação por luzes">
            {lights.map((light) => <button key={light.label} className={`string-light light-${light.position} ${activeLight === light.word ? 'lit' : ''}`} onClick={() => enterPortal(light.word === 'sobre' ? 'about' : light.word === 'tecnologias' ? 'stack' : light.word === 'contato' ? 'contact' : 'projects')} aria-label={`Ir para ${light.word}`}><span className="bulb"><i /></span><b>{light.label}</b><small>{light.word}</small></button>)}
          </div>
          <div className="hero-copy">
            <div className="eyebrow reveal"><span className="eyebrow-dot" /> hawkins, indiana / 1983 <span className="eyebrow-line" /></div>
            <div className="hero-kicker reveal delay-1">uma garota, um teclado e <em>um portal</em></div>
            <h1 className="hero-title reveal delay-2" data-text="Samilly">Samilly</h1>
            <h2 className="hero-title hero-title-outline reveal delay-3">Dias<span className="hero-star">{icons.spark}</span></h2>
            <p className="hero-intro reveal delay-4">Eu transformo linhas de código em <strong>experiências que ficam</strong> na memória.</p>
            <div className="hero-actions reveal delay-5">
              <button className="button button-primary" onClick={() => enterPortal('projects')}>acender o portal {icons.arrow}</button>
              <button className="text-link" onClick={() => scrollTo('about')}>tem uma história aqui <span>↓</span></button>
            </div>
          </div>
          <div className="hero-portrait-wrap reveal delay-2">
            <div className="portrait-glow" />
            <div className="portrait-frame">
              <div className="portrait-placeholder">
                <div className="portrait-orbit orbit-one" /><div className="portrait-orbit orbit-two" />
                <img className="portrait-photo" src="/samilly-portrait.jpg" alt="Samilly Dias" />
                <span className="portrait-label">retrato / perfil<br /><b>2025—26</b></span>
                <span className="portrait-coords">14° 14' S<br />50° 13' W</span>
                <div className="portrait-crosshair">+</div>
              </div>
              <div className="portrait-corner corner-tl" /><div className="portrait-corner corner-br" />
            </div>
            <div className="portrait-note"><span>01</span> trocar esta imagem<br />pela sua história</div>
          </div>
          <div className="hero-side-note">CLIQUE NAS LUZES <span>✦</span></div>
          <div className="hero-meta"><span>HAWKINS / 1983</span><span>FULL-STACK<br />DEVELOPER</span></div>
          <div className="hero-signal">SINAL <b>#{String(signal).padStart(2, '0')}</b><button onClick={() => setSignal((value) => (value + 1) % 100)} aria-label="Trocar sinal">↻</button></div>
          <div className="portal-flare" aria-hidden="true"><span>entrando no mundo invertido</span></div>
        </section>

        <section className="marquee" aria-label="Especialidades">
          <div className="marquee-track"><span>INTERFACES COM ALMA</span><i>✦</i><span>FRONT-END COM INTENÇÃO</span><i>✦</i><span>IDEIAS EM MOVIMENTO</span><i>✦</i><span>INTERFACES COM ALMA</span><i>✦</i></div>
        </section>

        <section className="about section-wrap" id="about">
          <div className="section-index">01 <span>/</span> 04</div>
          <div className="about-grid">
            <div className="section-heading"><div className="section-label">sobre mim</div><h2>Curiosa<br /><i>por natureza.</i></h2></div>
            <div className="about-body"><p className="lead-copy">Sou Samilly e estou começando agora na área de programação, transformando curiosidade, estudo e vontade de aprender em experiências digitais.</p><p>Estou construindo minha trajetória com projetos que me desafiam a entender melhor os problemas e encontrar soluções simples, bonitas e funcionais.</p><p>Este portfólio reúne esse começo: um espaço para mostrar o que já estou criando e tudo o que ainda quero aprender e transformar em <span className="red-underline">código.</span></p><button className="button button-ghost" onClick={() => scrollTo('contact')}>vamos conversar {icons.arrow}</button></div>
            <div className="about-stamp"><span>SD</span><small>feito com<br />curiosidade</small></div>
          </div>
          <div className="about-facts"><div><b>∞</b><span>perguntas<br />por projeto</span></div><div><b>agora</b><span>começando<br />na área</span></div><div><b>100%</b><span>vontade de<br />aprender</span></div><div className="fact-quote">“O detalhe é onde a<br /><em>ideia ganha voz.</em>”</div></div>
        </section>

        <section className="projects upside-down section-wrap" id="projects">
          <div className="upside-particles" aria-hidden="true" />
          <div className="section-index">02 <span>/</span> 04</div>
          <div className="upside-caption">✦ mundo invertido / fita 02 ✦</div>
          <div className="projects-top"><div className="section-heading"><div className="section-label">do outro lado</div><h2>Projetos que<br /><i>deixam sinal.</i></h2></div><p className="section-aside">A luz apagou. A tela virou. Agora você está do outro lado — onde cada projeto guarda uma pista daquilo que eu sei construir.</p></div>
          <div className="arcade-cabinet">
            <div className="arcade-marquee"><span>SD</span><b>THE UPSIDE DOWN<br /><i>PROJECT ARCADE</i></b><span>1983</span></div>
            <div className="filter-bar arcade-filter"><span>selecionar fase</span>{['todos', 'customer success', 'pdv', 'gestão'].map((item) => <button className={filter === item ? 'active' : ''} key={item} onClick={() => setFilter(item)}>{item}</button>)}<span className="filter-count">{String(filteredProjects.length).padStart(2, '0')} fases</span></div>
            <div className="arcade-screen"><div className="screen-scan" /><div className="project-list">{filteredProjects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} onOpen={() => openArcadeProject(index)} selected={index === arcadeIndex} />)}</div></div>
            <div className="arcade-controls"><div className="arcade-joystick"><span className="joystick-stick" /><span className="joystick-base" /></div><div className="arcade-instructions"><b>◀ / ▶</b><span>mover seleção</span><b>ENTER</b><span>abrir projeto</span></div><div className="arcade-buttons"><button onClick={() => moveArcade(-1)} aria-label="Projeto anterior">◀</button><button className="play-button" onClick={playArcade}>JOGAR</button><button onClick={() => moveArcade(1)} aria-label="Próximo projeto">▶</button></div></div>
            <div className="projects-foot"><span>mais fases em breve <i>✦</i></span><a href="https://github.com/Samidiass" target="_blank" rel="noreferrer">ver github {icons.external}</a></div>
          </div>
        </section>

        <section className="stack section-wrap" id="stack">
          <div className="section-index">03 <span>/</span> 04</div>
          <div className="stack-grid"><div className="section-heading"><div className="section-label">meu arsenal</div><h2>Ferramentas<br /><i>para dar forma.</i></h2><p className="stack-intro">Tecnologia muda rápido. O que não muda é a vontade de entender, testar e construir melhor.</p></div><div className="stack-list">{stack.map((tool, index) => <div className="stack-item" key={tool.name}><div className="stack-number">0{index + 1}</div><div className="stack-name"><b>{tool.name}</b><span>{tool.type}</span></div><div className="stack-meter"><div style={{ width: tool.level }} /></div><span className="stack-note">{tool.note}</span></div>)}</div></div>
          <div className="stack-bottom"><span>aprendendo sempre / <b>sem atalhos</b></span><div className="stack-orbit"><span /><span /><span /></div><span>última atualização <b>12.25</b></span></div>
        </section>

        <section className="contact section-wrap" id="contact">
          <div className="contact-shape shape-one" /><div className="contact-shape shape-two" />
          <div className="section-index">04 <span>/</span> 04</div>
          <div className="contact-content"><div className="section-label">contato aberto</div><h2>Tem uma ideia<br />meio <i>estranha?</i></h2><p>Estou começando agora na área e adoraria conversar sobre ideias, oportunidades e projetos para aprender construindo.</p><a className="contact-mail" href="mailto:samilly.dev1817@gmail.com">samilly.dev1817@gmail.com {icons.arrow}</a><div className="socials"><a href="https://github.com/Samidiass" target="_blank" rel="noreferrer">{icons.github}<span>GitHub</span></a><a href="https://www.linkedin.com/in/samillydias/" target="_blank" rel="noreferrer">{icons.linkedin}<span>LinkedIn</span></a><a href="mailto:samilly.dev1817@gmail.com">{icons.mail}<span>E-mail</span></a></div></div>
          <div className="contact-side"><span>você chegou<br />ao fim da fita.</span><b>◼</b><span>agora aperte<br />play de novo.</span></div>
        </section>
      </main>

      <footer className="site-footer"><div className="footer-brand"><span className="wordmark-mark">SD</span><span>© 2025 Samilly Dias<br /><small>feito entre código & café</small></span></div><div className="footer-center">não é o upside down.<br /><i>é só a minha versão do mundo.</i></div><button onClick={() => scrollTo('top')}>voltar ao topo <span>↑</span></button></footer>

      {activeProject && <div className="project-modal-backdrop" onClick={() => setActiveProject(null)}><article className="project-modal" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setActiveProject(null)} aria-label="Fechar projeto">{icons.close}</button><div className="modal-content"><div className="section-label">{activeProject.category} / {activeProject.year}</div><h2>{activeProject.title}</h2><p className="modal-subtitle">{activeProject.subtitle}</p><p>{activeProject.description}</p><div className="modal-tags">{activeProject.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div></article></div>}
    </div>
  );
}

function ProjectCard({ project, index, onOpen, selected }) {
  return <button className={`project-card card-${index + 1} ${selected ? 'is-selected' : ''}`} onClick={onOpen}><div className={`project-visual visual-${project.visual}`}><img className="project-image" src={project.cardImage || project.image} alt="" /><div className="visual-noise" /><span className="visual-id">{project.id} / {project.year}</span><div className="visual-art"><i /><b>{project.title}</b><small>{project.tags.join(' · ')}</small></div><span className="visual-open">abrir prévia <span>↗</span></span></div><div className="project-card-meta"><div><span>{project.category}</span><h3>{project.title}</h3><p>{project.subtitle}</p></div><span className="card-arrow">↗</span></div></button>;
}

createRoot(document.getElementById('root')).render(<App />);
