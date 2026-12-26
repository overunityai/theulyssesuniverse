import type { Metadata } from "next";
import Link from "next/link";
import { GreekKeyDivider } from "@/components/ui/GreekKeyDivider";
import { AUTHOR, SITE_URL, SITE_NAME } from "@/lib/constants";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, personSchema } from "@/lib/schema";

const PAGE_TITLE = "Games Press Kit";
const PAGE_DESCRIPTION =
  "Press resources for two games by Sotiris Spyrou, both playable free in a browser today: The Odyssey, a story puzzle game, and ECHOS, a first-person shooter.";

// Facts trace to theartofwar/docs/books (the two game books) and to
// docs/platform/SELLING-PLAN.md. Dates, player numbers and reviews are left out
// because there aren't any yet. This page gets quoted, so keep it true.
const VOL_I_FACTS = [
  { label: "Title", value: "The Odyssey" },
  { label: "Subtitle", value: "The Long Way Home" },
  { label: "Genre", value: "First-person story puzzle game / sci-fi" },
  { label: "Length", value: "25 levels, in three acts. We think six to nine hours, but nobody's been timed from start to end yet." },
  { label: "Engine", value: "Three.js r169, hand-coded, self-hosted" },
  { label: "Platform", value: "Any modern browser, on a computer or a phone. No download, no sign-up." },
  { label: "Price", value: "Free today. Planned price £7.99, or £12.99 for both games. Levels 1 to 3 will stay free." },
  { label: "Players", value: "Single-player" },
  { label: "Combat", value: "No fights to win by reflexes. Each level has its own kind of puzzle." },
  { label: "You play", value: "Ulysses, his son, his wife, and the ship's drone, among others" },
  { label: "Setting", value: "A 20-year crossing home. 108 souls asleep in the hold." },
  { label: "Language", value: "English (en-GB)" },
  { label: "Status", value: "All 25 levels are playable now. Still being improved as people play it. A Steam version is planned." },
  { label: "Developer", value: "Sotiris Spyrou (solo)" },
  { label: "Publisher", value: "Sotiris Spyrou (self-published)" },
];

const VOL_II_FACTS = [
  { label: "Title", value: "ECHOS" },
  { label: "Genre", value: "First-person shooter / sci-fi" },
  { label: "Length", value: "25 levels, in five acts. A test bot that's a good shot takes about 85 minutes, and a person will take longer." },
  { label: "Engine", value: "Three.js, on the same base as The Odyssey" },
  { label: "Platform", value: "Any modern browser, on a computer or a phone. No download, no sign-up." },
  { label: "Price", value: "Free today. Planned price £7.99, or £12.99 for both games. Levels 1 to 6 will stay free." },
  { label: "Players", value: "Single-player" },
  { label: "Setting", value: "20 years after The Odyssey, in a city that's run by its gods" },
  { label: "You play", value: "A mercenary with the goddess Athena in your head" },
  { label: "Violence", value: "You fight machines. There's no blood, and nobody human is killed on screen. There are bright flashes." },
  { label: "Language", value: "English (en-GB)" },
  { label: "Status", value: "All 25 levels are playable now. Test bots have finished it. We're waiting to hear from the first person who does." },
  { label: "Developer", value: "Sotiris Spyrou (solo)" },
];

const VOL_I_PITCH_VARIANTS = [
  {
    label: "One-line",
    text: "Homer's Odyssey, in space, as a story puzzle game in 25 levels.",
  },
  {
    label: "Short pitch",
    text:
      "The Odyssey is a first-person story puzzle game that plays in your browser. It's year ten of a 20-year crossing, and it's 3am. You're the captain, everybody that you promised to take home is asleep, and one of the pods has started to hum out of tune.",
  },
  {
    label: "Medium pitch",
    text:
      "The Odyssey is a first-person story puzzle game set in the world of the Ulysses trilogy by Sotiris Spyrou. It has 25 levels, and no two of them play the same way. In one you talk a one-eyed warden out of looking behind him. In another you walk backwards into your own ending. You play the captain, his son, his wife and the ship's drone, across a 20-year crossing with 108 souls asleep in the hold. What you do comes back: a kind lie in Level 3 costs you an hour in Level 15, and what you kept along the way is how you prove who you are when you get home. It's free to play today at game.theulyssesuniverse.com/the-odyssey. No download, no sign-up.",
  },
];

