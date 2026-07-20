/**
 * IncubationLandingPage — NSTP × AKD Group defense-tech incubation landing page.
 *
 * SELF-CONTAINED / DROP-IN PAGE:
 *   - Everything (content, logic, styling) lives in THIS single file.
 *   - No external UI libraries required. Only needs: react.
 *     (react-router is used ONLY to register the route in App.jsx — not here.)
 *   - All CSS is embedded in a <style> tag below and every class is prefixed
 *     with `nstp-` and scoped under `.nstp-root`, so it will NOT collide with
 *     styles in the project you drop this into.
 *
 * ┌───────────────────────────────────────────────────────────────────────┐
 * │  EDITING CONTENT                                                        │
 * │  Every piece of text, every stat, track, benefit, step, FAQ, and form  │
 * │  option lives in the single CONTENT object below. The components are    │
 * │  purely presentational — they only READ from CONTENT and never contain  │
 * │  copy. To change any wording or data, edit CONTENT and nothing else.    │
 * └───────────────────────────────────────────────────────────────────────┘
 *
 * TO ENABLE THE APPLICATION FORM (email on submit, no backend):
 *   Set CONTENT.form.endpoint to your form endpoint (Formspree, Getform, or
 *   your own backend API — anything that accepts a JSON POST). While it holds
 *   the placeholder, the form still validates and shows the success screen
 *   (demo mode) but does not send anything.
 */

import { Fragment, useEffect, useRef, useState } from 'react';

/* ══════════════════════════════════════════════════════════════════════════
   CONTENT — single source of truth for the whole page. Edit here only.
   ══════════════════════════════════════════════════════════════════════════ */
const CONTENT = {
  brand: {
    logoLine1: 'NSTP × AKD',
    logoLine2: 'GROUP',
  },

  nav: {
    links: [
      { label: 'Who should apply', id: 'who-should-apply' },
      { label: 'What you get', id: 'what-you-get' },
      { label: 'How it works', id: 'how-it-works' },
      { label: 'FAQ', id: 'faq' },
    ],
    cta: 'Apply now',
  },

  hero: {
    eyebrow: 'COHORT 1 • APPLICATIONS OPEN',
    //   keeps "run on" and the em dash on the same line.
    title: "Build the technology Pakistan's defense industry will run on — with capital and mentors behind you.",
    subtitle:
      'A four-month incubation program from NSTP–NUST and AKD Group for engineers and founders building defense and dual-use technology. Mentorship, lab access, and a direct line to industry and investors — open to early ideas, launched products, and scaling companies alike.',
    primaryCta: 'Apply for Cohort 1',
    secondaryCta: 'See how it works',
    secondaryTarget: 'how-it-works',
  },

  stats: [
    { value: 160, prefix: 'Top ', suffix: '', label: 'NUST — QS World Rankings, Engineering & Technology' },
    { value: 300, prefix: '', suffix: '+', label: 'Startups supported by NSTP since 2019' },
    { value: 12, prefix: 'PKR ', suffix: 'bn+', label: 'Startup funding facilitated by NSTP' },
    { value: null, prefix: '', suffix: '', label: 'OEM & investor network via AKD Group', display: 'Global' },
  ],

  about: {
    eyebrow: 'About the program',
    title: "Pakistan's first defense & dual-use technology incubation platform",
    text:
      "NSTP–NUST leads the design, delivery, and mentorship of the program. AKD Group provides capital, international industry introductions, and post-investment support. Together, this is Pakistan's first defense and dual-use technology incubation platform combining a national research institution with an active investment partner.",
    // `icon` maps to an entry in the ICONS lookup below.
    partners: [
      { icon: 'building', name: 'NSTP–NUST', desc: 'National Science and Technology Park', tag: 'Design · Delivery · Mentorship →' },
      { icon: 'trending', name: 'AKD Group', desc: 'Capital & Global Industry Network', tag: 'Capital · Introductions · Growth →' },
    ],
  },

  tracks: {
    heading: 'Who should apply',
    subtitle: 'Three tracks, one program. Find where you fit.',
    items: [
      {
        id: 'idea-mvp',
        badge: 'IDEA / MVP',
        badgeVariant: 'light',
        headline: 'Got a prototype or a serious idea?',
        description:
          'For early-stage concepts and prototypes — including student-led and newly formed teams. This is where a competition project becomes a company.',
        bullets: [
          "You've built something, even a rough version",
          'You want technical mentorship and lab access',
          "You're ready to commit to a structured 4-month program",
        ],
        cta: 'Apply — Idea/MVP',
        stageValue: 'idea-mvp',
      },
      {
        id: 'launch',
        badge: 'LAUNCH STAGE',
        badgeVariant: 'medium',
        headline: 'Have a working product?',
        description:
          'For teams with a working product ready for market introduction and first customer acquisition.',
        bullets: [
          'You have a working product or near-final prototype',
          'You need OEM and procurement introductions',
          "You're building toward your first commercial contract",
        ],
        cta: 'Apply — Launch stage',
        stageValue: 'launch',
      },
      {
        id: 'scaling',
        badge: 'SCALING',
        badgeVariant: 'dark',
        headline: 'Running a company already?',
        description:
          'For existing defense-sector companies seeking to optimize, expand globally, or raise institutional investment.',
        bullets: [
          'You have a registered, operating company',
          'You are seeking capital or export market access',
          'You want a path into global supply chains',
        ],
        cta: 'Apply — Scaling',
        stageValue: 'scaling',
      },
    ],
  },

  benefits: {
    heading: 'What you get',
    subtitle: 'Every cohort member gets access to this, regardless of stage.',
    items: [
      { letter: 'M', title: 'Industry mentorship', description: "Guidance from AKD Group's national and international industry network." },
      { letter: 'L', title: 'Lab & prototyping access', description: "NUST's research infrastructure, fabrication facilities, and testing environments." },
      { letter: 'O', title: 'OEM introductions', description: 'Direct connections to OEMs, system integrators, and procurement contacts.' },
      { letter: 'D', title: 'Demo Day platform', description: 'Pitch in front of NSTP, AKD Group, and invited investors at program close.' },
      { letter: 'N', title: 'National recognition', description: "Visibility through NSTP's official institutional channels." },
      { letter: 'C', title: 'No cost to apply', description: 'Workspace, facilitation, and event costs are covered by the program.' },
    ],
  },

  howItWorks: {
    heading: 'How it works',
    subtitle: 'A four-month program, mostly virtual, ending on-site.',
    steps: [
      { number: 1, title: 'Apply', description: 'Short online application' },
      { number: 2, title: 'Screening', description: 'Idea quality & readiness review' },
      { number: 3, title: 'Selection', description: 'Joint AKD–NSTP jury' },
      { number: 4, title: 'Incubation', description: '3 months of mentorship & training' },
      { number: 5, title: 'On-site + Demo Day', description: 'Final month at NSTP, pitch to investors' },
    ],
    guarantee: {
      title: "Be clear on what's guaranteed",
      text:
        "Every selected team gets mentorship, lab access, OEM introductions, and a Demo Day platform in front of AKD Group and invited investors. Demo Day is a pitch opportunity, not a guaranteed investment — funding decisions follow AKD Group's standard evaluation process, the same as any investment.",
    },
  },

  faq: {
    heading: 'Frequently asked questions',
    items: [
      { question: 'Is there a cost to apply or participate?', answer: 'No. Workspace, training, mentorship, and event costs are covered by the program. There is no fee to apply or to participate if selected.' },
      { question: 'Does Demo Day guarantee investment?', answer: 'No. Demo Day gives selected teams a platform to pitch to AKD Group and invited investors. Investment decisions are made afterward, following a standard evaluation process — not automatically for every team that presents.' },
      { question: 'Who owns the IP we develop during the program?', answer: "IP developed using NUST's research infrastructure, labs, or faculty input is governed by NUST's Intellectual Property Policy. This is set out in full in each team's incubation agreement before the program starts." },
      { question: 'Is the program fully remote?', answer: "Mostly. Months 1–3 are delivered online. In the final month, shortlisted finalists relocate to NSTP's dedicated incubation facility for on-site work and Demo Day." },
      { question: 'Can student teams apply?', answer: 'Yes. The Idea/MVP track is open to student-led and newly formed teams, alongside early-stage concepts and prototypes from any background.' },
      { question: 'What happens after I submit my application?', answer: "You'll get a confirmation with the screening timeline. Internal screening and jury selection typically take a few weeks — you'll hear back either way." },
    ],
  },

  form: {
    heading: 'Ready to apply?',
    subtitle: 'Takes about 10 minutes. No cost, no obligation.',
    // Where the form submits. Works with Formspree, Getform, your own backend
    // API, etc. — anything that accepts a JSON POST. Empty/placeholder = demo
    // mode (validates + shows success, but sends nothing).
    endpoint: 'https://formspree.io/f/your-form-id',
    submitLabel: 'Submit application',
    submittingLabel: 'Submitting…',
    // Fields rendered in order. `type` controls the input; `required` drives
    // both the asterisk and validation.
    fields: {
      fullName: { label: 'Full name', placeholder: 'Your full name', required: true },
      email: { label: 'Email', placeholder: 'you@example.com', required: true },
      teamName: { label: 'Team / company name', placeholder: 'Leave blank if solo', required: false },
      stage: {
        label: 'Stage',
        placeholder: 'Select your stage…',
        required: true,
        options: [
          { value: 'idea-mvp', label: 'Idea / MVP' },
          { value: 'launch', label: 'Launch Stage' },
          { value: 'scaling', label: 'Scaling & Growth' },
        ],
      },
      projectDescription: { label: 'What are you building?', placeholder: 'Describe in 1–2 sentences', required: true, minLength: 20, maxLength: 300 },
      prototypeLink: { label: 'Link to prototype, deck, or video', placeholder: 'https://...', required: false },
      hearAboutUs: {
        label: 'How did you hear about this program?',
        placeholder: 'Select an option…',
        required: false,
        options: [
          { value: 'nerc-university', label: 'NERC / university network' },
          { value: 'social-media', label: 'Social media' },
          { value: 'friend-colleague', label: 'Friend or colleague' },
          { value: 'akd-network', label: 'AKD Group network' },
          { value: 'nstp-network', label: 'NSTP network' },
          { value: 'other', label: 'Other' },
        ],
      },
    },
    messages: {
      fullName: 'Name must be at least 2 characters',
      email: 'Please provide a valid email address',
      stage: 'Please select a stage',
      descMin: 'Please describe your project in at least 20 characters',
      descMax: 'Keep it under 300 characters',
      url: 'Please enter a valid URL',
      submitFail: 'Submission failed. Please try again.',
      genericFail: 'Something went wrong. Please try again.',
    },
    success: {
      title: 'Application received!',
      text: "We'll review your submission and get back to you within a few weeks. Check your inbox for a confirmation.",
      backLabel: 'Back to home',
    },
  },

  footer: {
    name: 'NSTP × AKD GROUP',
    description: 'National Science and Technology Park (NSTP) — NUST, in partnership with AKD Group',
    copyright: '© 2024 NSTP–NUST × AKD Group. All rights reserved.',
  },
};

