import type { Metadata } from "next";
import Link from "next/link";
import { Anton, Work_Sans } from "next/font/google";
import { siteUrl } from "@/lib/site";
import { HeroCinemaStage } from "@/components/hillmade/HeroCinemaStage";
import { HeroProofStage } from "@/components/hillmade/HeroProofStage";
import { MotionObserver } from "@/components/hillmade/MotionObserver";
import { ScopeComposer } from "@/components/hillmade/ScopeComposer";
import { ScreeningDesk } from "@/components/hillmade/ScreeningDesk";
import "./b2b.css";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const workSans = Work_Sans({
  subsets: ["latin"],
  variable: "--font-work-sans",
  display: "swap",
});

const title = "Hillmade · Short B2B Help Films & Onboarding Audits";
const description =
  "One UK founder with an AI production stack turning confusing software steps into tested 48-second silent and 4K narrated help videos. Flat fee, five business days, zero calls.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: `${siteUrl}/`,
  },
  openGraph: {
    title,
    description,
    url: `${siteUrl}/`,
    siteName: "Hillmade",
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: `${siteUrl}/samples/stills/hero-cinema-studio.jpg`,
        width: 1920,
        height: 1080,
        alt: "Hillmade grading monitor showing a tested 48-second help film",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [`${siteUrl}/samples/stills/hero-cinema-studio.jpg`],
  },
};

const mailtoGeneral =
  "mailto:hillymakes@gmail.com?subject=Commission%20a%20Hillmade%20help%20film";

const marqueeTerms = [
  "Tested workflows",
  "4K narrated masters",
  "Muted docs cuts",
  "Five business days",
  "Flat UK fee",
  "Zero calls",
];

