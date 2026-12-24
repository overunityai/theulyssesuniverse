import type { Metadata } from "next";
import Link from "next/link";
import { GreekKeyDivider } from "@/components/ui/GreekKeyDivider";
import { AUTHOR, SITE_URL, SITE_NAME } from "@/lib/constants";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, personSchema } from "@/lib/schema";

const PAGE_TITLE = "Games Press Kit | The Ulysses Universe";
const PAGE_DESCRIPTION =
  "Press resources for the Ulysses Universe games: The Odyssey, a first-person puzzle adventure in 25 levels, with the first level free in the browser, and ECHOS, a first-person shooter in early development. Journalists, reviewers and content creators welcome.";

// Facts trace to the live build and the project handover. Anything not yet
// settled (price, store platforms, age rating, launch date) is deliberately
// absent rather than estimated: this page is quotable.
const VOL_I_FACTS = [
  { label: "Title", value: "The Odyssey" },
  { label: "Subtitle", value: "The Long Way Home" },
  { label: "Genre", value: "First-person puzzle adventure / sci-fi" },
  { label: "Length", value: "25 levels, in three parts" },
  { label: "Engine", value: "Three.js r169, hand-coded, self-hosted" },
  { label: "Platform", value: "Browser, best on a computer. No download, no sign-up." },
  { label: "Price", value: "Level 1 is free now. Levels 1 to 3 stay free when the full game opens." },
  { label: "Players", value: "Single-player" },
  { label: "Combat", value: "None to learn. Every level plays differently." },
  { label: "You play", value: "Ulysses, his son, his wife, and the ship's drone, among others" },
  { label: "Setting", value: "A 20-year crossing home. 108 souls asleep in the hold." },
  { label: "Language", value: "English (en-GB)" },
  { label: "Status", value: "All 25 levels built. Being polished and played through." },
  { label: "Developer", value: "Sotiris Spyrou (solo)" },
  { label: "Publisher", value: "Sotiris Spyrou (self-published)" },
];

const VOL_II_FACTS = [
  { label: "Title", value: "ECHOS" },
  { label: "Genre", value: "First-person shooter / sci-fi" },
  { label: "Engine", value: "Three.js, the same engine as The Odyssey" },
  { label: "Platform", value: "Browser first" },
  { label: "Players", value: "Single-player" },
  { label: "Setting", value: "20 years after the trilogy. Olympus Concourse, a city run by its gods." },
  { label: "You play", value: "A mercenary with a piece of the goddess Athena in their head" },
  { label: "Money", value: "One price. No microtransactions, no battle pass." },
  { label: "Status", value: "In early development. Nothing to play yet, and no date." },
  { label: "Developer", value: "Sotiris Spyrou (solo)" },
];

const VOL_I_PITCH_VARIANTS = [
  {
    label: "One-line",
    text: "Homer's Odyssey, in space, as a puzzle adventure in 25 levels.",
  },
  {
    label: "Short pitch",
    text:
      "The Odyssey is a first-person puzzle adventure that plays in your browser. It's year ten of a 20-year crossing, and it's 3am. You're the captain, everybody that you promised to take home is asleep, and one of the pods has started to hum out of tune.",
  },
  {
    label: "Medium pitch",
    text:
      "The Odyssey is a first-person puzzle adventure set in the world of the Ulysses trilogy by Sotiris Spyrou. It has 25 levels, and no two of them play the same way. In one you talk a one-eyed warden out of looking behind him. In another you walk backwards into your own ending. You play the captain, his son, his wife and the ship's drone, across a 20-year crossing with 108 souls asleep in the hold. There's no combat to learn. What you do comes back: a kind lie in Level 3 costs you an hour in Level 15, and what you kept along the way is how you prove who you are when you get home. The first level is free at game.theulyssesuniverse.com/odyssey. No download, no sign-up.",
  },
];

const VOL_II_PITCH_VARIANTS = [
  {
    label: "One-line",
    text: "You've got a goddess of war in your head, and she's a better shot than you are.",
  },
  {
    label: "Short pitch",
    text:
      "ECHOS is a first-person shooter set 20 years after the trilogy. You're a mercenary in Olympus Concourse, a city that its gods run as a company and as a church. Then a piece of the goddess Athena gets into your head, and with it the evidence of a murder that the others have spent 60 years hiding. They want you erased. She wants you alive.",
  },
];

