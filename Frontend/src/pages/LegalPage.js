import { Link } from 'react-router-dom';
import './LegalPage.css';

const LEGAL_PAGES = {
  privacy: {
    title: 'Privacy Policy',
    intro: 'This policy explains what information Replayflow handles when you create an account and use the workflow studio.',
    sections: [
      {
        id: 'information',
        title: 'Information we handle',
        paragraphs: [
          'When you register, Replayflow stores your name, email address, and a salted password hash. Your password is not stored as plain text.',
          'When you save or run a workflow, the app may store its graph, test cases, run status, and step inputs and outputs so the studio can show saved workflows and run history.',
          'Replayflow uses a session cookie to keep you signed in.',
        ],
      },
      {
        id: 'use',
        title: 'How information is used',
        paragraphs: [
          'Account information is used to create your account and authenticate you. Workflow and run information is used to provide saving, execution replay, and test features.',
        ],
      },
      {
        id: 'storage',
        title: 'Storage and retention',
        paragraphs: [
          'This version of Replayflow uses an in-memory database. Account and workflow data may be cleared when the backend service restarts; do not rely on this demo for long-term storage.',
          'You can delete saved workflows and test cases using the available workspace controls. There is currently no self-service account deletion control.',
        ],
      },
      {
        id: 'sharing',
        title: 'Sharing and external services',
        paragraphs: [
          'The workflow execution engine is simulated in this version and does not provide production connections to external LLM or API services. If you connect or configure a third-party service in another deployment, that service may process information you send to it under its own terms and privacy policy.',
          'Avoid placing passwords, API keys, or other sensitive information in workflow data.',
        ],
      },
      {
        id: 'contact',
        title: 'Questions',
        paragraphs: [
          'For privacy questions, contact support@replayflow.dev.',
        ],
      },
    ],
  },
  terms: {
    title: 'Terms of Service',
    intro: 'These terms describe the basic rules for using the Replayflow workflow studio.',
    sections: [
      {
        id: 'using-replayflow',
        title: 'Using Replayflow',
        paragraphs: [
          'Provide accurate account information and keep your sign-in credentials secure. You are responsible for activity performed through your account.',
          'Use Replayflow only in ways that comply with applicable laws. Do not use it to send spam, abuse third-party services, or interfere with the app or other users.',
        ],
      },
      {
        id: 'your-content',
        title: 'Your content',
        paragraphs: [
          'You retain ownership of the workflows, prompts, and other content you create. You are responsible for ensuring that you have the rights to use any content you add.',
          'Do not include secrets or sensitive personal information in workflow inputs, prompts, or saved graphs unless you understand and accept the risks.',
        ],
      },
      {
        id: 'execution',
        title: 'Workflow execution',
        paragraphs: [
          'Workflow execution and estimates in this version are simulated or heuristic. They are provided for development and evaluation, not as guarantees of real-world performance, latency, or cost.',
          'If a future deployment connects to external services, you are responsible for complying with those services’ terms and for any credentials or charges associated with them.',
        ],
      },
      {
        id: 'availability',
        title: 'Availability and changes',
        paragraphs: [
          'Replayflow is provided as a demo and may change or become unavailable. Because this version uses an in-memory database, saved data may be lost when the backend restarts.',
        ],
      },
      {
        id: 'contact',
        title: 'Contact',
        paragraphs: [
          'For questions about these terms, contact support@replayflow.dev.',
        ],
      },
    ],
  },
};

export default function LegalPage({ type }) {
  const page = LEGAL_PAGES[type];
  const otherPage = type === 'privacy'
    ? { label: 'Terms of Service', path: '/terms' }
    : { label: 'Privacy Policy', path: '/privacy' };

  return (
    <div className="legal-page">
      <header className="legal-header">
        <Link to="/" className="legal-brand">Replayflow</Link>
        <nav className="legal-nav" aria-label="Legal navigation">
          <Link to="/privacy" aria-current={type === 'privacy' ? 'page' : undefined}>Privacy</Link>
          <Link to="/terms" aria-current={type === 'terms' ? 'page' : undefined}>Terms</Link>
        </nav>
      </header>

      <main className="legal-main">
        <Link to="/" className="legal-back-link">← Back to Replayflow</Link>
        <p className="legal-eyebrow">REPLAYFLOW / LEGAL</p>
        <h1>{page.title}</h1>
        <p className="legal-updated">Last updated: December 2026</p>
        <p className="legal-intro">{page.intro}</p>

        <div className="legal-content">
          <nav className="legal-toc" aria-label={`${page.title} sections`}>
            <strong>On this page</strong>
            {page.sections.map((section) => (
              <a key={section.id} href={`#${section.id}`}>{section.title}</a>
            ))}
          </nav>

          <article className="legal-article">
            {page.sections.map((section) => (
              <section key={section.id} id={section.id} className="legal-section">
                <h2>{section.title}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </section>
            ))}
            <p className="legal-draft-note">
              These pages describe the current demo and are not a substitute for legal advice. Review them with qualified counsel before using Replayflow as a production service.
            </p>
          </article>
        </div>
      </main>

      <footer className="legal-footer">
        <span>© 2026 Replayflow</span>
        <Link to={otherPage.path}>{otherPage.label}</Link>
        <Link to="/signup">Create Account</Link>
      </footer>
    </div>
  );
}
