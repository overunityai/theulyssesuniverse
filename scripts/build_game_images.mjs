// Small card pictures for "Play this part of the story", cut from the games'
// own stills and backdrops. Run once, or again when the stills change:
//   node scripts/build_game_images.mjs
import path from "node:path";
import sharp from "sharp";

const GAMES = path.join(import.meta.dirname, "../../theartofwar");
const OUT = path.join(import.meta.dirname, "../public/images/games");
const still = (f) => path.join(GAMES, "marketing/stills", `${f}.jpg`);
const world = (f) => path.join(GAMES, "web/odyssey/assets/worlds", `${f}.jpg`);

const PICTURES = {
  "odyssey-01": world("dreaming"),
  "odyssey-02": still("odyssey-02-the-eye"),
  "odyssey-03": still("odyssey-03-the-dreaming"),
  "odyssey-04": world("seconds"),
  "odyssey-05": still("odyssey-05-the-helm"),
  "odyssey-06": still("odyssey-06-eurydice"),
  "odyssey-07": world("aeolus"),
  "odyssey-08": still("odyssey-08-the-table"),
  "odyssey-09": still("odyssey-09-the-garden"),
  "odyssey-10": path.join(GAMES, "web/images/odyssey/shroud.webp"),
  "odyssey-11": still("odyssey-11-the-sirens"),
  "odyssey-12": world("mother"),
  "odyssey-13": still("odyssey-13-the-road"),
  "odyssey-14": still("odyssey-14-lethe"),
  "odyssey-15": world("six"),
  "odyssey-16": still("odyssey-16-paradise"),
  "odyssey-17": still("odyssey-17-the-watch"),
  "odyssey-18": still("odyssey-18-the-sleeper"),
  "odyssey-19": world("refugee"),
  "odyssey-20": still("odyssey-20-the-water-works"),
  "odyssey-21": still("odyssey-21-the-bow"),
  "odyssey-22": still("odyssey-22-her-room"),
  "odyssey-23": still("odyssey-23-the-organs"),
  "odyssey-24": still("odyssey-24-the-gallery"),
  "odyssey-25": still("odyssey-25-the-dream-of-home"),
  "echos-01": path.join(GAMES, "web/images/echos-hero.jpg"),
  "echos-04": path.join(GAMES, "web/images/echos-hero.jpg"),
  "echos-05": still("echos-05-the-stair"),
  "echos-06": still("echos-06-sertorius"),
  "echos-07": still("echos-07-the-market"),
  "echos-14": still("echos-14-hermes"),
  "echos-16": still("echos-16-the-eurydice-remembered"),
  "echos-18": still("echos-18-the-odyssey"),
  "echos-22": still("echos-22-the-broadcast"),
  "echos-23": still("echos-23-the-steps"),
  "echos-24": still("echos-24-the-council"),
  "echos-25": still("echos-25-one-second"),
};

(async () => {
  for (const [name, src] of Object.entries(PICTURES)) {
    const { width, height } = await sharp(src).metadata();
    // Stills carry captions at the foot and a counter at the top: cut them off.
    const isStill = src.includes("/stills/");
    const box = isStill
      ? { left: Math.round(width * 0.17), top: Math.round(height * 0.23), width: Math.round(width * 0.66), height: Math.round(height * 0.45) }
      : { left: 0, top: 0, width, height };
    await sharp(src).extract(box).resize(720, 405, { fit: "cover" }).webp({ quality: 76 }).toFile(path.join(OUT, `${name}.webp`));
  }
  console.log(`${Object.keys(PICTURES).length} pictures`);
})();