/* Derived config — computed from CONTENT, not edited directly. */
const IS_ENDPOINT_CONFIGURED = !!CONTENT.form.endpoint && !CONTENT.form.endpoint.includes('your-form-id');
const STAGE_VALUES = CONTENT.form.fields.stage.options.map((o) => o.value);
// Footer shows the nav links plus a direct "Apply" link.
const FOOTER_LINKS = [...CONTENT.nav.links, { label: 'Apply', id: 'apply' }];

/* ─────────────────────────  HELPERS  ───────────────────────── */
const NAVBAR_HEIGHT = 72;
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - NAVBAR_HEIGHT;
  window.scrollTo({ top, behavior: 'smooth' });
}

/* Reveal-on-scroll: adds .is-visible to `.nstp-reveal` elements when in view. */
function useRevealObserver(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const els = root.querySelectorAll('.nstp-reveal');
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [rootRef]);
}

/* Count-up for stats when scrolled into view. */
function useCountUp(target, duration = 2000) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!started || target === null) return;
    let cur = 0;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      cur += step;
      if (cur >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(cur);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [started, target, duration]);

  return { count, ref };
}

/* ─────────────────────────  ICONS (inline SVG)  ───────────────────────── */
const icon = (paths, extra = {}) => ({ size = 20, stroke = 2, ...p }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={stroke}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...extra}
    {...p}
  >
    {paths}
  </svg>
);
const IconBuilding = icon(<><rect x="4" y="2" width="16" height="20" rx="2" /><path d="M9 22v-4h6v4" /><path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01" /></>);
const IconTrending = icon(<><polyline points="22 7 13.5 15.5 8.5 10.5 2 17" /><polyline points="16 7 22 7 22 13" /></>);
const IconCheck = icon(<polyline points="20 6 9 17 4 12" />);
const IconShield = icon(<><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><polyline points="9 12 11 14 15 10" /></>);
const IconPlus = icon(<><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></>);
const IconMinus = icon(<line x1="5" y1="12" x2="19" y2="12" />);
const IconMenu = icon(<><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></>);
const IconX = icon(<><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>);
const IconArrowUp = icon(<><line x1="12" y1="19" x2="12" y2="5" /><polyline points="5 12 12 5 19 12" /></>);
const IconArrowDown = icon(<><line x1="12" y1="5" x2="12" y2="19" /><polyline points="19 12 12 19 5 12" /></>);
const IconCheckCircle = icon(<><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></>);
// Named lookup so CONTENT can reference icons by string (e.g. partners).
const ICONS = { building: IconBuilding, trending: IconTrending };

/* ─────────────────────────  SMALL UI  ───────────────────────── */
function Badge({ children, variant = 'light' }) {
  return <span className={`nstp-badge nstp-badge-${variant}`}>{children}</span>;
}

/* ─────────────────────────  NAVBAR  ───────────────────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const ids = CONTENT.nav.links.map((l) => l.id).concat('apply');
    const handler = () => {
      setScrolled(window.scrollY > 80);
      const y = window.scrollY + 90;
      let cur = '';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) cur = id;
      }
      setActive(cur);
    };
    window.addEventListener('scroll', handler, { passive: true });
    handler();
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const nav = (id) => {
    scrollToSection(id);
    setMobileOpen(false);
  };

  return (
    <>
      <header className={`nstp-navbar${scrolled ? ' is-scrolled' : ''}`}>
        <div className="nstp-container nstp-navbar-inner">
          <button className="nstp-logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Go to top">
            <span className="nstp-logo-pin">
              <span className="nstp-logo-pin-circle" />
              <span className="nstp-logo-pin-stem" />
            </span>
            <span className="nstp-logo-text">
              <span>{CONTENT.brand.logoLine1}</span>
              <span>{CONTENT.brand.logoLine2}</span>
            </span>
          </button>

          <nav className="nstp-nav-desktop" aria-label="Main navigation">
            {CONTENT.nav.links.map((l) => (
              <button key={l.id} onClick={() => nav(l.id)} className={`nstp-navlink${active === l.id ? ' is-active' : ''}`}>
                {l.label}
              </button>
            ))}
          </nav>

          <button className="nstp-btn nstp-btn-pill nstp-btn-sm nstp-nav-cta" onClick={() => nav('apply')}>
            {CONTENT.nav.cta}
          </button>

          <button className="nstp-hamburger" onClick={() => setMobileOpen((p) => !p)} aria-label={mobileOpen ? 'Close menu' : 'Open menu'}>
            {mobileOpen ? <IconX size={22} /> : <IconMenu size={22} />}
          </button>
        </div>
      </header>

      <div className={`nstp-drawer${mobileOpen ? ' is-open' : ''}`}>
        <nav aria-label="Mobile navigation">
          {CONTENT.nav.links.map((l) => (
            <button key={l.id} onClick={() => nav(l.id)} className="nstp-drawer-link">
              {l.label}
            </button>
          ))}
          <button className="nstp-btn nstp-btn-pill nstp-btn-md nstp-drawer-cta" onClick={() => nav('apply')}>
            {CONTENT.nav.cta}
          </button>
        </nav>
      </div>
    </>
  );
}

/* ─────────────────────────  HERO  ───────────────────────── */
function Hero({ onApply }) {
  const { hero } = CONTENT;
  return (
    <section className="nstp-hero">
      <div className="nstp-container">
        <div className="nstp-hero-card nstp-reveal">
          <p className="nstp-hero-eyebrow">{hero.eyebrow}</p>
          <h1 className="nstp-hero-title">{hero.title}</h1>
          <p className="nstp-hero-sub">{hero.subtitle}</p>
          <div className="nstp-hero-cta">
            <button className="nstp-btn nstp-btn-primary nstp-btn-md" onClick={() => onApply('')}>
              {hero.primaryCta}
            </button>
            <button className="nstp-btn nstp-btn-white nstp-btn-md" onClick={() => scrollToSection(hero.secondaryTarget)}>
              {hero.secondaryCta}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────  STATS  ───────────────────────── */
function StatItem({ stat }) {
  const { count, ref } = useCountUp(stat.value);
  const display = stat.display ? stat.display : `${stat.prefix}${count}${stat.suffix}`;
  return (
    <div className="nstp-stat" ref={ref}>
      <span className="nstp-stat-value">{display}</span>
      <span className="nstp-stat-label">{stat.label}</span>
    </div>
  );
}
function StatsBar() {
  return (
    <div className="nstp-stats">
      <div className="nstp-container nstp-stats-grid">
        {CONTENT.stats.map((s, i) => (
          <StatItem key={i} stat={s} />
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────  ABOUT  ───────────────────────── */
function WhatIsThis() {
  const { about } = CONTENT;
  return (
    <section className="nstp-section nstp-bg">
      <div className="nstp-container">
        <div className="nstp-about-card nstp-reveal">
          <div className="nstp-about-accentbar" />
          <div className="nstp-about-body">
            <p className="nstp-eyebrow">{about.eyebrow}</p>
            <h2 className="nstp-about-title">{about.title}</h2>
            <p className="nstp-about-text">{about.text}</p>
            <div className="nstp-partners">
              {about.partners.map((p, i) => {
                const PartnerIcon = ICONS[p.icon];
                return (
                  <Fragment key={p.name}>
                    {i > 0 && <div className="nstp-partner-x">×</div>}
                    <div className="nstp-partner-card">
                      <span className="nstp-partner-accent" />
                      <div className="nstp-partner-inner">
                        <div className="nstp-partner-icon">{PartnerIcon && <PartnerIcon size={18} />}</div>
                        <div>
                          <p className="nstp-partner-name">{p.name}</p>
                          <p className="nstp-partner-desc">{p.desc}</p>
                          <p className="nstp-partner-tag">{p.tag}</p>
                        </div>
                      </div>
                    </div>
                  </Fragment>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────  SECTION HEAD  ───────────────────────── */
function SectionHead({ heading, subtitle }) {
  return (
    <div className="nstp-head nstp-reveal">
      <h2 className="nstp-h2">{heading}</h2>
      {subtitle && <p className="nstp-sub">{subtitle}</p>}
    </div>
  );
}

/* ─────────────────────────  TRACKS  ───────────────────────── */
function WhoShouldApply({ onApply }) {
  const { tracks } = CONTENT;
  return (
    <section id="who-should-apply" className="nstp-section nstp-bg">
      <div className="nstp-container">
        <SectionHead heading={tracks.heading} subtitle={tracks.subtitle} />
        <div className="nstp-grid-3">
          {tracks.items.map((t) => (
            <div key={t.id} className="nstp-track-card nstp-reveal">
              <span className="nstp-track-accent" />
              <div><Badge variant={t.badgeVariant}>{t.badge}</Badge></div>
              <h3 className="nstp-track-title">{t.headline}</h3>
              <p className="nstp-track-desc">{t.description}</p>
              <ul className="nstp-track-bullets">
                {t.bullets.map((b, i) => (
                  <li key={i}><IconCheck size={16} className="nstp-check" /><span>{b}</span></li>
                ))}
              </ul>
              <button className="nstp-btn nstp-btn-secondary nstp-btn-md nstp-track-cta" onClick={() => onApply(t.stageValue)}>
                {t.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────  BENEFITS  ───────────────────────── */
function WhatYouGet() {
  const { benefits } = CONTENT;
  return (
    <section id="what-you-get" className="nstp-section nstp-bg-white">
      <div className="nstp-container">
        <SectionHead heading={benefits.heading} subtitle={benefits.subtitle} />
        <div className="nstp-grid-3">
          {benefits.items.map((b) => (
            <div key={b.letter} className="nstp-benefit-card nstp-reveal">
              <span className="nstp-benefit-accent" />
              <div className="nstp-benefit-badge">{b.letter}</div>
              <div>
                <h3 className="nstp-benefit-title">{b.title}</h3>
                <p className="nstp-benefit-desc">{b.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────  HOW IT WORKS  ───────────────────────── */
function HowItWorks() {
  const { howItWorks } = CONTENT;
  const steps = howItWorks.steps;
  return (
    <section id="how-it-works" className="nstp-section nstp-bg">
      <div className="nstp-container">
        <SectionHead heading={howItWorks.heading} subtitle={howItWorks.subtitle} />
        <div className="nstp-steps nstp-reveal">
          {steps.map((s, i) => (
            <div className="nstp-step-wrap" key={s.number}>
              <div className="nstp-step">
                <div className="nstp-step-num">{s.number}</div>
                <p className="nstp-step-title">{s.title}</p>
                <p className="nstp-step-desc">{s.description}</p>
              </div>
              {i !== steps.length - 1 && <div className="nstp-step-connector" />}
            </div>
          ))}
        </div>
        <div className="nstp-guarantee nstp-reveal">
          <span className="nstp-guarantee-accent" />
          <div className="nstp-guarantee-inner">
            <IconShield size={22} className="nstp-guarantee-icon" />
            <div>
              <h4 className="nstp-guarantee-title">{howItWorks.guarantee.title}</h4>
              <p className="nstp-guarantee-text">{howItWorks.guarantee.text}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────  FAQ  ───────────────────────── */
function FaqItem({ faq }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="nstp-faq-item">
      <button className="nstp-faq-q" onClick={() => setOpen((p) => !p)} aria-expanded={open}>
        <span className={open ? 'is-open' : ''}>{faq.question}</span>
        <span className="nstp-faq-icon">{open ? <IconMinus size={18} /> : <IconPlus size={18} />}</span>
      </button>
      <div className={`nstp-faq-a${open ? ' is-open' : ''}`}>
        <p>{faq.answer}</p>
      </div>
    </div>
  );
}
function Faq() {
  const { faq } = CONTENT;
  return (
    <section id="faq" className="nstp-section nstp-bg">
      <div className="nstp-container">
        <SectionHead heading={faq.heading} />
        <div className="nstp-faq-list nstp-reveal">
          {faq.items.map((f, i) => (
            <FaqItem key={i} faq={f} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────  APPLICATION FORM  ───────────────────────── */
function ApplicationForm({ selectedStage, onStageChange }) {
  const { form } = CONTENT;
  const F = form.fields;

  const [values, setValues] = useState({
    fullName: '', email: '', teamName: '', stage: selectedStage || '',
    projectDescription: '', prototypeLink: '', hearAboutUs: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState('');

  useEffect(() => {
    if (selectedStage) setValues((v) => ({ ...v, stage: selectedStage }));
  }, [selectedStage]);

  const set = (k) => (e) => {
    const v = e.target.value;
    setValues((prev) => ({ ...prev, [k]: v }));
    if (k === 'stage') onStageChange?.(v);
  };

  const validate = () => {
    const err = {};
    const m = form.messages;
    if (values.fullName.trim().length < 2) err.fullName = m.fullName;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) err.email = m.email;
    if (!STAGE_VALUES.includes(values.stage)) err.stage = m.stage;
    const d = values.projectDescription.trim();
    if (d.length < F.projectDescription.minLength) err.projectDescription = m.descMin;
    else if (d.length > F.projectDescription.maxLength) err.projectDescription = m.descMax;
    if (values.prototypeLink && !/^https?:\/\/.+/.test(values.prototypeLink)) err.prototypeLink = m.url;
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    if (!validate()) return;
    setLoading(true);
    try {
      if (IS_ENDPOINT_CONFIGURED) {
        const res = await fetch(form.endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ ...values, _subject: `New Cohort 1 application — ${values.fullName}` }),
        });
        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          throw new Error(data?.errors?.[0]?.message || form.messages.submitFail);
        }
      } else {
        // Demo mode: no endpoint configured yet — simulate success.
        await new Promise((r) => setTimeout(r, 600));
        console.warn('[IncubationLandingPage] CONTENT.form.endpoint not set — form shown as submitted but nothing was sent.');
      }
      setSubmitted(true);
    } catch (err) {
      setServerError(err.message || form.messages.genericFail);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="apply" className="nstp-apply">
      <div className="nstp-container">
        <div className="nstp-head nstp-reveal">
          <h2 className="nstp-apply-title">{form.heading}</h2>
          <p className="nstp-apply-sub">{form.subtitle}</p>
        </div>

        <div className="nstp-form-card nstp-reveal">
          {submitted ? (
            <div className="nstp-success">
              <div className="nstp-success-icon"><IconCheckCircle size={36} /></div>
              <div>
                <h3 className="nstp-success-title">{form.success.title}</h3>
                <p className="nstp-success-text">{form.success.text}</p>
              </div>
              <button className="nstp-success-back" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                {form.success.backLabel}
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="nstp-form" noValidate>
              <Field label={F.fullName.label} error={errors.fullName} required={F.fullName.required}>
                <input className="nstp-input" type="text" placeholder={F.fullName.placeholder} value={values.fullName} onChange={set('fullName')} />
              </Field>
              <Field label={F.email.label} error={errors.email} required={F.email.required}>
                <input className="nstp-input" type="email" placeholder={F.email.placeholder} value={values.email} onChange={set('email')} />
              </Field>
              <Field label={F.teamName.label} error={errors.teamName} required={F.teamName.required}>
                <input className="nstp-input" type="text" placeholder={F.teamName.placeholder} value={values.teamName} onChange={set('teamName')} />
              </Field>
              <Field label={F.stage.label} error={errors.stage} required={F.stage.required}>
                <select className="nstp-input" value={values.stage} onChange={set('stage')}>
                  <option value="">{F.stage.placeholder}</option>
                  {F.stage.options.map((o) => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
              </Field>
              <Field label={F.projectDescription.label} error={errors.projectDescription} required={F.projectDescription.required}>
                <textarea className="nstp-input nstp-textarea" rows={4} placeholder={F.projectDescription.placeholder} value={values.projectDescription} onChange={set('projectDescription')} />
                <p className="nstp-charcount">{values.projectDescription.length} / {F.projectDescription.maxLength}</p>
              </Field>
              <Field label={F.prototypeLink.label} error={errors.prototypeLink} required={F.prototypeLink.required}>
                <input className="nstp-input" type="url" placeholder={F.prototypeLink.placeholder} value={values.prototypeLink} onChange={set('prototypeLink')} />
              </Field>
              <Field label={F.hearAboutUs.label} error={errors.hearAboutUs} required={F.hearAboutUs.required}>
                <select className="nstp-input" value={values.hearAboutUs} onChange={set('hearAboutUs')}>
                  <option value="">{F.hearAboutUs.placeholder}</option>
                  {F.hearAboutUs.options.map((o) => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
              </Field>

              {serverError && <p className="nstp-form-error">{serverError}</p>}

              <button type="submit" className="nstp-btn nstp-btn-primary nstp-btn-lg nstp-form-submit" disabled={loading}>
                {loading ? (<><span className="nstp-spinner" /> {form.submittingLabel}</>) : form.submitLabel}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({ label, error, children, required }) {
  return (
    <div>
      <label className="nstp-label">
        {label} {required && <span className="nstp-req">*</span>}
      </label>
      {children}
      {error && <p className="nstp-error">{error}</p>}
    </div>
  );
}

/* ─────────────────────────  FOOTER  ───────────────────────── */
function Footer() {
  const { footer } = CONTENT;
  return (
    <footer className="nstp-footer">
      <div className="nstp-container">
        <div className="nstp-footer-top">
          <div className="nstp-footer-brand">
            <p className="nstp-footer-name">{footer.name}</p>
            <p className="nstp-footer-desc">{footer.description}</p>
          </div>
          <nav className="nstp-footer-links" aria-label="Footer navigation">
            {FOOTER_LINKS.map((l) => (
              <button key={l.id} onClick={() => scrollToSection(l.id)}>{l.label}</button>
            ))}
          </nav>
        </div>
        <div className="nstp-footer-bottom">
          <p>{footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}

/* ─────────────────────────  SCROLL FAB  ───────────────────────── */
function ScrollFab() {
  const [visible, setVisible] = useState(false);
  const [atBottom, setAtBottom] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      setVisible(y > 120);
      setAtBottom(docH > 0 && y >= docH - 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  if (!visible) return null;
  return (
    <div className="nstp-fab">
      <button className="nstp-fab-btn nstp-fab-up" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Scroll to top">
        <IconArrowUp size={16} stroke={2.5} />
      </button>
      <button className={`nstp-fab-btn nstp-fab-down${atBottom ? ' is-bottom' : ''}`} onClick={() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' })} aria-label="Scroll to bottom">
        <IconArrowDown size={16} stroke={2.5} />
      </button>
    </div>
  );
}

/* ─────────────────────────  PAGE ROOT  ───────────────────────── */
export default function IncubationLandingPage() {
  const rootRef = useRef(null);
  const [selectedStage, setSelectedStage] = useState('');
  useRevealObserver(rootRef);

  const handleApply = (stageValue) => {
    setSelectedStage(stageValue);
    scrollToSection('apply');
  };

  return (
    <div className="nstp-root" ref={rootRef}>
      <style>{CSS}</style>
      <Navbar />
      <main>
        <Hero onApply={handleApply} />
        <StatsBar />
        <WhatIsThis />
        <WhoShouldApply onApply={handleApply} />
        <WhatYouGet />
        <HowItWorks />
        <Faq />
        <ApplicationForm selectedStage={selectedStage} onStageChange={setSelectedStage} />
      </main>
      <Footer />
      <ScrollFab />
    </div>
  );
}

/* ─────────────────────────  STYLES (scoped under .nstp-root)  ───────────────────────── */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

.nstp-root{
  --bg:#F5F5F0; --dark:#111111; --dark-card:#1E1E1E; --accent:#6B8F3E; --accent-dark:#4A6B28;
  --accent-light:#E8EFD8; --text-primary:#1A1A1A; --text-secondary:#555555; --text-muted:#AAAAAA;
  --card-border:#E0E0D8; --dark-border:#333333;
  font-family:'Inter',system-ui,sans-serif; color:var(--text-primary); background:var(--bg);
  -webkit-font-smoothing:antialiased; line-height:1.5;
}
.nstp-root *{box-sizing:border-box;}
.nstp-root button{font-family:inherit; cursor:pointer;}
.nstp-container{max-width:1200px; margin:0 auto; padding:0 24px;}
.nstp-section{padding:80px 0;}
.nstp-bg{background:var(--bg);}
.nstp-bg-white{background:#fff;}

/* Reveal */
.nstp-reveal{opacity:0; transform:translateY(20px); transition:opacity .6s ease, transform .6s ease;}
.nstp-reveal.is-visible{opacity:1; transform:none;}

/* Buttons */
.nstp-btn{display:inline-flex; align-items:center; justify-content:center; gap:8px; font-weight:600;
  border:none; border-radius:8px; transition:all .18s ease; text-decoration:none;}
.nstp-btn:active{transform:scale(.98);}
.nstp-btn-sm{padding:8px 16px; font-size:14px;}
.nstp-btn-md{padding:14px 28px; font-size:15px;}
.nstp-btn-lg{padding:16px 32px; font-size:16px; width:100%;}
.nstp-btn-primary{background:var(--accent); color:#fff;}
.nstp-btn-primary:hover{background:var(--accent-dark);}
.nstp-btn-primary:disabled{opacity:.7; cursor:not-allowed;}
.nstp-btn-secondary{background:transparent; border:1px solid var(--text-primary); color:var(--text-primary);}
.nstp-btn-secondary:hover{background:var(--text-primary); color:#fff;}
.nstp-btn-white{background:#fff; color:var(--text-primary); border:1px solid #BBBBBB;}
.nstp-btn-white:hover{background:var(--text-primary); color:#fff; border-color:var(--text-primary);}
.nstp-btn-pill{background:var(--accent); color:#fff; border-radius:999px;}
.nstp-btn-pill:hover{background:var(--accent-dark);}

/* Navbar */
.nstp-navbar{position:fixed; top:0; left:0; right:0; height:64px; z-index:50; background:#E8EFD8;
  border-bottom:1px solid transparent; transition:box-shadow .3s ease, border-color .3s ease;}
.nstp-navbar.is-scrolled{box-shadow:0 1px 3px rgba(0,0,0,.08); border-bottom-color:#B8D090;}
.nstp-navbar-inner{height:100%; display:flex; align-items:center; justify-content:space-between;}
.nstp-logo{display:inline-flex; align-items:center; gap:10px; background:none; border:none; padding:4px;}
.nstp-logo-pin{position:relative; display:flex; flex-direction:column; align-items:center; width:14px; height:22px;}
.nstp-logo-pin-circle{width:14px; height:14px; border-radius:50%; background:var(--accent); display:block;}
.nstp-logo-pin-stem{width:0; height:0; border-left:4px solid transparent; border-right:4px solid transparent;
  border-top:9px solid var(--accent); margin-top:-1px;}
.nstp-logo-text{display:flex; flex-direction:column; line-height:1.18; text-align:left;}
.nstp-logo-text span{font-weight:700; font-size:16px; letter-spacing:-.02em; color:var(--text-primary);}
.nstp-nav-desktop{display:none; align-items:center; gap:4px;}
.nstp-navlink{position:relative; background:none; border:none; font-size:14px; font-weight:500; padding:4px 8px;
  color:var(--text-secondary); transition:color .2s ease;}
.nstp-navlink:hover,.nstp-navlink.is-active{color:var(--accent);}
.nstp-navlink::after{content:''; position:absolute; left:8px; right:8px; bottom:0; height:2px; border-radius:2px;
  background:var(--accent); opacity:0; transition:opacity .2s ease;}
.nstp-navlink:hover::after,.nstp-navlink.is-active::after{opacity:1;}
.nstp-nav-cta{display:none;}
.nstp-hamburger{display:inline-flex; background:none; border:none; padding:8px; color:var(--text-primary);}
@media(min-width:768px){
  .nstp-nav-desktop{display:flex;}
  .nstp-nav-cta{display:inline-flex;}
  .nstp-hamburger{display:none;}
}

/* Mobile drawer */
.nstp-drawer{position:fixed; inset:0; z-index:40; background:var(--bg); padding-top:64px;
  transform:translateX(100%); transition:transform .25s ease;}
.nstp-drawer.is-open{transform:translateX(0);}
.nstp-drawer nav{display:flex; flex-direction:column; gap:8px; padding:24px;}
.nstp-drawer-link{text-align:left; background:none; border:none; font-size:18px; font-weight:500;
  color:var(--text-primary); padding:12px 0; border-bottom:1px solid var(--card-border);}
.nstp-drawer-link:hover{color:var(--accent);}
.nstp-drawer-cta{margin-top:16px; width:100%;}
@media(min-width:768px){ .nstp-drawer{display:none;} }

/* Hero */
.nstp-hero{background:var(--bg); padding:96px 0 64px;}
@media(min-width:768px){ .nstp-hero{padding:112px 0 80px;} }
.nstp-hero-card{background:#E4EDD6; border-radius:16px; padding:48px 32px;}
@media(min-width:768px){ .nstp-hero-card{padding:64px 56px;} }
.nstp-hero-eyebrow{font-size:12px; font-weight:700; text-transform:uppercase; letter-spacing:.15em; color:var(--accent-dark); margin:0 0 20px;}
.nstp-hero-title{font-weight:700; color:var(--text-primary); line-height:1.12; margin:0 0 24px; max-width:680px; font-size:clamp(32px,4.5vw,52px);}
.nstp-hero-sub{font-size:16px; line-height:1.65; color:#2A2A2A; margin:0 0 40px; max-width:600px;}
.nstp-hero-cta{display:flex; flex-direction:column; align-items:flex-start; gap:12px;}
@media(min-width:640px){ .nstp-hero-cta{flex-direction:row;} }

/* Stats */
.nstp-stats{background:var(--dark); padding:48px 0;}
.nstp-stats-grid{display:grid; grid-template-columns:repeat(2,1fr); gap:32px 0;}
@media(min-width:768px){ .nstp-stats-grid{grid-template-columns:repeat(4,1fr); gap:0;} }
.nstp-stat{display:flex; flex-direction:column; align-items:center; text-align:center; padding:8px 24px;}
@media(min-width:768px){ .nstp-stat{border-right:1px solid var(--dark-border);} .nstp-stat:last-child{border-right:none;} }
.nstp-stat-value{color:#fff; font-weight:700; font-size:32px; line-height:1; margin-bottom:8px;}
@media(min-width:768px){ .nstp-stat-value{font-size:36px;} }
.nstp-stat-label{color:#9EBF6A; font-size:13px; line-height:1.35; max-width:160px;}

/* About */
.nstp-eyebrow{color:var(--accent); font-size:12px; font-weight:700; text-transform:uppercase; letter-spacing:.15em; margin:0 0 16px;}
.nstp-about-card{border:1px solid var(--card-border); background:#fff; border-radius:16px; overflow:hidden; box-shadow:0 1px 3px rgba(0,0,0,.05);}
.nstp-about-accentbar{height:4px; width:100%; background:linear-gradient(90deg,var(--accent),#8AAF52,var(--accent-light));}
.nstp-about-body{padding:48px 32px;}
@media(min-width:768px){ .nstp-about-body{padding:56px;} }
.nstp-about-title{font-weight:700; color:var(--text-primary); line-height:1.2; margin:0 0 20px; font-size:clamp(24px,3.5vw,36px);}
.nstp-about-text{color:var(--text-secondary); font-size:18px; line-height:1.65; max-width:680px; margin:0 0 48px;}
.nstp-partners{display:flex; flex-direction:column; align-items:stretch; gap:16px;}
@media(min-width:640px){ .nstp-partners{flex-direction:row; gap:24px;} }
.nstp-partner-card{flex:1; position:relative; overflow:hidden; border:1px solid var(--card-border); border-radius:12px;
  padding:24px 28px; background:var(--bg); transition:border-color .2s ease, background .2s ease, transform .2s ease, box-shadow .2s ease;}
.nstp-partner-card:hover{border-color:var(--accent); background:var(--accent-light); transform:translateY(-4px); box-shadow:0 12px 32px rgba(107,143,62,.15);}
.nstp-partner-accent{position:absolute; left:0; top:16px; bottom:16px; width:2px; border-radius:2px; background:var(--accent); opacity:0; transition:opacity .2s ease;}
.nstp-partner-card:hover .nstp-partner-accent{opacity:1;}
.nstp-partner-inner{display:flex; align-items:flex-start; gap:16px;}
.nstp-partner-icon{width:40px; height:40px; border-radius:8px; background:var(--accent-light); border:1px solid #C5D9A0;
  display:flex; align-items:center; justify-content:center; flex-shrink:0; color:var(--accent); transition:background .2s ease;}
.nstp-partner-card:hover .nstp-partner-icon{background:#fff;}
.nstp-partner-name{font-weight:700; color:var(--text-primary); font-size:18px; line-height:1.2; margin:0 0 4px;}
.nstp-partner-desc{color:var(--text-secondary); font-size:14px; margin:0;}
.nstp-partner-tag{color:var(--accent); font-size:12px; font-weight:500; margin:8px 0 0; opacity:0; transition:opacity .2s ease;}
.nstp-partner-card:hover .nstp-partner-tag{opacity:1;}
.nstp-partner-x{display:flex; align-items:center; justify-content:center; font-size:24px; font-weight:300; color:var(--text-muted); user-select:none;}

/* Section heads */
.nstp-head{text-align:center; margin-bottom:48px;}
.nstp-h2{font-weight:700; color:var(--text-primary); margin:0 0 12px; font-size:clamp(28px,4vw,36px);}
.nstp-sub{color:var(--text-secondary); font-size:18px; margin:0;}

/* Grid */
.nstp-grid-3{display:grid; grid-template-columns:1fr; gap:24px;}
@media(min-width:640px){ .nstp-grid-3{grid-template-columns:repeat(2,1fr);} }
@media(min-width:1024px){ .nstp-grid-3{grid-template-columns:repeat(3,1fr);} }

/* Badge */
.nstp-badge{display:inline-flex; align-items:center; padding:4px 12px; font-size:12px; font-weight:600;
  text-transform:uppercase; letter-spacing:.06em; border-radius:999px; border:1px solid transparent;}
.nstp-badge-light{background:var(--accent-light); color:var(--accent-dark);}
.nstp-badge-medium{background:#D4E4B8; color:#3A5A1C;}
.nstp-badge-dark{background:#4A6B28; color:#fff;}

/* Track cards */
.nstp-track-card{position:relative; overflow:hidden; background:#fff; border:1px solid var(--card-border); border-radius:12px;
  padding:24px; display:flex; flex-direction:column; gap:16px; height:100%; transition:transform .2s ease, box-shadow .2s ease;}
.nstp-track-card:hover{transform:translateY(-4px); box-shadow:0 12px 40px rgba(0,0,0,.1);}
.nstp-track-accent{position:absolute; left:0; top:0; bottom:0; width:4px; border-radius:12px 0 0 12px; background:var(--accent); opacity:0; transition:opacity .2s ease;}
.nstp-track-card:hover .nstp-track-accent{opacity:1;}
.nstp-track-title{font-size:20px; font-weight:700; color:var(--text-primary); line-height:1.35; margin:0;}
.nstp-track-desc{color:var(--text-secondary); font-size:14px; line-height:1.6; margin:0;}
.nstp-track-bullets{list-style:none; padding:0; margin:0; display:flex; flex-direction:column; gap:8px; flex:1;}
.nstp-track-bullets li{display:flex; align-items:flex-start; gap:8px; font-size:14px; color:var(--text-secondary);}
.nstp-check{color:var(--accent); margin-top:2px; flex-shrink:0;}
.nstp-track-cta{width:100%; margin-top:8px;}

/* Benefit cards */
.nstp-benefit-card{position:relative; overflow:hidden; background:#fff; border:1px solid var(--card-border); border-radius:12px;
  padding:24px; display:flex; flex-direction:column; gap:16px; transition:border-color .2s ease, transform .2s ease, box-shadow .2s ease;}
.nstp-benefit-card:hover{border-color:var(--accent); transform:translateY(-5px); box-shadow:0 16px 48px rgba(107,143,62,.14);}
.nstp-benefit-accent{position:absolute; left:0; top:0; bottom:0; width:4px; border-radius:12px 0 0 12px; background:var(--accent);
  transform:translateX(-4px); opacity:0; transition:all .2s ease;}
.nstp-benefit-card:hover .nstp-benefit-accent{transform:none; opacity:1;}
.nstp-benefit-badge{width:40px; height:40px; border-radius:8px; display:flex; align-items:center; justify-content:center;
  flex-shrink:0; background:var(--accent-light); border:1px solid #C5D9A0; font-weight:700; font-size:16px; color:var(--accent); transition:all .2s ease;}
.nstp-benefit-card:hover .nstp-benefit-badge{background:var(--accent); color:#fff;}
.nstp-benefit-title{font-weight:700; color:var(--text-primary); margin:0 0 6px; transition:color .2s ease;}
.nstp-benefit-card:hover .nstp-benefit-title{color:var(--accent);}
.nstp-benefit-desc{color:var(--text-secondary); font-size:14px; line-height:1.6; margin:0;}

/* Steps */
.nstp-steps{display:flex; flex-direction:column; align-items:stretch;}
@media(min-width:768px){ .nstp-steps{flex-direction:row; align-items:flex-start; justify-content:space-between;} }
.nstp-step-wrap{display:flex; flex-direction:column; align-items:center; flex:1;}
@media(min-width:768px){ .nstp-step-wrap{flex-direction:row;} }
.nstp-step{display:flex; flex-direction:column; align-items:center; text-align:center; padding:16px 20px; border-radius:12px;
  max-width:160px; transition:background .2s ease;}
.nstp-step:hover{background:var(--accent-light);}
.nstp-step-num{width:44px; height:44px; background:var(--accent); border-radius:50%; display:flex; align-items:center; justify-content:center;
  color:#fff; font-weight:700; font-size:18px; flex-shrink:0; margin-bottom:12px; box-shadow:0 1px 3px rgba(0,0,0,.1); transition:all .2s ease;}
.nstp-step:hover .nstp-step-num{background:var(--accent-dark); transform:scale(1.1);}
.nstp-step-title{font-weight:700; font-size:14px; margin:0 0 4px; color:var(--text-primary);}
.nstp-step-desc{font-size:12px; line-height:1.5; color:var(--text-secondary); margin:0;}
.nstp-step-connector{background:none;}
@media(min-width:768px){ .nstp-step-connector{flex:1; height:0; border-top:2px dashed var(--card-border); margin:22px 8px 0; align-self:flex-start;} }
@media(max-width:767px){ .nstp-step-connector{width:0; height:32px; border-left:2px dashed var(--card-border);} }

/* Guarantee */
.nstp-guarantee{position:relative; overflow:hidden; background:var(--accent-light); border:1px solid #C5D9A0; border-radius:12px;
  padding:24px; margin:48px auto 0; max-width:768px; transition:border-color .2s ease, background .2s ease, transform .2s ease, box-shadow .2s ease;}
.nstp-guarantee:hover{border-color:var(--accent); background:#D4E8B4; transform:translateY(-3px); box-shadow:0 12px 32px rgba(107,143,62,.18);}
.nstp-guarantee-accent{position:absolute; left:0; top:0; bottom:0; width:4px; border-radius:12px 0 0 12px; background:var(--accent); opacity:0; transition:opacity .2s ease;}
.nstp-guarantee:hover .nstp-guarantee-accent{opacity:1;}
.nstp-guarantee-inner{display:flex; align-items:flex-start; gap:12px;}
.nstp-guarantee-icon{color:var(--accent); margin-top:2px; flex-shrink:0;}
.nstp-guarantee-title{font-weight:700; color:var(--text-primary); margin:0 0 8px; transition:color .2s ease;}
.nstp-guarantee:hover .nstp-guarantee-title{color:var(--accent);}
.nstp-guarantee-text{color:var(--text-secondary); font-size:14px; line-height:1.6; margin:0;}

/* FAQ */
.nstp-faq-list{max-width:720px; margin:0 auto;}
.nstp-faq-item{border-bottom:1px solid var(--card-border); padding:20px 0;}
.nstp-faq-q{display:flex; align-items:center; justify-content:space-between; width:100%; text-align:left; gap:16px; background:none; border:none;}
.nstp-faq-q > span:first-child{font-weight:600; font-size:17px; line-height:1.35; color:var(--text-primary); transition:color .2s ease;}
.nstp-faq-q > span:first-child.is-open{color:var(--accent);}
.nstp-faq-icon{flex-shrink:0; color:var(--text-secondary); display:inline-flex;}
.nstp-faq-a{display:grid; grid-template-rows:0fr; overflow:hidden; transition:grid-template-rows .28s ease, opacity .28s ease; opacity:0;}
.nstp-faq-a.is-open{grid-template-rows:1fr; opacity:1;}
.nstp-faq-a > p{overflow:hidden; color:var(--text-secondary); font-size:14px; line-height:1.65; padding-top:12px; padding-right:32px; margin:0;}

/* Apply */
.nstp-apply{background:var(--dark); padding:80px 0;}
.nstp-apply-title{color:#fff; font-weight:700; margin:0 0 12px; font-size:clamp(28px,4vw,36px);}
.nstp-apply-sub{color:#9EBF6A; font-size:18px; margin:0;}
.nstp-form-card{max-width:640px; margin:0 auto; background:var(--dark-card); border:1px solid var(--dark-border); border-radius:16px; padding:32px;}
@media(min-width:768px){ .nstp-form-card{padding:48px;} }
.nstp-form{display:flex; flex-direction:column; gap:20px;}
.nstp-label{display:block; font-size:14px; font-weight:500; color:#CCCCCC; margin-bottom:6px;}
.nstp-req{color:#f87171;}
.nstp-input{width:100%; padding:12px 16px; background:#2A2A2A; border:1px solid #333; border-radius:8px; color:#fff;
  font-size:14px; font-family:inherit; transition:border-color .2s ease, box-shadow .2s ease;}
.nstp-input::placeholder{color:#666;}
.nstp-input:focus{outline:none; border-color:transparent; box-shadow:0 0 0 2px var(--accent);}
.nstp-textarea{resize:none;}
.nstp-charcount{text-align:right; font-size:12px; color:var(--text-muted); margin:4px 0 0;}
.nstp-error{color:#f87171; font-size:12px; margin:4px 0 0;}
.nstp-form-error{color:#f87171; font-size:13px; margin:0; text-align:center;}
.nstp-form-submit{margin-top:8px;}
.nstp-spinner{width:18px; height:18px; border:2px solid rgba(255,255,255,.4); border-top-color:#fff; border-radius:50%; animation:nstp-spin .7s linear infinite;}
@keyframes nstp-spin{to{transform:rotate(360deg);}}

/* Success */
.nstp-success{display:flex; flex-direction:column; align-items:center; text-align:center; gap:20px; padding:24px 0;}
.nstp-success-icon{width:64px; height:64px; background:rgba(107,143,62,.2); border-radius:50%; display:flex; align-items:center; justify-content:center; color:var(--accent);}
.nstp-success-title{color:#fff; font-weight:700; font-size:24px; margin:0 0 8px;}
.nstp-success-text{color:var(--text-muted); font-size:14px; line-height:1.65; max-width:360px; margin:0;}
.nstp-success-back{background:none; border:none; color:var(--accent); font-size:14px; font-weight:500; margin-top:8px;}
.nstp-success-back:hover{text-decoration:underline;}

/* Footer */
.nstp-footer{background:#E8EFD8; border-top:1px solid #C5D9A0; padding:40px 0;}
.nstp-footer-top{display:flex; flex-direction:column; justify-content:space-between; gap:32px;}
@media(min-width:768px){ .nstp-footer-top{flex-direction:row;} }
.nstp-footer-brand{max-width:320px;}
.nstp-footer-name{font-weight:700; color:var(--text-primary); font-size:18px; margin:0 0 8px;}
.nstp-footer-desc{color:var(--text-secondary); font-size:14px; line-height:1.6; margin:0;}
.nstp-footer-links{display:flex; flex-wrap:wrap; gap:8px 24px; align-items:flex-start;}
.nstp-footer-links button{background:none; border:none; font-size:14px; color:var(--text-secondary); transition:color .2s ease;}
.nstp-footer-links button:hover{color:var(--accent);}
.nstp-footer-bottom{margin-top:32px; padding-top:24px; border-top:1px solid var(--card-border); text-align:center;}
.nstp-footer-bottom p{font-size:12px; color:var(--text-muted); margin:0;}

/* FAB */
.nstp-fab{position:fixed; bottom:24px; right:24px; z-index:50; display:flex; flex-direction:column; gap:6px;}
.nstp-fab-btn{width:40px; height:40px; border-radius:50%; display:flex; align-items:center; justify-content:center;
  box-shadow:0 4px 12px rgba(0,0,0,.15); border:1px solid #C5D9A0; transition:all .15s ease;}
.nstp-fab-up{background:var(--accent); color:#fff;}
.nstp-fab-up:hover{background:var(--accent-dark);}
.nstp-fab-down{background:var(--accent-light); color:var(--accent-dark);}
.nstp-fab-down.is-bottom{background:var(--accent-dark); color:#fff;}
.nstp-fab-down:hover{background:var(--accent); color:#fff;}
`;