export default function HomePage() {
  return (
    <div className={`hm ${anton.variable} ${workSans.variable}`}>
      <MotionObserver />

      <a className="hm-skip" href="#main">
        Skip to content
      </a>

      <header className="hm-nav">
        <div className="hm-wrap hm-nav-inner">
          <a href="#top" className="hm-wordmark">
            Hillmade
          </a>
          <nav className="hm-nav-links" aria-label="Primary">
            <a href="#films">Samples</a>
            <a href="#process">Process</a>
            <a href="#pricing">Pricing</a>
            <a href="#studio">Studio</a>
          </nav>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="hm-hero" id="top">
          <div className="hm-wrap hm-hero-poster">
            <h1>Short help films. Fewer tickets.</h1>

            <div className="hm-hero-bar">
              <p className="hm-hero-lead">
                Tested 48-second silent and 4K narrated help videos from one UK founder. Five days, flat fee.
              </p>
              <div className="hm-hero-actions">
                <a className="hm-btn hm-btn-chalk" href={mailtoGeneral}>
                  Book a film
                </a>
                <a className="hm-hero-link" href="#pricing">
                  See pricing <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>

            <HeroCinemaStage />
          </div>
        </section>

        <section className="hm-showcase" id="films">
          <div className="hm-wrap">
            <div className="hm-section-intro">
              <h2 data-reveal>
                Screen both cuts.
                <br />
                Jump to any frame.
              </h2>
              <p data-reveal className="hm-reveal-delay-1">
                Switch straight between the muted docs cut and the 4K narrated edition, or click any real frame below to inspect how each beat solves the ticket.
              </p>
            </div>
            <div data-reveal className="hm-reveal-delay-2">
              <ScreeningDesk />
            </div>
          </div>
        </section>

        <section className="hm-verbs" id="process" aria-label="How Hillmade works">
          <article className="hm-verb-panel">
            <div className="hm-verb-copy">
              <h2 className="hm-verb-word" data-reveal>
                Send.
              </h2>
              <p className="hm-verb-text" data-reveal>
                Email one stuck help article, docs page, or new-user signup link. Written scope and exact delivery date come back by email.
              </p>
            </div>
            <div className="hm-verb-media" data-reveal>
              <img
                src="/samples/stills/hero-blank-clean.jpg"
                alt="Sculpted console model displaying a blank grey screen at the start of the test"
                width={720}
                height={820}
                loading="lazy"
              />
            </div>
          </article>

          <article className="hm-verb-panel hm-verb-panel-alt">
            <div className="hm-verb-copy">
              <h2 className="hm-verb-word" data-reveal>
                Test.
              </h2>
              <p className="hm-verb-text" data-reveal>
                I walk the real workflow as a genuine beginner and verify every cause — drag across to compare a stripped STL mesh against the restored GLB textures.
              </p>
            </div>
            <div className="hm-verb-compare" data-reveal>
              <HeroProofStage />
            </div>
          </article>

          <article className="hm-verb-panel">
            <div className="hm-verb-copy">
              <h2 className="hm-verb-word" data-reveal>
                Ship.
              </h2>
              <p className="hm-verb-text" data-reveal>
                You receive crisp silent 1080p or 4K narrated masters, SRT captions, and support-ready wording ready to embed straight inside your docs.
              </p>
            </div>
            <div className="hm-verb-media hm-verb-media-dark" data-reveal>
              <img
                src="/samples/stills/plate-05-import.jpg"
                alt="Blender File Import glTF 2.0 menu highlighted cleanly"
                width={1016}
                height={1080}
                loading="lazy"
              />
            </div>
          </article>
        </section>

        <section className="hm-paper-band">
          <div className="hm-wrap hm-paper-grid">
            <div className="hm-paper-copy">
              <h2 data-reveal>
                One page ready
                <br />
                for your team.
              </h2>
              <p data-reveal>
                No sprawling decks or mystery retainers. Every buyer receives a plain-English scope sheet with the test note, support reply text, licensing terms, and exact delivery date upfront.
              </p>
              <a
                className="hm-btn hm-btn-dark"
                href="/samples/Hillmade-Help-Film.pdf"
                target="_blank"
                rel="noopener noreferrer"
                data-reveal
              >
                Open offer sheet PDF
              </a>
            </div>
            <a
              href="/samples/Hillmade-Help-Film.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hm-paper-plate"
              data-reveal
              aria-label="Open full 1-page Hillmade sample offer sheet PDF"
            >
              <img
                src="/samples/stills/offer-sheet-plate.png"
                alt="Preview of the 1-page Hillmade Help Film offer sheet comparing GLB Solid view, Material Preview, and STL output"
                width={1488}
                height={2105}
                loading="lazy"
              />
            </a>
          </div>
        </section>

        <section className="hm-marquee-band" aria-label="Production standards">
          <div className="hm-marquee-track" aria-hidden="true">
            {[0, 1].map((dup) => (
              <div key={dup} className="hm-marquee-line">
                {marqueeTerms.map((term) => (
                  <span key={`${dup}-${term}`} className="hm-marquee-line" style={{ paddingRight: 0, gap: "2.5rem" }}>
                    <span>{term}</span>
                    <span className="hm-marquee-dot" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </section>
        <div className="hm-marquee-caption-band">
          <div className="hm-wrap">
            <p className="hm-marquee-caption">
              Built async in the UK for software founders, docs teams, and developer tools that want fewer repeat support tickets without hiring a video agency.
            </p>
          </div>
        </div>

        <section className="hm-pricing" id="pricing">
          <div className="hm-wrap">
            <div className="hm-section-intro">
              <h2 data-reveal>
                Pick the tier.
                <br />
                See the date.
              </h2>
              <p data-reveal>
                Every option is a flat fee with a 50% deposit to lock the slot and 50% due only after you sign off the finished files.
              </p>
            </div>
            <div data-reveal>
              <ScopeComposer />
            </div>
          </div>
        </section>

        <section className="hm-studio" id="studio">
          <div className="hm-wrap hm-studio-grid">
            <figure className="hm-studio-plate" data-reveal>
              <img
                src="/samples/stills/plate-02-pie.jpg"
                alt="Close-up frame of the Blender shading pie menu revealing Material Preview"
                width={1016}
                height={1080}
                loading="lazy"
              />
            </figure>
            <div className="hm-studio-copy">
              <h2 data-reveal>
                One UK founder.
                <br />
                Zero agency drag.
              </h2>
              <p data-reveal>
                Hillmade is Jonathan Hill directing modern AI production tools paired with real hands-on product testing. No account managers, no discovery calls, and no five-figure retainers for a single 48-second answer.
              </p>
              <p data-reveal>
                Every frame is checked for readability, calm pacing, and flicker safety so new users see the exact click that solves their problem on the first watch.
              </p>
              <div className="hm-studio-facts" data-reveal>
                <div>
                  <p className="hm-fact-num">48s</p>
                  <p className="hm-fact-label">Average runtime to solve one question</p>
                </div>
                <div>
                  <p className="hm-fact-num">4K</p>
                  <p className="hm-fact-label">3840×2160 master on Pro films</p>
                </div>
                <div>
                  <p className="hm-fact-num">5 days</p>
                  <p className="hm-fact-label">Written brief to delivered files</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="hm-footer">
        <div className="hm-wrap">
          <div className="hm-footer-top">
            <div className="hm-footer-invite">
              <h2 data-reveal>
                Send one
                <br />
                stuck URL.
              </h2>
              <a className="hm-btn hm-btn-dark" href={mailtoGeneral}>
                Email hillymakes@gmail.com
              </a>
            </div>
            <div className="hm-footer-links">
              <a href={mailtoGeneral}>hillymakes@gmail.com</a>
              <a href="#films">Screening desk</a>
              <a href="#pricing">Flat-fee pricing</a>
              <a href="/samples/Hillmade-Help-Film.pdf" target="_blank" rel="noopener noreferrer">
                Offer sheet PDF
              </a>
            </div>
          </div>

          <div className="hm-footer-legal">
            <p>© 2026 Jonathan Hill · Hillmade (United Kingdom · Async only)</p>
            <Link href="/privacy">Privacy</Link>
          </div>
        </div>
        <p className="hm-footer-monument" aria-hidden="true">
          Hillmade
        </p>
      </footer>
    </div>
  );
}