const VOL_II_PITCH_VARIANTS = [
  {
    label: "One-line",
    text: "A shooter where you aim at the future, because the goddess in your head can see one second of it.",
  },
  {
    label: "Short pitch",
    text:
      "ECHOS is a fast first-person shooter with a murder mystery in it. You wake up on the floor of a great hall with the goddess Athena in your head. Hold on to her and the room slows down, and every machine that's attacking you throws a gold ghost of where it's about to be. Shoot the ghost, and a second later the machine walks into it. It's free to play today at game.theulyssesuniverse.com/echos. No download, no sign-up.",
  },
];

// "Crew die / resources do not come back / the pursuit gauge ticks" and
// "thirteen sectors, thirteen principles" described the retired roguelike.
// They are gone rather than reworded: there is no such game to quote about.
const QUOTES = [
  "Year ten of the journey. The fleet is gone. The gods are awake. Ulysses still has not made it home.",
  "One hundred and eight souls asleep in the hold. And the choice of who wakes at Ithaca.",
  "She made me. Not figuratively. Sixteen years in her gardens. I ran.",
  "The bow is strung. The arrows go where they need to go.",
  "Get up, husband.",
];

const ASSETS = [
  { label: "The Odyssey: share card", url: "https://game.theulyssesuniverse.com/images/odyssey-card.jpg", size: "1200×630" },
  { label: "ECHOS: share card", url: "https://game.theulyssesuniverse.com/images/echos-card.jpg", size: "1200×630" },
  { label: "Play The Odyssey", url: "https://game.theulyssesuniverse.com/the-odyssey" },
  { label: "Play ECHOS", url: "https://game.theulyssesuniverse.com/echos" },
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
            Two games set in the Ulysses Universe, and you can play both of them
            free in a browser today. The Odyssey is a story puzzle game in 25
            levels. ECHOS is a first-person shooter in 25 more. This page is for
            press, reviewers, content creators, and anyone covering the games.
          </p>
        </header>

        <GreekKeyDivider />

        <section className="mb-12">
          <h2>The headline</h2>
          <p>
            <strong>The Odyssey</strong> retells Homer aboard a starship. You
            walk around, look at things, talk to people, and work out what&apos;s
            happened. Then you decide what to do about it. All 25 levels are
            playable now.
          </p>
          <p>
            <strong>ECHOS</strong> is set 20 years later. It&apos;s a fast
            shooter with one odd rule: you can see where every machine will be
            in a second, so that&apos;s where you aim. All 25 levels are
            playable now.
          </p>
          <p>
            They&apos;re deliberately different, and you can start with either.
            Neither needs you to have read the books. Both are free today. They
            will go on sale later, and there&apos;s no date for that yet.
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
            the Ulysses Universe trilogy since 2020. He makes the games by
            himself and pays for them himself.
          </p>
          <p>
            AI tools help with nearly all of it, and he&apos;d rather say so.
            They help to write and test the code and the words. The Odyssey&apos;s
            portraits, figures and backdrops were made with AI image tools, then
            chosen, edited and placed, and some of its scenes have voices from an
            AI voice service. In ECHOS, every sound is made by the game&apos;s
            own code while you play. Nothing in either game is made by AI as you
            play it.
          </p>
          <p>
            Both are written in JavaScript on Three.js, and both run in a browser
            tab with nothing to install. So far they&apos;ve been tested by
            programs that play every level, and by a few friends.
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
            . For what&apos;s planned next for both games,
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