// "Crew die / resources do not come back / the pursuit gauge ticks" and
// "thirteen sectors, thirteen principles" described the retired roguelike.
// They are gone rather than reworded: there is no such game to quote about.
const QUOTES = [
  "Year ten of the journey. The fleet is gone. The gods are awake. Ulysses still has not made it home.",
  "One hundred and eight souls asleep in the hold. And the choice of who wakes at Ithaca.",
  "There is no combat. The weight is in the choice, not the fight.",
  "She made me. Not figuratively. Sixteen years in her gardens. I ran.",
  "The bow is strung. The arrows go where they need to go.",
  "Get up, husband.",
];

const ASSETS = [
  { label: "The Odyssey: share card", url: "https://game.theulyssesuniverse.com/images/odyssey-card.jpg", size: "1200×630" },
  { label: "ECHOS: share card", url: "https://game.theulyssesuniverse.com/images/echos-card.jpg", size: "1200×630" },
  { label: "Play The Odyssey (free)", url: "https://game.theulyssesuniverse.com/odyssey" },
  { label: "The Odyssey landing page", url: "https://game.theulyssesuniverse.com/the-odyssey" },
  { label: "ECHOS", url: "https://game.theulyssesuniverse.com/echos" },
  { label: "Public roadmap", url: "https://game.theulyssesuniverse.com/roadmap" },
  { label: "Devlog (Substack)", url: "https://theulyssesuniverse.substack.com" },
];

