import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import AnimatedSection from "@/components/ui/AnimatedSection";
import AuroraScene from "@/components/ui/AuroraScene";
import SectionHeading from "@/components/ui/SectionHeading";
import Text3D from "@/components/ui/Text3D";
import NeonButton from "@/components/ui/NeonButton";
import ArtistSubmissionForm from "@/components/sections/ArtistSubmissionForm";
import ArtistPostDownloader from "@/components/sections/ArtistPostDownloader";
import { featuredArtist } from "@/lib/artist-data";

export const metadata: Metadata = {
  title: "Artists — Bloxify",
  description:
    "Join Bloxify as a featured artist. Get your music heard by thousands of players in a premium mobile puzzle game.",
  openGraph: {
    title: "Artists — Bloxify",
    description:
      "Submit your music to be featured in a premium mobile puzzle game. Join the Bloxify soundtrack.",
    url: "https://bloxify.app/artists",
    siteName: "Bloxify",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Artists — Bloxify",
    description:
      "Submit your music to be featured in Bloxify, a premium mobile puzzle game.",
  },
};

const benefits = [
  {
    title: "In-Game Credits",
    description: "Your name and music credited directly in the game",
    icon: (
      <svg className="h-7 w-7" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.562.562 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.562.562 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
      </svg>
    ),
  },
  {
    title: "Exposure to Players",
    description: "Thousands of players hear your tracks during gameplay",
    icon: (
      <svg className="h-7 w-7" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
      </svg>
    ),
  },
  {
    title: "Featured Artist Spotlight",
    description: "Get highlighted on our website and social channels",
    icon: (
      <svg className="h-7 w-7" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5m.75-9l3-3 2.148 2.148A12.061 12.061 0 0116.5 7.605" />
      </svg>
    ),
  },
  {
    title: "Join a Growing Community",
    description: "Be part of the creative team shaping Bloxify's sound",
    icon: (
      <svg className="h-7 w-7" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 9l10.5-3m0 6.553v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 11-.99-3.467l2.31-.66a2.25 2.25 0 001.632-2.163zm0 0V2.25L9 5.25v10.303m0 0v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 01-.99-3.467l2.31-.66A2.25 2.25 0 009 15.553z" />
      </svg>
    ),
  },
];

const steps = [
  {
    number: "1",
    title: "Submit Your Music",
    description: "Fill out the form below with a link to your music on Spotify, SoundCloud, YouTube, or any platform.",
  },
  {
    number: "2",
    title: "We Listen & Connect",
    description: "We reach out to discuss fit, terms, and next steps.",
  },
  {
    number: "3",
    title: "Get Featured",
    description: "Your music goes live with full artist credit.",
  },
];

const tracks = featuredArtist.tracks;

/* Each benefit tile gets its own neon accent, cycling through the block colours. */
const accents = ["var(--cyan)", "var(--pink)", "var(--lime)", "var(--yellow)"];

/* Floating music notes, rendered once at SSR and animated via CSS */
const notes = [
  { char: "♪", left: 5, size: 40, duration: 18, delay: 0 },
  { char: "♫", left: 14, size: 34, duration: 22, delay: 3 },
  { char: "♬", left: 24, size: 48, duration: 16, delay: 7 },
  { char: "♪", left: 36, size: 32, duration: 20, delay: 2 },
  { char: "♫", left: 48, size: 52, duration: 24, delay: 5 },
  { char: "♬", left: 60, size: 44, duration: 17, delay: 1 },
  { char: "♫", left: 70, size: 34, duration: 21, delay: 9 },
  { char: "♪", left: 80, size: 50, duration: 23, delay: 6 },
  { char: "♬", left: 88, size: 32, duration: 18, delay: 11 },
  { char: "♪", left: 95, size: 36, duration: 22, delay: 13 },
];
const noteColors = ["var(--pink)", "var(--cyan)", "var(--violet)", "var(--lime)"];

const SpotifyIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
  </svg>
);

