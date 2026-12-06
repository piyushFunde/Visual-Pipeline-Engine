import { useEffect, useRef, useState } from 'react';
import { Routes, Route, useNavigate, useLocation, Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowUpRight,
  Database,
  GitBranch,
  Globe,
  LogIn,
  Sparkles,
  Type,
  Workflow,
  Zap,
} from 'lucide-react';
import { PipelineUI } from './ui';
import RequireAuth from './components/RequireAuth';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import TemplatesPage from './pages/TemplatesPage';
import { useAuth } from './context/AuthContext';

/* ─── Scroll-reveal hook ─── */
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry || !entry.isIntersecting) return;
        node.classList.add('is-visible');
        observer.unobserve(node);
      },
      { threshold: 0.15, rootMargin: '0px 0px -10% 0px' },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return ref;
}

function Reveal({ as: Tag = 'div', className = '', delay = 0, children, ...props }) {
  const ref = useReveal();
  return (
    <Tag ref={ref} className={`reveal ${className}`.trim()} style={{ '--delay': `${delay}ms`, ...props.style }} {...props}>
      {children}
    </Tag>
  );
}

const workflowNodes = [
  { className: 'preview-node--trigger', label: 'Input', detail: 'Form trigger', number: '01', icon: LogIn },
  { className: 'preview-node--process', label: 'Text', detail: 'Format the data', number: '02', icon: Type },
  { className: 'preview-node--decision', label: 'Condition', detail: 'Check the request', number: '03', icon: GitBranch },
  { className: 'preview-node--output', label: 'API', detail: 'Send request', number: '04', icon: Globe },
];

function WorkflowPreview() {
  return (
    <div className="workflow-preview" aria-label="Preview of a connected Replayflow workflow">
      <div className="preview-window-bar">
        <div className="preview-window-dots" aria-hidden="true"><i /><i /><i /></div>
        <span>New workflow</span>
        <span className="preview-saved"><span aria-hidden="true" /> All changes saved</span>
      </div>
      <div className="preview-canvas">
        <div className="preview-grid" aria-hidden="true" />
        <svg className="preview-connections" viewBox="0 0 640 360" aria-hidden="true">
          <path d="M170 112 C207 112 202 205 240 205" />
          <path d="M400 205 C438 205 430 112 470 112" />
          <path d="M400 205 C438 205 430 284 470 284" />
          <circle cx="170" cy="112" r="4" />
          <circle cx="240" cy="205" r="4" />
          <circle cx="400" cy="205" r="4" />
          <circle cx="470" cy="112" r="4" />
          <circle cx="470" cy="284" r="4" />
        </svg>
        {workflowNodes.map((node, index) => {
          const Icon = node.icon;
          return (
            <div key={node.number} className={`preview-node ${node.className}`} style={{ '--node-delay': `${index * 300}ms` }}>
              <span className="preview-node-icon" aria-hidden="true"><Icon size={15} strokeWidth={1.7} /></span>
              <span><strong>{node.label}</strong><small>{node.detail}</small></span>
              <span className="preview-node-port" aria-hidden="true" />
            </div>
          );
        })}
        <div className="preview-insight"><span className="insight-pulse" aria-hidden="true" /> Your flow, at a glance</div>
      </div>
      <div className="preview-footer">
        <span>4 nodes</span><span>3 connections</span>
        <span className="preview-zoom" aria-hidden="true">− &nbsp; 100% &nbsp; +</span>
      </div>
    </div>
  );
}

function ReplayflowMark() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" fill="none" style={{ color: '#a3d5b7' }}>
      <circle cx="6.5" cy="23.5" r="3" fill="currentColor" stroke="none" />
      <path d="M7.5 23.5 C13.5 23.5 11.5 13 17.5 13" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      <path d="M17.5 7.2 C17.5 6.3 18.5 5.8 19.3 6.3 L27.3 11.9 C28 12.4 28 13.4 27.3 13.9 L19.3 19.5 C18.5 20 17.5 19.5 17.5 18.6 Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

