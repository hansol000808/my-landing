import { useEffect, useState } from 'react'
import './App.css'
import content from './content.js'
import Waitlist from './components/Waitlist.jsx'

function SectionHeading({ eyebrow, title, description, centered = true }) {
  return (
    <div className={`section-heading${centered ? ' centered' : ''}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}

function App() {
  const { hero, problem, howItWorks, faq, features, launch } = content
  const [isDark, setIsDark] = useState(
    () => window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false,
  )

  useEffect(() => {
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light'
  }, [isDark])

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" aria-label={content.brand}>
          <span className="brand-mark" aria-hidden="true">P</span>
          {content.brand}
        </a>
        <nav className="main-nav" aria-label={content.navigationLabel}>
          {content.navigation.map((item) => (
            <a key={item.href} href={item.href}>{item.label}</a>
          ))}
        </nav>
        <button
          className="theme-toggle"
          type="button"
          aria-label={isDark ? content.theme.lightModeAction : content.theme.darkModeAction}
          aria-pressed={isDark}
          onClick={() => setIsDark((current) => !current)}
        >
          <span aria-hidden="true">
            {isDark ? content.theme.lightIcon : content.theme.darkIcon}
          </span>
          {isDark ? content.theme.lightMode : content.theme.darkMode}
        </button>
        <a className="header-cta" href="#launch">{launch.eyebrow}</a>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-copy">
            <p className="eyebrow">{hero.eyebrow}</p>
            <h1>{hero.title}</h1>
            <p className="hero-description">{hero.description}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#waitlist">
                {hero.primaryAction}<span aria-hidden="true">↗</span>
              </a>
              <a className="button button-text" href="#how-it-works">
                {hero.secondaryAction}<span aria-hidden="true">↓</span>
              </a>
            </div>
            <div className="hero-note">
              <span className="status-dot" aria-hidden="true" />
              <span>{content.footer.tagline}</span>
            </div>
          </div>

          <div className="hero-visual" aria-label={hero.mockup.label}>
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />
            <div className="mockup-card">
              <div className="mockup-topline">
                <span className="mini-brand"><span className="mini-mark">P</span>{content.brand}</span>
                <span className="mockup-period">{hero.mockup.label}</span>
              </div>
              <h2 className="mockup-title">{hero.mockup.title}</h2>
              <div className="purchase-row">
                <span className="merchant-icon" aria-hidden="true">S</span>
                <span className="purchase-info">
                  <span>{hero.mockup.merchant}</span>
                  <strong>{hero.mockup.merchantName}</strong>
                </span>
                <strong className="purchase-amount">{hero.mockup.amount}</strong>
              </div>
              <div className="recommendation">
                <div className="recommendation-heading">
                  <span>{hero.mockup.recommendation}</span>
                  <span className="recommendation-badge" aria-hidden="true">✓</span>
                </div>
                <div className="bank-card">
                  <div className="bank-card-top"><span>{content.brand}</span><span>{hero.mockup.networkLabel}</span></div>
                  <div className="bank-card-bottom">
                    <strong>{hero.mockup.cardName}</strong>
                    <span>{hero.mockup.benefit}</span>
                  </div>
                </div>
                <div className="limit-row">
                  <span>{hero.mockup.available}</span>
                  <strong>{hero.mockup.remaining}</strong>
                </div>
              </div>
            </div>
            <div className="floating-chip">
              <span className="chip-check" aria-hidden="true">✓</span>
              <span>{hero.mockup.benefit}</span>
            </div>
            <div className="visual-spark spark-one" aria-hidden="true">✦</div>
            <div className="visual-spark spark-two" aria-hidden="true">✧</div>
          </div>
        </section>

        <section className="problem-section section-pad" id="problem">
          <SectionHeading
            eyebrow={problem.eyebrow}
            title={problem.title}
            description={problem.description}
          />
          <div className="problem-grid">
            {problem.cards.map((card) => (
              <article className="problem-card" key={card.number}>
                <div className="problem-card-top">
                  <span className="card-icon" aria-hidden="true">{card.icon}</span>
                  <span className="card-number">{card.number}</span>
                </div>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="steps-section section-pad" id="how-it-works">
          <SectionHeading
            eyebrow={howItWorks.eyebrow}
            title={howItWorks.title}
            description={howItWorks.description}
          />
          <div className="steps-grid">
            {howItWorks.steps.map((step, index) => (
              <article className="step-card" key={step.number}>
                <div className="step-marker">
                  <span>{step.number}</span>
                  {index < howItWorks.steps.length - 1 && <span className="step-line" />}
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="faq-section section-pad" id="faq">
          <SectionHeading
            eyebrow={faq.eyebrow}
            title={faq.title}
            description={faq.description}
          />
          <div className="faq-list">
            {faq.items.map((item) => (
              <details className="faq-item" key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="features-section section-pad" id="features">
          <SectionHeading
            eyebrow={features.eyebrow}
            title={features.title}
            description={features.description}
          />
          <div className="features-grid">
            {features.cards.map((card, index) => (
              <article className={`feature-card feature-card-${index + 1}`} key={card.title}>
                <span className="feature-icon" aria-hidden="true">{card.icon}</span>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <span className="feature-arrow" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </section>

        <section className="launch-section" id="launch">
          <div className="launch-decoration launch-decoration-one" />
          <div className="launch-decoration launch-decoration-two" />
          <div className="launch-content">
            <p className="eyebrow">{launch.eyebrow}</p>
            <h2>{launch.title}</h2>
            <p>{launch.description}</p>
            <a className="button button-light" href="#home">
              {launch.action}<span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="launch-symbol" aria-hidden="true">
            <span className="launch-symbol-mark">P</span>
            <span className="launch-symbol-spark">✦</span>
          </div>
        </section>

        <Waitlist />
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark" aria-hidden="true">P</span>
          {content.brand}
        </a>
        <p>{content.footer.tagline}</p>
        <span className="copyright">{content.footer.copyright}</span>
      </footer>
    </>
  )
}

export default App
