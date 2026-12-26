// Every post has a game, every entry has a post, and no two lines are the same.
//   npm run check:games
import fs from "node:fs";
import path from "node:path";
import { GAME_LINKS, GAMES } from "../src/lib/game-links.ts";

const root = path.join(import.meta.dirname, "..");
const posts = fs
  .readdirSync(path.join(root, "content/blog"))
  .filter((f) => f.endsWith(".mdx"))
  .map((f) => f.replace(/\.mdx$/, ""));

const problems = [];
const seen = new Map();

for (const slug of posts) if (!GAME_LINKS[slug]) problems.push(`no game for post: ${slug}`);

for (const [slug, { game, level, line }] of Object.entries(GAME_LINKS)) {
  if (!posts.includes(slug)) problems.push(`no post for entry: ${slug}`);
  if (!GAMES[game].levels[level]) problems.push(`${slug}: ${game} has no level ${level}`);
  const picture = `public/images/games/${game}-${String(level).padStart(2, "0")}.webp`;
  if (!fs.existsSync(path.join(root, picture))) problems.push(`${slug}: missing ${picture}`);
  if (seen.has(line)) problems.push(`${slug}: same line as ${seen.get(line)}`);
  seen.set(line, slug);
  if (/[\u2013\u2014]/.test(line)) problems.push(`${slug}: long dash`);
  if (/\bfree\b(?!-port)/i.test(line)) problems.push(`${slug}: the card says what's free, the line shouldn't`);
}

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`${posts.length} posts, ${Object.keys(GAME_LINKS).length} entries, ${seen.size} different lines. All matched.`);
