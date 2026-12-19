// The release tool stages the verified APK and its matching manifest together.
import release from "@/public/aether/latest.json";
import type { Metadata } from "next";
import Link from "next/link";
import { Atkinson_Hyperlegible_Next } from "next/font/google";
import { contactEmail, pageMetadata } from "@/lib/site";
import { AetherMark } from "./AetherMark";
import { TakeDemo } from "./TakeDemo";
import "./aether.css";

const atkinson = Atkinson_Hyperlegible_Next({
  subsets: ["latin"],
  adjustFontFallback: false,
  fallback: ["system-ui", "sans-serif"],
  variable: "--font-atkinson",
});

const { version, sha256: apkSha256, certificateSha256: certSha256, sizeBytes } = release;
const apk = new URL(release.apk).pathname;

const title = "Aether · voice dictation for Android · Hillmade";
const description =
  "Dictate on Android with a voice keyboard or floating bubble. Use offline English on your phone, or bring an OpenRouter key for cloud dictation and editing.";

export const metadata: Metadata = {
  ...pageMetadata(title, description, "/aether"),
  title: { absolute: title },
};

export default function AetherPage() {
  return (
    <div className={`ae ae-home-page ${atkinson.variable}`}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="ae-top">
        <Link href="/" className="ae-home">
          Hillmade
        </Link>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="ae-hero" aria-labelledby="ae-title">
          <div className="ae-hero-copy">
            <h1 id="ae-title" className="ae-wordmark">
              <AetherMark className="ae-wordmark-mark" />
              Aether
            </h1>
            <p className="ae-lead">
              Talk, and clean British English lands in whatever box you&rsquo;re typing in.
            </p>
            <p className="ae-sub">
              Use the voice keyboard or a floating bubble. Dictate on your phone with the optional offline
              English model, or bring an <a href="https://openrouter.ai">OpenRouter</a> key for cloud dictation and rewriting.
            </p>
            <p className="ae-actions">
              <a className="ae-btn" href={apk} download>
                Download Aether {version}
              </a>
              <span className="ae-small">Android 10 or later. {(sizeBytes / 1_000_000).toFixed(1)} MB. Build {release.versionCode}.</span>
            </p>
          </div>
          <TakeDemo />
        </section>

        <div className="ae-sections">
          <section aria-labelledby="ae-ways">
            <h2 id="ae-ways">Two ways to talk</h2>
            <div className="ae-section-body">
            <dl className="ae-ways">
              <div>
                <dt>Aether&rsquo;s keyboard</dt>
                <dd>
                  One big mic key, tap to talk or hold and let go. Tap ⌨ for the full letters when you need to
                  fix a word.
                </dd>
              </div>
              <div>
                <dt>The bubble</dt>
                <dd>
                  A small circle that floats over your usual keyboard. It opens into a bar while you talk, and
                  hides in password boxes and in the banking apps on its list.
                </dd>
              </div>
            </dl>
            </div>
          </section>

          <section aria-labelledby="ae-tidy">
            <h2 id="ae-tidy">Choose how Aether writes</h2>
            <div className="ae-section-body">
            <ul className="ae-list">
              <li>
                <strong>Quick tidies cloud dictation.</strong> &ldquo;Seven, wait no, half seven&rdquo; comes out
                as half seven.
              </li>
              <li>
                <strong>Your names, spelt your way</strong>, from a dictionary you keep. British spelling by
                default.
              </li>
              <li>
                <strong>Verbatim</strong> keeps the words the speech model recognised, including fillers.
              </li>
              <li>
                <strong>Cloud sound-alikes</strong> help with words the model mishears in your accent. Aether checks
                the sentence before it swaps.
              </li>
              <li>
                <strong>In cloud mode, select text and say what to change.</strong> Try &ldquo;make this politer&rdquo;.
              </li>
            </ul>
            </div>
          </section>

          <section aria-labelledby="ae-kept" className="ae-kept">
            <h2 id="ae-kept">Retry a saved recording</h2>
            <div className="ae-section-body">
            <p>
              <span className="ae-retry" aria-hidden="true">
                ↻
              </span>
              Aether can keep one failed recording or undelivered result. Retry it from the keyboard,
              bubble or History. A later failed take can replace it. Cloud recordings can retry when
              the connection returns.
            </p>
            </div>
          </section>

          <section aria-labelledby="ae-start">
            <h2 id="ae-start">Get going</h2>
            <div className="ae-section-body">
            <ol className="ae-steps">
              <li>
                <a href={apk} download>
                  Download the app
                </a>{" "}
                on your phone.
              </li>
              <li>Open the file. If Android asks, let your browser install apps.</li>
              <li>
                Open Aether and try the practice example. Choose offline English (a 41 MB download)
                or enter your OpenRouter key for cloud dictation.
              </li>
              <li>
                For the bubble only: if Android greys Aether out in Accessibility (&ldquo;Controlled by
                restricted setting&rdquo;), open Aether&rsquo;s app info, tap ⋮, choose Allow restricted
                settings and confirm. Android asks this of apps installed from a website. Setup shows you
                where.
              </li>
            </ol>
            </div>
          </section>

          <section aria-labelledby="ae-privacy">
            <h2 id="ae-privacy">What leaves your phone</h2>
            <div className="ae-section-body">
            <p>
              In cloud mode, Aether sends your voice, a little text around the cursor and dictionary words
              to OpenRouter. A selected passage is sent when you ask for a rewrite. Audio is sent while
              you speak, so cancelling can happen after part of a recording has been sent. Offline
              English processes speech on your phone. History stays on your phone and is excluded from backups. <Link href="/aether/privacy">Read the privacy policy</Link>.
            </p>
            </div>
          </section>

          <section aria-labelledby="ae-check" className="ae-check">
            <h2 id="ae-check">Check the download</h2>
            <div className="ae-section-body">
            <details>
              <summary>What changed in {version}</summary>
              <ul>
                {release.releaseNotes.split("\n").filter(line => line.startsWith("- ")).map(line => (
                  <li key={line}>{line.slice(2)}</li>
                ))}
              </ul>
            </details>
            <p className="ae-small">
              APK SHA-256: <code>{apkSha256}</code>
              <br />
              Signing certificate SHA-256: <code>{certSha256}</code>
            </p>
            <p className="ae-small">
              Questions: <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
            </p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