export default function ArtistsPage() {
  return (
    <>
      <Navbar />
      <main className="relative overflow-hidden">
        <style>{`
          @keyframes float-note {
            0%   { transform: translateY(100vh) rotate(0deg); opacity: 0; }
            10%  { opacity: 0.28; }
            90%  { opacity: 0.28; }
            100% { transform: translateY(-100px) rotate(360deg); opacity: 0; }
          }
          @media (prefers-reduced-motion: reduce) {
            .float-notes { display: none; }
          }
        `}</style>

        {/* Floating music notes */}
        <div className="float-notes pointer-events-none fixed inset-0 z-[1]" aria-hidden="true">
          {notes.map((note, i) => (
            <span
              key={i}
              className="absolute"
              style={{
                left: `${note.left}%`,
                fontSize: note.size,
                color: noteColors[i % noteColors.length],
                textShadow: "0 0 14px currentColor",
                opacity: 0,
                animation: `float-note ${note.duration}s ${note.delay}s linear infinite`,
              }}
            >
              {note.char}
            </span>
          ))}
        </div>

        {/* ── Hero ── */}
        <section className="relative overflow-hidden px-4 pb-16 pt-32 sm:px-6 sm:pb-24 sm:pt-40">
          <AuroraScene
            src="/images/backgrounds/neon_city.jpg"
            alt="Looking down between rain-soaked skyscrapers at a city intersection lit by pink and cyan neon signs"
            priority
            dim={0.62}
          />
          <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center gap-8 text-center lg:flex-row lg:gap-14 lg:text-left">
            <div className="relative shrink-0">
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full blur-3xl"
                style={{ background: "radial-gradient(circle, rgba(255,63,211,0.55), rgba(53,232,255,0.25) 60%, transparent 75%)", animation: "glow-pulse 5s ease-in-out infinite" }}
              />
              <Image
                src="/images/mascot/blox_headphones_bloxify_t-shirt.png"
                alt="Blox wearing headphones and a Bloxify t-shirt, eyes closed, vibing to the music"
                width={216}
                height={289}
                priority
                className="relative w-36 drop-shadow-[0_18px_28px_rgba(0,0,0,0.6)] sm:w-48 lg:w-60"
                style={{ animation: "bob 6s ease-in-out infinite" }}
              />
            </div>

            <div className="flex min-w-0 flex-col items-center gap-5 lg:items-start">
              <span className="badge-neon font-display text-xs uppercase tracking-[0.14em] text-snow sm:text-sm">
                For independent artists
              </span>
              <h1 className="leading-none">
                <Text3D tone="rainbow" className="block text-[length:min(3rem,11.5vw)] sm:text-6xl lg:text-7xl">
                  BE PART OF
                </Text3D>
                <Text3D tone="sun" className="-mt-1 block text-[length:min(3rem,11.5vw)] sm:text-6xl lg:text-7xl">
                  SOMETHING SPECIAL
                </Text3D>
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-snow-dim sm:text-xl">
                We&apos;re building a game that celebrates independent artists. If your music could soundtrack a puzzle adventure, we want to hear from you.
              </p>
              <NeonButton href="#submit" external={false} className="mt-2">
                Submit your music
              </NeonButton>
            </div>
          </div>
        </section>

        {/* ── Benefits ── */}
        <section className="relative px-4 py-16 sm:px-6 sm:py-20">
          <div className="stars-layer" aria-hidden="true" />
          <div className="relative z-10 mx-auto max-w-6xl">
            <AnimatedSection>
              <SectionHeading eyebrow="Why join" title="WHAT YOU GET" tone="ice" />
            </AnimatedSection>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map((benefit, i) => (
                <AnimatedSection key={benefit.title} delay={0.08 * i} className="h-full">
                  <div className="glass-neon-soft flex h-full flex-col items-start gap-3 rounded-[1.75rem] p-6 transition-transform hover:-translate-y-1">
                    <span
                      className="flex h-14 w-14 items-center justify-center rounded-2xl"
                      style={{
                        color: accents[i % accents.length],
                        background: `color-mix(in srgb, ${accents[i % accents.length]} 14%, transparent)`,
                        boxShadow: `0 0 18px color-mix(in srgb, ${accents[i % accents.length]} 45%, transparent), inset 0 0 0 1px color-mix(in srgb, ${accents[i % accents.length]} 55%, transparent)`,
                      }}
                    >
                      {benefit.icon}
                    </span>
                    <h3 className="font-display text-xl text-snow">{benefit.title}</h3>
                    <p className="text-sm leading-relaxed text-snow-dim">{benefit.description}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* ── How it works ── */}
        <section className="relative px-4 py-16 sm:px-6 sm:py-20">
          <div className="relative z-10 mx-auto max-w-5xl">
            <AnimatedSection>
              <SectionHeading eyebrow="Three steps" title="HOW IT WORKS" tone="candy" />
            </AnimatedSection>
            <ol className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              {steps.map((step, i) => (
                <li key={step.number}>
                  <AnimatedSection delay={0.1 * i} className="text-center">
                    <span
                      className="block-cell font-display relative mx-auto mb-5 flex h-16 w-16 items-center justify-center text-3xl text-white"
                      style={{ ["--c" as string]: ["#ff3fd3", "#7b3ff2", "#35e8ff"][i], textShadow: "0 2px 0 rgba(0,0,0,0.3)" }}
                    >
                      <span className="relative z-10">{step.number}</span>
                    </span>
                    <h3 className="font-display mb-2 text-xl text-snow">{step.title}</h3>
                    <p className="text-sm leading-relaxed text-snow-dim">{step.description}</p>
                  </AnimatedSection>
                </li>
              ))}
            </ol>
            <p className="mx-auto mt-10 max-w-lg text-center text-xs leading-relaxed text-snow-dim">
              We&apos;ll always reach out to discuss and come to an agreement before using any music. Nothing is used without your consent.
            </p>
          </div>
        </section>

        {/* ── Featured artist + share ── */}
        <section className="relative overflow-hidden px-4 py-16 sm:px-6 sm:py-24">
          <AuroraScene
            src="/images/backgrounds/space_warp.jpg"
            alt="Streaks of white light racing toward a bright point in a purple nebula"
            dim={0.7}
            floor={false}
          />
          <div className="relative z-10 mx-auto max-w-6xl">
            <AnimatedSection>
              <SectionHeading
                eyebrow="In the game now"
                title="FEATURED ARTIST"
                tone="rainbow"
                subtitle={featuredArtist.bio}
              />
            </AnimatedSection>

            <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
              <AnimatedSection delay={0.1} className="min-w-0">
                <div className="glass-neon rounded-[2rem] p-6 sm:p-8">
                  <p className="font-display text-xs tracking-[0.2em] text-cyan text-glow-cyan">FEATURED ARTIST</p>
                  <div className="mt-5 flex flex-col items-center gap-6 sm:flex-row sm:items-start">
                    <div
                      className="relative h-40 w-40 shrink-0 overflow-hidden rounded-[1.5rem] p-[3px]"
                      style={{ background: "linear-gradient(135deg, var(--pink), var(--violet), var(--cyan))", boxShadow: "0 0 24px rgba(255,63,211,0.4)" }}
                    >
                      <div className="relative h-full w-full overflow-hidden rounded-[1.35rem]">
                        <Image
                          src={featuredArtist.photo}
                          alt={`${featuredArtist.name}, the electronic artist behind the Bloxify soundtrack`}
                          fill
                          sizes="160px"
                          className="object-cover"
                        />
                      </div>
                    </div>
                    <div className="w-full min-w-0 flex-1">
                      <h3 className="font-display text-center text-3xl text-snow sm:text-left">{featuredArtist.name}</h3>
                      <p className="mt-1 text-center text-sm text-snow-dim sm:text-left">Two original tracks, in the game now.</p>
                      <ul className="mt-4 space-y-3">
                        {tracks.map((track) => (
                          <li key={track.title}>
                            <a
                              href={track.spotifyUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${track.title} by ${featuredArtist.name}, opens in Spotify`}
                              className="glass-neon-soft flex w-full items-center gap-3 rounded-2xl p-3.5 text-left transition-all hover:scale-[1.01] hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan"
                            >
                              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-pink to-violet text-white shadow-[0_0_14px_rgba(255,63,211,0.6)]">
                                <svg className="ml-0.5 h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                  <path d="M8 5v14l11-7z" />
                                </svg>
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="block text-sm font-bold text-snow">{track.title}</span>
                                <span className="block text-xs leading-snug text-snow-dim">{track.description}</span>
                              </span>
                              <SpotifyIcon className="h-5 w-5 shrink-0 text-[#1DB954]" />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </AnimatedSection>

              <AnimatedSection delay={0.2} className="min-w-0">
                <div className="glass-neon-soft rounded-[2rem] p-6 sm:p-8">
                  <p className="font-display text-xs tracking-[0.2em] text-pink text-glow-pink">SHARE THE MUSIC</p>
                  <h3 className="font-display mt-2 text-2xl leading-tight text-snow sm:text-3xl">Post it to your socials</h3>
                  <p className="mb-6 mt-3 text-sm leading-relaxed text-snow-dim">
                    Download shareable posts featuring {featuredArtist.name} for your socials.
                  </p>
                  <ArtistPostDownloader />
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {/* ── Submission form + FAQ ── */}
        <section id="submit" className="relative scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24">
          <div className="stars-layer" aria-hidden="true" />
          <div className="relative z-10 mx-auto max-w-6xl">
            <AnimatedSection>
              <SectionHeading
                eyebrow="Calling all artists"
                title="SUBMIT YOUR MUSIC"
                tone="lime"
                subtitle="Share a link to your music and we'll take a listen."
              />
            </AnimatedSection>

            <div className="mx-auto flex max-w-4xl items-start gap-8">
              {/* Mascot, desktop only */}
              <div className="sticky top-32 hidden shrink-0 flex-col items-center gap-3 lg:flex">
                <Image
                  src="/images/mascot/blox_presenting.png"
                  alt="Blox the mascot gesturing toward the submission form"
                  width={144}
                  height={144}
                  className="w-36 drop-shadow-[0_14px_22px_rgba(0,0,0,0.55)]"
                  style={{ animation: "bob-slow 7s ease-in-out infinite" }}
                />
                <p className="font-display max-w-[150px] text-center text-base text-cyan text-glow-cyan">
                  We&apos;d love to hear your music!
                </p>
              </div>

              <div className="min-w-0 flex-1">
                {/* Mascot, mobile */}
                <div className="mb-6 flex items-center justify-center gap-3 lg:hidden">
                  <Image
                    src="/images/mascot/blox_presenting.png"
                    alt="Blox the mascot gesturing toward the submission form"
                    width={80}
                    height={80}
                    className="w-20 drop-shadow-[0_10px_16px_rgba(0,0,0,0.55)]"
                  />
                  <p className="font-display text-base text-cyan text-glow-cyan">We&apos;d love to hear your music!</p>
                </div>

                <ArtistSubmissionForm />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
