import Image from "next/image";
import { GAMES, GAME_LINKS, LEVELS_PER_GAME } from "@/lib/game-links";

/**
 * "Play this part of the story": one quiet card in each post, leading to the
 * level that matches it. The map is src/lib/game-links.ts.
 */
export function GameCard({ slug }: { slug: string }) {
  const link = GAME_LINKS[slug];
  if (!link) return null;

  const game = GAMES[link.game];
  const href = `${game.url}?utm_source=blog&utm_medium=card&utm_campaign=${encodeURIComponent(slug)}`;
  const picture = `/images/games/${link.game}-${String(link.level).padStart(2, "0")}.webp`;
  const price =
    link.level <= game.freeLevels
      ? "This one's free, in your browser."
      : `Levels 1 to ${game.freeLevels} are free, in your browser.`;

  return (
    <aside
      aria-label="Play this part of the story"
      className="not-prose my-10 overflow-hidden rounded-lg border border-gold/25 bg-void-dark sm:flex"
    >
      <div className="relative aspect-[16/7] shrink-0 bg-void-mid sm:aspect-auto sm:w-[220px]">
        <Image
          src={picture}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, 220px"
          className="object-cover"
        />
      </div>
      <div className="p-5 sm:p-6">
        <p className="font-ui text-xs font-semibold uppercase tracking-[0.15em] text-gold/80">
          Play this part of the story
        </p>
        <p className="mt-2 font-display text-lg leading-snug tracking-wide text-text-primary">
          {game.levels[link.level]}
        </p>
        <p className="mt-2 font-body text-[0.9375rem] leading-relaxed text-text-primary/85">
          {link.line}
        </p>
        <p className="mt-4 flex flex-wrap items-baseline gap-x-5 gap-y-1">
          <a
            href={href}
            target="_blank"
            rel="noopener"
            data-play={link.game === "odyssey" ? "the-odyssey" : "echos"}
            data-from="blog card"
            className="font-ui text-sm font-semibold uppercase tracking-[0.05em] text-gold underline decoration-gold/40 underline-offset-4 transition-colors hover:text-gold-light"
          >
            Play {game.name}
          </a>
          <span className="font-body text-xs text-text-secondary">
            Level {link.level} of {LEVELS_PER_GAME}. {price}
          </span>
        </p>
      </div>
    </aside>
  );
}
