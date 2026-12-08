"use client";

import { useState } from "react";

const faqs = [
  {
    question: "What genres are you looking for?",
    answer:
      "We're open to all genres! Bloxify's worlds span chill ambient to high-energy electronic. If your music could soundtrack a puzzle adventure, we want to hear it.",
  },
  {
    question: "Do I need to be signed to a label?",
    answer:
      "Not at all. We specifically seek independent artists who own their own music. Label-signed artists are welcome too, but you'll need to confirm you have the rights to license your tracks.",
  },
  {
    question: "Will I retain ownership of my music?",
    answer:
      "Yes, always. We negotiate non-exclusive licensing agreements. You keep full ownership of your music and can continue to distribute it however you like.",
  },
  {
    question: "How long until I hear back?",
    answer:
      "We review every submission and typically respond within 1–2 weeks. If your music is a good fit, we'll reach out to discuss next steps and terms.",
  },
  {
    question: "Can I submit multiple tracks?",
    answer:
      "Absolutely. Include a link to your portfolio, playlist, or album — we'll listen to everything and let you know which tracks could work for Bloxify.",
  },
];

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-white/10 last:border-b-0">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="group flex w-full cursor-pointer items-center justify-between rounded-lg py-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan"
      >
        <span className="pr-4 text-sm font-bold text-snow transition-colors group-hover:text-cyan sm:text-base">
          {question}
        </span>
        <svg
          aria-hidden="true"
          className={`w-5 h-5 text-pink flex-shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
        </svg>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${open ? "max-h-60 pb-4" : "max-h-0"}`}
      >
        <p className="text-sm leading-relaxed text-snow-dim">{answer}</p>
      </div>
    </div>
  );
}

export default function ArtistSubmissionForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [genre, setGenre] = useState("");
  const [musicLink, setMusicLink] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !musicLink.trim()) return;

    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/artist-submission", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          genre: genre.trim() || undefined,
          musicLink: musicLink.trim(),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data.error || "Something went wrong");
        return;
      }

      setStatus("success");
      setName("");
      setEmail("");
      setGenre("");
      setMusicLink("");
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try again.");
    }
  };

  return (
    <div>
      {/* Form */}
      <div className="glass-neon mb-8 rounded-[2rem] p-6 sm:p-8">
        <p className="font-display text-xs tracking-[0.2em] text-pink text-glow-pink">YOUR SUBMISSION</p>
        <h3 className="font-display mb-6 mt-2 text-2xl text-snow sm:text-3xl">Tell us about your sound</h3>

        {status === "success" ? (
          <div className="py-6 text-center" role="status">
            <p className="font-display mb-2 text-2xl text-lime text-glow-lime">
              Thanks for your submission!
            </p>
            <p className="text-sm text-snow-dim">
              We&apos;ll listen to your music and reach out to discuss next steps.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="artist-name" className="mb-1.5 block text-sm font-bold text-snow">
                Name <span className="text-pink" aria-hidden="true">*</span>
              </label>
              <input
                id="artist-name"
                type="text"
                placeholder="Your name or artist name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                disabled={status === "loading"}
                className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-base text-snow placeholder:text-snow/40 transition-all focus:border-cyan focus:outline-none focus:shadow-[0_0_0_3px_rgba(53,232,255,0.2)] disabled:opacity-50"
              />
            </div>

            <div>
              <label htmlFor="artist-email" className="mb-1.5 block text-sm font-bold text-snow">
                Email <span className="text-pink" aria-hidden="true">*</span>
              </label>
              <input
                id="artist-email"
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={status === "loading"}
                className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-base text-snow placeholder:text-snow/40 transition-all focus:border-cyan focus:outline-none focus:shadow-[0_0_0_3px_rgba(53,232,255,0.2)] disabled:opacity-50"
              />
            </div>

            <div>
              <label htmlFor="artist-genre" className="mb-1.5 block text-sm font-bold text-snow">
                Genre <span className="font-medium text-snow-dim">(optional)</span>
              </label>
              <input
                id="artist-genre"
                type="text"
                placeholder="e.g. Lo-fi, Electronic, Ambient"
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
                disabled={status === "loading"}
                className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-base text-snow placeholder:text-snow/40 transition-all focus:border-cyan focus:outline-none focus:shadow-[0_0_0_3px_rgba(53,232,255,0.2)] disabled:opacity-50"
              />
            </div>

            <div>
              <label htmlFor="artist-music" className="mb-1.5 block text-sm font-bold text-snow">
                Link to Music <span className="text-pink" aria-hidden="true">*</span>
              </label>
              <input
                id="artist-music"
                type="url"
                placeholder="Spotify, SoundCloud, YouTube, etc."
                value={musicLink}
                onChange={(e) => setMusicLink(e.target.value)}
                required
                disabled={status === "loading"}
                className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-base text-snow placeholder:text-snow/40 transition-all focus:border-cyan focus:outline-none focus:shadow-[0_0_0_3px_rgba(53,232,255,0.2)] disabled:opacity-50"
              />
            </div>

            <button
              type="submit"
              disabled={status === "loading"}
              className="btn-neon mt-2 w-full disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === "loading" ? "Submitting..." : "Submit music"}
            </button>

            {status === "error" && (
              <p className="text-center text-sm font-semibold text-[#ff8a8a]" role="alert">{errorMsg}</p>
            )}
          </form>
        )}

        <p className="mt-5 text-center text-xs text-snow-dim">
          Or email us directly at{" "}
          <a
            href="mailto:support@bloxify.app?subject=Artist%20Music%20Submission"
            className="font-semibold text-cyan underline decoration-cyan/40 underline-offset-4 hover:decoration-cyan"
          >
            support@bloxify.app
          </a>
        </p>
      </div>

      {/* FAQ */}
      <div className="glass-neon-soft rounded-[2rem] p-6 sm:p-8">
        <p className="font-display text-xs tracking-[0.2em] text-cyan text-glow-cyan">FAQ</p>
        <h3 className="font-display mb-3 mt-2 text-2xl text-snow">Frequently Asked Questions</h3>
        <div>
          {faqs.map((faq) => (
            <FAQItem key={faq.question} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </div>
  );
}
