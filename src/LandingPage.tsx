import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Calculator,
  FileCheck2,
  Menu,
  ShieldCheck,
  UsersRound,
  X,
} from "lucide-react";
import "./landing.css";

const services = [
  {
    number: "01",
    icon: Calculator,
    title: "Accounting & bookkeeping",
    description:
      "Reliable books, management accounts and annual financial statements that help you understand where your business stands.",
    tags: ["Bookkeeping", "Management accounts", "Financial statements"],
  },
  {
    number: "02",
    icon: FileCheck2,
    title: "Tax & risk advisory",
    description:
      "Practical tax planning and compliance support for South African businesses, with guidance tailored to your needs.",
    tags: ["Corporate tax", "VAT", "Tax planning"],
  },
  {
    number: "03",
    icon: UsersRound,
    title: "Payroll & people operations",
    description:
      "Dependable payroll administration and related reporting to keep regular processes clear and on track.",
    tags: ["Payroll processing", "Payroll tax", "Reporting"],
  },
  {
    number: "04",
    icon: BriefcaseBusiness,
    title: "Business advisory",
    description:
      "Support for business formation, restructuring and financial decisions as your organisation changes and grows.",
    tags: ["Company secretarial", "Restructuring", "Business formation"],
  },
];

const platforms = ["Xero", "Zoho", "QuickBooks", "Odoo", "Sage", "FreshBooks", "SimplePay"];