const TEMPLATES_SHOWCASE = [
  { title: 'Support Ticket Classifier & Auto-Responder', desc: 'Classify tickets and route urgent ones to Slack automatically.', tags: ['support', 'llm'] },
  { title: 'Customer Feedback Sentiment Triage', desc: 'Analyze sentiment and escalate negative feedback.', tags: ['sentiment', 'condition'] },
  { title: 'Cold Sales Email Personalizer', desc: 'Generate personalized outreach emails from lead data.', tags: ['sales', 'llm'] },
  { title: 'Document QA & Summarizer', desc: 'Answer questions and summarize long documents.', tags: ['rag', 'llm'] },
];

const PRICING = [
  {
    name: 'Starter', price: 'Free', desc: 'Perfect for individuals and side projects.',
    features: ['5 workflows', '100 runs/month', 'Flow Doctor', 'Community support'],
    cta: 'Get started free', accent: false,
  },
  {
    name: 'Pro', price: '$49/mo', desc: 'For professionals who need more power.',
    features: ['Unlimited workflows', '10,000 runs/month', 'Deploy as Chatbot & API', 'Priority support', 'Run history & replay', 'Test cases'],
    cta: 'Start Pro trial', accent: true,
  },
  {
    name: 'Enterprise', price: 'Custom', desc: 'For teams with advanced requirements.',
    features: ['Everything in Pro', 'SSO & RBAC', 'Custom integrations', 'SLA guarantee', 'Dedicated support', 'On-premise option'],
    cta: 'Contact sales', accent: false,
  },
];

/* ─── Editor page (protected) ─── */
function EditorPage() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  return (
    <div className="editor-page">
      <PipelineUI
        onBack={() => navigate('/dashboard')}
        onLogout={async () => { await logout(); navigate('/login'); }}
      />
    </div>
  );
}

/* ─── Landing page ─── */
const LANDING_SECTIONS = ['product', 'templates', 'use-cases', 'about', 'pricing', 'docs'];

const FOOTER_INFO = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Updated December 2026',
    points: [
      'Replayflow stores only the account details (name, email, hashed password) and workflow graphs you explicitly save.',
      'Workflow inputs, test cases, and execution logs stay isolated to your workspace session and are never sold or shared with third parties.',
      'You can delete saved pipelines and test cases from your workspace at any time.',
    ],
  },
  terms: {
    title: 'Terms of Service',
    updated: 'Updated December 2026',
    points: [
      'You retain full ownership of all workflows, prompts, templates, and outputs you build in Replayflow.',
      'You are responsible for API keys, webhook endpoints, and external services connected to your pipelines.',
      'Do not use Replayflow workflows to send spam, abuse third-party APIs, or violate applicable laws.',
    ],
  },
  security: {
    title: 'Security',
    updated: 'Built-in Safeguards',
    points: [
      'Passwords are hashed with PBKDF2-HMAC-SHA256 (210,000 iterations) with per-account random salts.',
      'Authentication uses HTTP-only session cookies with strict CORS origin validation.',
      'DAG validation and Flow Doctor checks prevent infinite cycles and malformed graph execution.',
    ],
  },
  contact: {
    title: 'Contact',
    updated: 'Get in Touch',
    points: [
      'Questions, bug reports, or feature requests? Open an issue or pull request on GitHub.',
      'Repository: github.com/piyushFunde/Visual-Pipeline-Engine',
      'Email: support@replayflow.dev',
    ],
  },
};

function LandingPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [footerModalKey, setFooterModalKey] = useState(null);

  useEffect(() => {
    const legalKey = new URLSearchParams(location.search).get('legal');
    if (legalKey && Object.prototype.hasOwnProperty.call(FOOTER_INFO, legalKey)) {
      setFooterModalKey(legalKey);
    }
  }, [location.search]);

  useEffect(() => {
    let frameId = null;
    const updateActiveSection = () => {
      frameId = null;
      const y = window.scrollY || window.pageYOffset || 0;
      setIsScrolled(y > 12);
      let current = 'home';
      for (const id of LANDING_SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 130) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    const onScroll = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(updateActiveSection);
      }
    };
    updateActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, []);
  return (
    <div className="landing-page" id="home">
      <header className={`site-header site-header--vs${isScrolled ? ' is-scrolled' : ''}`} data-section={activeSection}>
        <a className="brand" href="#home" aria-label="Replayflow home">
          <ReplayflowMark />
          <span>Replayflow</span>
        </a>
        <nav className="site-nav site-nav--vs" aria-label="Main navigation">
          <a href="#home" className={`site-nav-link${activeSection === 'home' ? ' is-active' : ''}`}>Home</a>
          <a href="#product" className={`site-nav-link${activeSection === 'product' ? ' is-active' : ''}`}>Core Capabilities</a>
          <a href="#use-cases" className={`site-nav-link${activeSection === 'use-cases' ? ' is-active' : ''}`}>How It Works</a>
          <a href="#about" className={`site-nav-link${activeSection === 'about' ? ' is-active' : ''}`}>About</a>
        </nav>
        <div className="header-actions">
          <Link className="header-contact" to="/login">Sign In</Link>
          <Link className="button button-light button-small" to="/signup">
            Create Account <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
          </Link>
        </div>
      </header>

      <main>
        {/* ── Hero ── */}
        <section className="hero-section">
          <div className="hero-copy">
            <Reveal as="p" className="eyebrow" delay={0}>
              <span className="eyebrow-line" aria-hidden="true" /> AI WORKFLOW PLATFORM
            </Reveal>
            <h1>
              <span className="hero-line"><span>Build, Test, and</span></span>
              <span className="hero-line"><span><em>Deploy AI Workflows</em></span></span>
              <span className="hero-line"><span>Without Code.</span></span>
            </h1>
            <Reveal as="p" className="hero-description" delay={240}>
              Connect LLMs, APIs, databases, and conditional logic on an intuitive visual canvas. Ship custom AI agents and chatbots in minutes.
            </Reveal>
            <div className="hero-actions">
              <Reveal as="button" className="button button-light" delay={360} type="button" onClick={() => navigate('/editor/new')}>
                Open Studio Canvas <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
              </Reveal>
              <Reveal as={Link} className="button button-dark" delay={420} to="/templates">
                Browse Templates <ArrowDown size={16} strokeWidth={1.8} aria-hidden="true" />
              </Reveal>
            </div>
            <Reveal as="div" className="hero-note" delay={500}>
              <span className="hero-note-icon" aria-hidden="true"><Sparkles size={15} strokeWidth={1.8} /></span>
              <span>From first idea to deployed AI agent,<br />everything has a place.</span>
            </Reveal>
          </div>
          <div className="hero-art">
            <div className="hero-art-orbit hero-art-orbit--one" aria-hidden="true" />
            <div className="hero-art-orbit hero-art-orbit--two" aria-hidden="true" />
            <div className="hero-art-label hero-art-label--top">VISUAL PIPELINE STUDIO</div>
            <Reveal as="div" className="hero-art-surface" delay={260}>
              <WorkflowPreview />
            </Reveal>
            <div className="hero-art-caption"><span>FIG. 01</span> A workflow, made visible</div>
          </div>
          <div className="hero-index" aria-hidden="true"><span>01</span><i />04</div>
        </section>

        {/* ── Core Pillars ── */}
        <section className="intro-section" id="product">
          <div className="section-heading">
            <Reveal as="p" className="eyebrow" delay={0}>
              <span className="eyebrow-line" aria-hidden="true" /> CORE CAPABILITIES
            </Reveal>
            <Reveal as="h2" delay={120}>
              Everything you need.<br /><em>Nothing you don't.</em>
            </Reveal>
          </div>
          <Reveal as="p" className="intro-description" delay={180}>
            Replayflow gives every part of your AI process a place. Build visually, validate automatically, and deploy with one click.
          </Reveal>
          <div className="feature-grid feature-grid--4">
            {[
              { n: '01', title: 'Visual DAG Pipelines', desc: 'Topological execution, branching logic, and nanosecond telemetry on every run.', icon: <Workflow size={20} strokeWidth={1.8} /> },
              { n: '02', title: 'Knowledge Base & RAG', desc: 'Connect documents and enable vector retrieval for context-aware LLM responses.', icon: <Database size={20} strokeWidth={1.8} /> },
              { n: '03', title: 'Flow Doctor & Self-Healing', desc: 'Automated graph linter detects cycles and dead ends with 1-click fixes.', icon: <Sparkles size={20} strokeWidth={1.8} /> },
              { n: '04', title: 'Deploy Everywhere', desc: 'Export as an embeddable Chatbot widget or a REST API endpoint in seconds.', icon: <Globe size={20} strokeWidth={1.8} /> },
            ].map((pillar, i) => (
              <Reveal as="article" className="feature-card" delay={i * 100} key={pillar.n}>
                <span className="feature-number">{pillar.n} / {pillar.title.split(' ')[0].toUpperCase()}</span>
                <span className="feature-symbol" aria-hidden="true">{pillar.icon}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.desc}</p>
                <span className="feature-arrow" aria-hidden="true"><ArrowUpRight size={16} strokeWidth={1.8} /></span>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ── Templates Showcase ── */}
        <section className="templates-showcase" id="templates">
          <div className="section-heading" style={{ padding: '0 max(40px, calc((100% - 1240px) / 2)) 48px' }}>
            <Reveal as="p" className="eyebrow" delay={0}>
              <span className="eyebrow-line" aria-hidden="true" /> READY-TO-RUN PIPELINES
            </Reveal>
            <Reveal as="h2" delay={120}>Start from a<br /><em>template.</em></Reveal>
          </div>
          <div className="tpl-showcase-grid">
            {TEMPLATES_SHOWCASE.map((tpl, i) => (
              <Reveal as="article" className="tpl-showcase-card" delay={i * 80} key={tpl.title}>
                <div className="tpl-showcase-icon"><Zap size={18} /></div>
                <strong>{tpl.title}</strong>
                <p>{tpl.desc}</p>
                <div className="tpl-tags">
                  {tpl.tags.map((tag) => <span key={tag} className="tpl-tag">{tag}</span>)}
                </div>
                <Link to="/templates" className="tpl-try-btn">Try this template →</Link>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ── How it works ── */}
        <section className="how-section" id="use-cases">
          <div className="how-visual">
            <div className="how-visual-top"><span>YOUR WORKFLOW</span><span className="how-live"><i aria-hidden="true" /> READY TO BUILD</span></div>
            <div className="how-flow">
              {workflowNodes.map((node, index) => (
                <Reveal key={node.number} as="div" className="how-flow-item" delay={index * 100}>
                  <div className={`how-flow-node ${node.className}`}>
                    <span className="how-flow-number">{node.number}</span>
                    <span className="how-flow-title">{node.label}</span>
                    <span className="how-flow-detail">{node.detail}</span>
                  </div>
                  {index < workflowNodes.length - 1 && <span className="how-flow-link" aria-hidden="true"><ArrowUpRight size={12} strokeWidth={1.8} /></span>}
                </Reveal>
              ))}
            </div>
            <p className="how-visual-caption">One canvas. Many ways to get there.</p>
          </div>
          <div className="how-copy">
            <Reveal as="p" className="eyebrow" delay={0}><span className="eyebrow-line" aria-hidden="true" /> HOW IT WORKS</Reveal>
            <Reveal as="h2" delay={120}>From first step<br />to <em>finished flow.</em></Reveal>
            <Reveal as="p" delay={180}>Build a workflow you can actually see. Start with a simple Input, connect a Text step, add a Condition, and deploy as a chatbot or API.</Reveal>
            <ol className="how-steps">
              <Reveal as="li" delay={100}><span>01</span><div><strong>Choose your pieces</strong><small>Input, Text, LLM, Condition, API, Database nodes.</small></div></Reveal>
              <Reveal as="li" delay={200}><span>02</span><div><strong>Connect the steps</strong><small>Map the path your data takes through the pipeline.</small></div></Reveal>
              <Reveal as="li" delay={300}><span>03</span><div><strong>Run & replay</strong><small>Execute and review each node's input/output step by step.</small></div></Reveal>
              <Reveal as="li" delay={400}><span>04</span><div><strong>Deploy</strong><small>Ship as an embeddable chatbot or REST API endpoint.</small></div></Reveal>
            </ol>
            <Reveal as="button" className="button button-light" delay={460} type="button" onClick={() => navigate('/editor/new')}>
              Make your first flow <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
            </Reveal>
          </div>
        </section>

        {/* ── About Replayflow ── */}
        <section className="about-section" id="about">
          <div className="section-heading">
            <Reveal as="p" className="eyebrow" delay={0}>
              <span className="eyebrow-line" aria-hidden="true" /> ABOUT REPLAYFLOW
            </Reveal>
            <Reveal as="h2" delay={120}>Built for clear,<br /><em>observable</em> AI workflows.</Reveal>
          </div>
          <div className="about-grid">
            {[
              {
                tag: '01 / WHAT IS REPLAYFLOW',
                title: 'Visual DAG Workflow Studio',
                desc: 'A node-based canvas for designing AI and automation pipelines. Connect Input, Text, LLM, Condition, API, Database, Timer, and Webhook nodes on one visual graph instead of burying logic in glue scripts.',
              },
              {
                tag: '02 / WHY REPLAYFLOW',
                title: 'No Black-Box Execution',
                desc: 'Traditional pipeline tools hide what happened inside a run. Replayflow gives you step-by-step execution replay, per-node latency and cost estimates, and Flow Doctor validation with 1-click fixes before you ship.',
              },
              {
                tag: '03 / ABOUT THE APPLICATION',
                title: 'From Prototype to Production',
                desc: 'Powered by a ReactFlow studio frontend and a Spring Boot DAG execution engine. Save versioned workflows, run automated test cases against past runs, and export Chatbot or REST API endpoints.',
              },
            ].map((item, i) => (
              <Reveal as="article" className="about-card" delay={i * 100} key={item.tag}>
                <span className="about-tag">{item.tag}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ── Pricing ── */}
        <section className="pricing-section" id="pricing">
          <div className="section-heading" style={{ padding: '0 max(40px, calc((100% - 1240px) / 2)) 48px' }}>
            <Reveal as="p" className="eyebrow" delay={0}><span className="eyebrow-line" aria-hidden="true" /> SIMPLE PRICING</Reveal>
            <Reveal as="h2" delay={120}>Plans for every<br /><em>team size.</em></Reveal>
          </div>
          <div className="pricing-grid">
            {PRICING.map((plan, i) => (
              <Reveal as="article" className={`pricing-card${plan.accent ? ' pricing-card--accent' : ''}`} delay={i * 100} key={plan.name}>
                <div className="pricing-card-header">
                  <strong>{plan.name}</strong>
                  <div className="pricing-price">{plan.price}</div>
                  <p>{plan.desc}</p>
                </div>
                <ul className="pricing-features">
                  {plan.features.map((f) => <li key={f}><span>✓</span>{f}</li>)}
                </ul>
                <Link to={plan.name === 'Starter' ? '/signup' : '/login'} className={`pricing-cta${plan.accent ? ' pricing-cta--accent' : ''}`}>{plan.cta}</Link>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ── CTA ── */}
        <Reveal as="section" className="contact-section" delay={0}>
          <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true" /> YOUR NEXT IDEA STARTS HERE</p>
          <h2>Ready to build<br /><em>AI workflows?</em></h2>
          <button className="button button-light" type="button" onClick={() => navigate('/editor/new')}>
            Open Studio Canvas <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
          </button>
          <div className="contact-decoration" aria-hidden="true"><span /><span /><span /></div>
        </Reveal>
      </main>

      <footer className="site-footer" id="docs">
        <div className="footer-inner">
          <div className="footer-brand-col">
            <a className="brand" href="#home" aria-label="Replayflow home">
              <ReplayflowMark />
              <span>Replayflow</span>
            </a>
            <p className="footer-tagline">
              Visual DAG pipeline builder for AI workflows, Flow Doctor linting, and step-by-step execution replay.
            </p>
            <Link className="footer-studio-link" to="/editor/new">
              Open Studio Canvas <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
          <div className="footer-columns">
            <div className="footer-column">
              <strong>Sections</strong>
              <a href="#home">Home</a>
              <a href="#product">Core Capabilities</a>
              <a href="#templates">Templates</a>
              <a href="#use-cases">How It Works</a>
              <a href="#about">About</a>
              <a href="#pricing">Pricing</a>
            </div>
            <div className="footer-column">
              <strong>Workspace</strong>
              <Link to="/editor/new">Workflow Studio</Link>
              <Link to="/dashboard">Dashboard</Link>
              <Link to="/login">Sign In</Link>
              <Link to="/signup">Create Account</Link>
            </div>
            <div className="footer-column">
              <strong>Legal &amp; Contact</strong>
              <button type="button" className="footer-link-btn" onClick={() => setFooterModalKey('privacy')}>Privacy</button>
              <button type="button" className="footer-link-btn" onClick={() => setFooterModalKey('terms')}>Terms</button>
              <button type="button" className="footer-link-btn" onClick={() => setFooterModalKey('security')}>Security</button>
              <button type="button" className="footer-link-btn" onClick={() => setFooterModalKey('contact')}>Contact</button>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Replayflow. Visual AI workflow studio.</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>

      {footerModalKey && FOOTER_INFO[footerModalKey] && (
        <div className="footer-info-backdrop" onClick={() => setFooterModalKey(null)}>
          <div className="footer-info-modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="footer-info-title">
            <div className="footer-info-header">
              <div>
                <span className="footer-info-eyebrow">{FOOTER_INFO[footerModalKey].updated}</span>
                <h3 id="footer-info-title">{FOOTER_INFO[footerModalKey].title}</h3>
              </div>
              <button type="button" className="footer-info-close" onClick={() => setFooterModalKey(null)} aria-label="Close">×</button>
            </div>
            <ul className="footer-info-list">
              {FOOTER_INFO[footerModalKey].points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            {footerModalKey === 'contact' && (
              <a
                className="footer-info-link"
                href="https://github.com/piyushFunde/Visual-Pipeline-Engine"
                target="_blank"
                rel="noreferrer"
              >
                Open GitHub Repository <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── Root App with routes ─── */
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<AuthPage />} />
      <Route path="/signup" element={<AuthPage />} />
      <Route path="/dashboard" element={<RequireAuth><DashboardPage /></RequireAuth>} />
      <Route path="/templates" element={<RequireAuth><TemplatesPage /></RequireAuth>} />
      <Route path="/editor/:pipelineId" element={<RequireAuth><EditorPage /></RequireAuth>} />
      <Route path="/editor" element={<RequireAuth><EditorPage /></RequireAuth>} />
      <Route path="*" element={<LandingPage />} />
    </Routes>
  );
}