const CONTACT = {
  name: AUTHOR.name,
  email: "sotirisspyrou@gmail.com",
  location: "Warwickshire, United Kingdom",
  notes:
    "Solo developer. Replies within 48 hours. Available for interviews, podcasts, written Q&A. Time zone GMT/BST.",
};

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/press/games` },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: `${SITE_URL}/press/games`,
    type: "website",
  },
};

export default function GamesPressKitPage() {
  const breadcrumb = breadcrumbSchema([
    { name: SITE_NAME, url: SITE_URL },
    { name: "Press Kit", url: `${SITE_URL}/press` },
    { name: "Games", url: `${SITE_URL}/press/games` },
  ]);
  const person = personSchema();

  return (
    <>
      <JsonLd data={breadcrumb} />
      <JsonLd data={person} />

      <main className="mx-auto max-w-4xl px-6 py-12 prose prose-invert prose-headings:text-amber-400 prose-a:text-amber-400 prose-strong:text-stone-100">
        <header className="mb-12">
          <p className="text-xs uppercase tracking-widest text-amber-500 mb-2">
            Press Kit · Games
          </p>
          <h1 className="text-4xl font-serif mb-4">Games Press Kit</h1>
          <p className="text-lg text-stone-300">
            Two games set in the Ulysses Universe. The Odyssey is a puzzle
            adventure in 25 levels, and the first one is free in your browser.
            ECHOS is a first-person shooter in early development. This page is
            for press, reviewers, content creators, and anyone covering the
            games.
          </p>
        </header>

        <GreekKeyDivider />

        <section className="mb-12">
          <h2>The headline</h2>
          <p>
            <strong>The Odyssey</strong> retells Homer aboard a starship, as a
            first-person puzzle adventure. All 25 levels are built, and it&apos;s
            being polished before the full game opens. Level 1 is free in the
            browser now. Hand-coded in Three.js by a single developer.
          </p>
          <p>
            <strong>ECHOS</strong> comes next: a first-person shooter, set 20
            years later in the same world and built on the same engine. It&apos;s
            in early development, with nothing to play yet.
          </p>
          <p>
            They&apos;re deliberately different. One has no combat to learn. The
            other is all combat. Neither needs you to have read the books.
          </p>
        </section>

        <GreekKeyDivider />

        <section className="mb-12">
          <h2>The Odyssey - Quick facts</h2>
          <dl className="grid grid-cols-1 md:grid-cols-2 gap-2 not-prose">
            {VOL_I_FACTS.map(({ label, value }) => (
              <div key={label} className="border-l-2 border-amber-700/40 pl-3 py-1">
                <dt className="text-xs uppercase tracking-wider text-stone-500">
                  {label}
                </dt>
                <dd className="text-stone-200">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mb-12">
          <h2>The Odyssey - Pitch variants</h2>
          {VOL_I_PITCH_VARIANTS.map(({ label, text }) => (
            <div key={label} className="mb-6">
              <p className="text-xs uppercase tracking-wider text-amber-500 mb-1">
                {label}
              </p>
              <p className="text-stone-200 italic">{text}</p>
            </div>
          ))}
        </section>

        <GreekKeyDivider />

        <section className="mb-12">
          <h2>ECHOS - Quick facts</h2>
          <dl className="grid grid-cols-1 md:grid-cols-2 gap-2 not-prose">
            {VOL_II_FACTS.map(({ label, value }) => (
              <div key={label} className="border-l-2 border-amber-700/40 pl-3 py-1">
                <dt className="text-xs uppercase tracking-wider text-stone-500">
                  {label}
                </dt>
                <dd className="text-stone-200">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mb-12">
          <h2>ECHOS - Pitch variants</h2>
          {VOL_II_PITCH_VARIANTS.map(({ label, text }) => (
            <div key={label} className="mb-6">
              <p className="text-xs uppercase tracking-wider text-amber-500 mb-1">
                {label}
              </p>
              <p className="text-stone-200 italic">{text}</p>
            </div>
          ))}
        </section>

        <GreekKeyDivider />

        <section className="mb-12">
          <h2>Ready-to-use quotes</h2>
          <ul className="space-y-2">
            {QUOTES.map((q) => (
              <li key={q} className="italic text-stone-300 border-l-2 border-amber-700/40 pl-3">
                &ldquo;{q}&rdquo;
              </li>
            ))}
          </ul>
        </section>

        <GreekKeyDivider />

        <section className="mb-12">
          <h2>Assets</h2>
          <ul className="space-y-2">
            {ASSETS.map(({ label, url, size }) => (
              <li key={url}>
                <Link href={url} className="text-amber-400 hover:text-amber-300">
                  {label}
                </Link>
                {size && <span className="text-stone-500 text-sm ml-2">({size})</span>}
              </li>
            ))}
          </ul>
          <p className="text-sm text-stone-400 mt-4">
            More assets (screenshots, capsule art, trailer) will be added as they
            are produced. For specific asset requests, email{" "}
            <a href={`mailto:${CONTACT.email}`} className="text-amber-400">
              {CONTACT.email}
            </a>
            .
          </p>
        </section>

        <GreekKeyDivider />

        <section className="mb-12">
          <h2>Founder story</h2>
          <p>
            Solo developer in Warwickshire, UK. Sotiris Spyrou has been writing
            the Ulysses Universe trilogy since 2020. The games are the first two
            of a planned franchise, both bootstrapped with no external capital
            raised.
          </p>
          <p>
            The bet: 2026 is a moment when AI tooling (Claude, ChatGPT Image 2,
            ElevenLabs, Suno) lets a solo developer ship at indie scale what
            would have taken a small team in 2020. The Odyssey is built with that
            stack, hand-coded in Three.js and small enough to run in a browser tab
            with no install step.
          </p>
          <p>
            The ECHOS thesis: ship The Odyssey first and give it away. A free
            game that people finish, talk about, and remember is the cheapest
            possible proof that the universe holds an audience. That becomes the
            evidence behind the Kickstarter, alongside the vertical slice, rather
            than pitching ECHOS off a concept bible alone.
          </p>
        </section>

        <GreekKeyDivider />

        <section className="mb-12">
          <h2>Contact</h2>
          <dl className="not-prose space-y-2">
            <div>
              <dt className="text-xs uppercase tracking-wider text-stone-500">Name</dt>
              <dd className="text-stone-200">{CONTACT.name}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-stone-500">Email</dt>
              <dd className="text-stone-200">
                <a href={`mailto:${CONTACT.email}`} className="text-amber-400">
                  {CONTACT.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-stone-500">Location</dt>
              <dd className="text-stone-200">{CONTACT.location}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-stone-500">Notes</dt>
              <dd className="text-stone-200">{CONTACT.notes}</dd>
            </div>
          </dl>
        </section>

        <GreekKeyDivider />

        <section className="mb-12">
          <h2>Cross-reference</h2>
          <p>
            For press resources on the trilogy of novels, see the{" "}
            <Link href="/press" className="text-amber-400">
              main press kit page
            </Link>
            . For the public roadmap of both games + animation + future media,
            see{" "}
            <Link href="https://game.theulyssesuniverse.com/roadmap" className="text-amber-400">
              the roadmap
            </Link>
            .
          </p>
        </section>
      </main>
    </>
  );
}