const industries = [
  "Engineering",
  "Construction & plant hire",
  "Security services",
  "Tourism & hospitality",
  "Legal",
  "Energy",
  "E-commerce",
  "Healthcare technology",
];

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <div className="public-site" id="top">
      <header className="site-header">
        <a className="site-brand" href="#top" aria-label="Reece Will Associates home">
          <span className="site-brand-mark" aria-hidden="true">RW</span>
          <span className="site-brand-name">REECE WILL<span>ASSOCIATES</span></span>
        </a>
        <button
          className="site-menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={`site-nav ${menuOpen ? "site-nav-open" : ""}`} aria-label="Main navigation">
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#approach" onClick={closeMenu}>Our approach</a>
          <a href="#platforms" onClick={closeMenu}>Platforms</a>
          <a className="site-nav-cta" href="https://www.reecewill.co.za/contact/" onClick={closeMenu}>
            Speak to our team <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main>
        <section className="site-hero">
          <div className="site-hero-copy">
            <div className="site-eyebrow"><span /> ACCOUNTING · TAX · ADVISORY</div>
            <h1>Clarity in your numbers.<br /><em>Confidence in your next move.</em></h1>
            <p>
              Accounting and business advice for South African organisations.
              We bring your financial operations together, so you can focus on
              building what comes next.
            </p>
            <div className="site-hero-actions">
              <a className="site-button site-button-light" href="https://www.reecewill.co.za/contact/">
                Let’s talk <ArrowRight size={16} />
              </a>
              <a className="site-text-link site-text-link-light" href="#services">
                Explore our services <span>↓</span>
              </a>
            </div>
            <div className="site-hero-footnote">
              <ShieldCheck size={15} />
              <span>Practical expertise, supported by the tools your business already uses.</span>
            </div>
          </div>
          <div className="site-hero-art">
            <figure className="hero-photo-frame">
              <img
                src={`${import.meta.env.BASE_URL}images/reece-will-team-meeting.jpg`}
                alt="Professionals exchanging ideas around a conference table"
                fetchPriority="high"
              />
              <figcaption className="hero-photo-caption">
                <span>01</span> GOOD ADVICE STARTS WITH GOOD CONVERSATIONS
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="site-intro-band" aria-label="Our promise">
          <span>BEYOND THE BOOKS</span>
          <p>Accurate numbers. Smart strategy. Clear guidance.</p>
          <span>SOUTH AFRICA</span>
        </section>

        <section className="site-section site-services" id="services">
          <div className="site-section-heading">
            <div>
              <div className="site-eyebrow site-eyebrow-dark">WHAT WE DO</div>
              <h2>Good decisions start<br />with a <em>clear view.</em></h2>
            </div>
            <p>
              From day-to-day accounting to forward-looking advice, we shape
              the right support around your business and the way it works.
            </p>
          </div>
          <div className="service-grid">
            {services.map(({ number, icon: Icon, title, description, tags }) => (
              <article className="service-card" key={number}>
                <div className="service-card-top">
                  <span>{number}</span>
                  <Icon size={20} strokeWidth={1.6} />
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
                <div className="service-tags">{tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                <a href="https://www.reecewill.co.za/services/" aria-label={`Learn more about ${title}`}>
                  Learn more <ArrowUpRight size={14} />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="site-approach" id="approach">
          <div className="approach-art">
            <div className="approach-frame">
              <img
                className="approach-photo"
                src={`${import.meta.env.BASE_URL}images/reece-will-advisory-team.jpg`}
                alt="Colleagues reviewing work together on a laptop"
                loading="lazy"
                decoding="async"
              />
              <span className="approach-number">R/W</span>
              <span className="approach-quote">“We don’t just keep score — we help you win.”</span>
              <span className="approach-caption">A PARTNER IN YOUR PROGRESS</span>
              <div className="approach-circle approach-circle-large" />
              <div className="approach-circle approach-circle-small" />
            </div>
          </div>
          <div className="approach-copy">
            <div className="site-eyebrow site-eyebrow-dark">A PARTNER, NOT JUST A PROVIDER</div>
            <h2>More than compliance.<br /><em>Advice that moves you forward.</em></h2>
            <p>
              We take time to understand your business, then bring together
              accounting, tax and operational expertise to help you see
              opportunities and make informed decisions.
            </p>
            <ul>
              <li><span>01</span> Support tailored to your business</li>
              <li><span>02</span> A practical, forward-looking perspective</li>
              <li><span>03</span> The right technology for your workflow</li>
            </ul>
            <a className="site-text-link" href="https://www.reecewill.co.za/about/">
              Get to know us <ArrowRight size={15} />
            </a>
          </div>
        </section>

        <section className="site-platforms" id="platforms">
          <div className="site-eyebrow site-eyebrow-dark">CONNECTED TO YOUR WAY OF WORKING</div>
          <div className="platforms-heading">
            <h2>Good systems. Better <em>visibility.</em></h2>
            <p>We work with established cloud platforms to support your financial operations.</p>
          </div>
          <div className="platform-list" aria-label="Accounting platforms">
            {platforms.map((platform) => <span key={platform}>{platform}</span>)}
          </div>
          <div className="industry-strip">
            <span className="industry-strip-label">INDUSTRIES WE KNOW</span>
            <div>{industries.map((industry) => <span key={industry}>{industry}</span>)}</div>
          </div>
        </section>

        <section className="site-contact">
          <div>
            <div className="site-eyebrow">READY WHEN YOU ARE</div>
            <h2>Let’s make your next move<br /><em>with confidence.</em></h2>
          </div>
          <a className="site-button site-button-light" href="https://www.reecewill.co.za/contact/">
            Start a conversation <ArrowUpRight size={16} />
          </a>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-footer-main">
          <div className="site-footer-brand">
            <a className="site-brand site-brand-footer" href="#top">
              <span className="site-brand-mark" aria-hidden="true">RW</span>
              <span className="site-brand-name">REECE WILL<span>ASSOCIATES</span></span>
            </a>
            <p>Accountants and business advisers helping you move forward with clarity.</p>
            <a className="site-footer-website" href="https://www.reecewill.co.za/">
              Visit reecewill.co.za <ArrowUpRight size={14} />
            </a>
          </div>
          <div className="site-footer-column">
            <span className="site-footer-label">EXPLORE</span>
            <a href="#services">Our services</a>
            <a href="https://www.reecewill.co.za/about/">About the firm</a>
            <a href="https://www.reecewill.co.za/contact/">Contact</a>
          </div>
          <div className="site-footer-column">
            <span className="site-footer-label">CLIENT & TEAM ACCESS</span>
            <a href="#/workspace">Employee workspace <ArrowUpRight size={13} /></a>
            <a href="#/client-login">Client login <span className="footer-demo-tag">DEMO</span></a>
            <small>The client link opens a public preview, not a secure account.</small>
          </div>
        </div>
        <div className="site-footer-bottom">
          <span>© {new Date().getFullYear()} Reece Will Associates</span>
          <span className="beyyond-credit">
            Copyright © {new Date().getFullYear()}{" "}
            <a href="https://beyyondtech.co.za/" target="_blank" rel="noreferrer">Beyyond Tech</a>. All rights reserved.
          </span>
        </div>
      </footer>
    </div>
  );
}
