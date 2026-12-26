/**
 * "Play this part of the story": which level of which game each post leads to.
 *
 * One entry per file in content/blog. `line` is what the reader does in that
 * level and why somebody who's reading this post would like it. It's written
 * for that post, so write a new one rather than copying a neighbour's.
 *
 * Facts come from theartofwar/docs/books/. Only levels 1 to 3 of The Odyssey
 * and 1 to 6 of ECHOS will stay free, so a line never says that a later level
 * costs nothing. Check the map with `npm run check:games`.
 */

export type GameId = "odyssey" | "echos";

export interface GameLink {
  game: GameId;
  level: number;
  line: string;
}

export const GAMES: Record<
  GameId,
  { name: string; url: string; freeLevels: number; levels: Record<number, string> }
> = {
  odyssey: {
    name: "The Odyssey",
    url: "https://game.theulyssesuniverse.com/the-odyssey",
    freeLevels: 3,
    levels: {
      1: "The Ship at 3am",
      2: "Nobody",
      3: "The Dreaming",
      4: "Forty-Seven Seconds",
      5: "The Eye in the Water",
      6: "Eurydice",
      7: "The Neutral Port",
      8: "The Empty Chairs",
      9: "The Garden and the Chair",
      10: "The Shroud",
      11: "The Truth-Tellers",
      12: "The Garden of Waiting",
      13: "The Prophet and the Dead King",
      14: "Lethe",
      15: "Six",
      16: "Paradise",
      17: "The Man Who Stayed Awake",
      18: "The Sleeper",
      19: "Refugee 414",
      20: "The Water Works",
      21: "The Bow",
      22: "What She Knew",
      23: "The Long Way Under",
      24: "The Node Point",
      25: "The Hundred and Eight",
    },
  },
  echos: {
    name: "ECHOS",
    url: "https://game.theulyssesuniverse.com/echos",
    freeLevels: 6,
    levels: {
      1: "The Hall",
      4: "The Archive",
      5: "The Stair",
      6: "Sertorius",
      7: "The Market",
      14: "Hermes",
      16: "The Eurydice",
      18: "The Odyssey",
      22: "The Broadcast",
      23: "The Steps",
      24: "The Council",
      25: "One Second",
    },
  },
};

export const LEVELS_PER_GAME = 25;

const odyssey = (level: number, line: string): GameLink => ({ game: "odyssey", level, line });
const echos = (level: number, line: string): GameLink => ({ game: "echos", level, line });

export const GAME_LINKS: Record<string, GameLink> = {
  "10-themes-in-the-odyssey-that-still-matter": odyssey(2, "Hospitality, cleverness and pride all turn up in one prison. You answer a lonely warden's questions while Echo creeps round behind him, and being clever has a price here too."),
  "108-the-number-that-haunts-the-odyssey": odyssey(25, "You go back for the last three names out of the 108. Each one's asleep in a perfect dream, and what you know about them is the way in, so the number turns back into people."),
  "aeaea-circes-bioluminescent-domain": odyssey(9, "You're two people at once: Thea in the garden, and Ulysses in the room underneath. What she grafts comes up through his floor, so you see both sides of Aeaea in one puzzle."),
  "aeolus-and-the-bag-of-winds": odyssey(8, "In our version, somebody's already opened it. You lay the mess table for that night, one cup at a time, until the spilled soup shows you which of the crew got up."),
  "aeolus-station-the-windkeepers-free-port": odyssey(7, "You can walk round the free-port as Thea, catching the winds by ear. When an organ pipe interrupts, you throw a tablecloth over it."),
  "argos-the-dog-saddest-scene-in-the-odyssey": odyssey(19, "Argos knows his master through the disguise. You'll be the one wearing it, in a station you built yourself, and the hardest part's walking past a crooked post without straightening it."),
  "argos-twenty-years": odyssey(17, "Argos kept faith with nobody watching. Here it's a man alone on an empty ship, and you do his rounds with him: a wheel, a collar, a pod, the log, for ten years."),
  "athena-fugitive-in-the-attic": echos(1, "She's hiding again, and this time the attic's your head. Hold on to her and the room slows down, so you can shoot at the place where a machine's about to be."),
  "athena-greek-mythology-goddess-of-wisdom": echos(6, "This is a duel that Athena would approve of, because force won't win it. Captain Sertorius shoots at where she thinks you'll be in one second, so you have to be somewhere else."),
  "athenas-role-in-the-odyssey": echos(24, "Homer's Athena guides her hero, then lets him do his own fighting. Here Zeus takes her out of your head, and you find out how much she'd taught you."),
  "best-greek-mythology-books-for-adults-2026": odyssey(12, "A good retelling finds a new way into an old scene. This one takes your map and journal at the gate of the underworld, then asks you to put your mother's kitchen back from memory."),
  "best-odyssey-translation": odyssey(2, "Every translator has to decide how to handle the name \"Nobody\". Here you get to use it yourself, on a one-eyed warden who's very keen to know who you are."),
  "best-space-opera-books-2026": echos(18, "If you came to this list for ships in trouble, stand on this one's hull. You pick the targets and Telemachus fires her big guns, with 108 lamps along her back to keep alight."),
  "book-2-the-void-between-launch": odyssey(11, "The game's middle act crosses the same dark stretch as this book. The ship goes wherever you look, and the Sirens have hold of people who need you to look away."),
  "books-like-circe-by-madeline-miller": odyssey(9, "Miller gave Circe her own voice. Here you play somebody Circe made: Thea, back in the garden she ran away from, grafting plants to get three of the crew out."),
  "books-like-the-expanse": odyssey(20, "Seven people, seven jobs, and everybody's hopeless at one of them. You set the plan, pull the lever and watch where it breaks, which should suit anybody who likes a crew under pressure."),
  "books-to-read-before-nolan-odyssey": odyssey(1, "Before you watch somebody else be the captain, have a go. It's 3am, 108 people are asleep on your ship, and one of them has started to breathe out of time."),
  "calypso-and-odysseus-love-captivity-freedom": odyssey(16, "You spend an evening on Calypso's beach, looking for whatever's real. Doubt a real thing by mistake and she'll kindly mend it, which tells you a lot about the pair of them."),
  "calypsos-island-where-time-stops": odyssey(17, "On the island it felt like seven evenings. This is the other side of it: one corridor on the waiting ship, walked seven times, while ten years go by."),
  "circe-in-the-odyssey-witch-goddess": odyssey(9, "Witch, goddess or something else? Spend an hour in a room with her and decide. Up in the garden, a vine's just come into flower with one of your crew inside it."),
  "cyclops-polyphemus-homers-most-iconic-monster": odyssey(2, "One eye means that he can only look hard at one thing. Ring a cell bell and his gaze swings over to it, which gives you a few seconds to be somewhere else."),
  "data-suspension-how-the-curse-works": odyssey(1, "You walk among the pods and listen for the one that's out of step. Then you trace its power, catch three gauges lying, and see how little is keeping these people alive."),
  "data-suspension-what-the-crew-dreams": odyssey(3, "The game has a guess at what they dream. Three sleepers' dreams have run together, and you carry each lost belonging back to the person who's missing it."),
  "echo-and-the-architect-archive": echos(4, "Twenty years on, Echo's still looking after something that matters. You go and find her in a dark archive where the machines hunt by sound, so you shoot and then you move."),
  "echos-maintenance-log-jokes-attempts-at": echos(4, "She's had another 20 years to work on her delivery. You'll find her in a pitch-dark archive where the shelves move about, and yes, she's complained."),
  "embroidery-as-resistance": odyssey(10, "Penelope's thread does a second job here as well. Her model of the station is strung with it, each thread's a real door, and you pull them at night to get bread past a patrol."),
  "eurydice-museum-of-the-dead": odyssey(6, "You board her with six cells of power for eleven rooms. Light one and another goes dark, and the ship's mind forgets whatever you leave unlit, so the short way through costs her something."),
  "every-film-and-tv-adaptation-of-the-odyssey-ranked": odyssey(4, "If it's the set pieces you watch for, this is one of ours. You run the same escape until you get it right, then the clock stops and you walk back through a frozen crowd."),
  "every-odyssey-adaptation-timeline": odyssey(24, "After 3,000 years of retelling, here's a level about what's worth remembering. The whole journey hangs round you as paintings, and you choose which memories to give up."),
  "greek-mythology-for-beginners-where-to-start": odyssey(1, "You don't have to know one myth to begin. The lights are going out along a ship at 3am, and if you follow them, you'll find out who needs you."),
  "greek-mythology-in-modern-culture": echos(5, "Here's one more place that the old gods have turned up. There are 186 steps, statues you can topple on to a line of shields, and a giant Zeus rolling down to meet you."),
  "homers-odyssey-definitive-guide": odyssey(21, "This guide gives you the route, and in this level the route's the key. The bow has 12 notches, and it opens for somebody who can remember their own journey in the right order."),
  "how-does-the-odyssey-end": odyssey(22, "You get the marriage-bed test from Penelope's side. There's a man with your husband's face in the room, so you say something wrong about a shelf and see if he argues."),
  "is-the-odyssey-a-true-story": odyssey(14, "Telling fact from invention gets harder in here. Each kindness at this casino quietly alters your list of things to remember, and there's only room on your arm to write down three."),
  "ithaca-station-the-occupation": odyssey(19, "You can see the occupation from floor level, dressed as a beggar. Look down and your hood keeps your face hidden, but then you can only see a few metres of the place you came home to."),
  "know-your-gods-antinous": odyssey(21, "He's in the hall when you pick up the bow, well dressed and very loud. Fumble it on purpose, because while he's laughing at the old beggar, your son can steal a rifle."),
  "know-your-gods-calypso": odyssey(16, "She won't tell you that anything's wrong. You find out by looking for flaws, like a chair with one short leg, because everything that she's made for you is perfect."),
  "know-your-gods-circe": odyssey(9, "You can't lie to her, and she finds it funny when people try. While Thea works in the garden, you sit down below and pay for your crew with the truth."),
  "know-your-gods-hades": odyssey(12, "In this post the dead keep their secrets. In this level it's your own that you need: the gate takes your journal and your map, and you find your way by what you remember of home."),
  "know-your-gods-polyphemus": odyssey(2, "He's polite, he's delighted to have company, and he'd rather you didn't go. You hold his attention with true answers, and you may feel a bit bad about why."),
  "know-your-gods-poseidon": odyssey(5, "He's laid a whole ocean over empty space, and your screens can't be trusted. You steer by a swinging lamp and some floating pencils, with a god who never forgets on the other side of the glass."),
  "know-your-gods-scylla-and-charybdis": odyssey(15, "The choice has been made, and this is what it costs. You've ten hours to knock on six doors, and to work out how each person would want to be told."),
  "know-your-gods-the-sirens": odyssey(11, "In the game they've changed the bait, and now they only tell the truth. The truth's also what frees the people they've caught, and if you're kind instead, the singing gets louder."),
  "know-your-gods-zeus": echos(25, "He still thinks that he's being kind. In this last fight he can see a second ahead, and he remembers which way you dodged, so you can never do it twice."),
  "meander-becomes-circuit-the-trilogys-visual-thesis": odyssey(1, "You'll pass the pattern from this post almost at once, because it runs along the ship's walls. The lights go out from front to back every eight seconds, and you follow them past it."),
  "meet-athena": echos(16, "She's good company, and there's something that she isn't telling you. On this dead ship you step between now and 60 years ago, and work out who stood where on the day."),
  "meet-echo": odyssey(24, "You finally get to be her: a bronze drone the size of a rugby ball, facing a machine that wants memories. Choosing which ones she spends will show you which ones you'd keep."),
  "meet-penelope-theron": odyssey(10, "You play her at work. She's got hungry people to feed and rivals watching, so by night you plot a path for the bread through her model of the station, one thread at a time."),
  "meet-telemachus-theron": odyssey(3, "You're Telemachus, standing inside three dreams that have run together. You read what's in each sleeper's locker, work out what they've lost, and take it back to them."),
  "meet-thea": odyssey(7, "You're Thea, on a station full of singing organ pipes. There's a tune by the rail that she's spent ten years trying not to hum, and you'll learn more about her from that than she'd tell you."),
  "meet-ulysses-theron": odyssey(4, "This is the day that made him. You run for the ship with your seven-year-old son on your shoulders, over and over, until you've got all 47 seconds right."),
  "nolan-odyssey-source-material-guide": odyssey(13, "Anybody who adapts Homer has to decide what the road to the dead looks like. Ours vanishes when you look at it, and what you see there is yourself, a minute from now, walking it."),
  "odysseus-definitive-guide": odyssey(19, "Homer's hero is at his best when he's pretending to be somebody else. Here you do the pretending, as a beggar who mustn't seem to know his way round a station that he built."),
  "odyssey-characters-complete-guide": odyssey(8, "Laying the table's a good way to get to know a crew. One lines up her cutlery, another saves his rosemary, and when every place is right, you know who got up in the night."),
  "old-craft-new-craft-same-craft": odyssey(7, "This is the station whose walls you've been reading about, and in the game you can hear it too. It's a ring of singing organ pipes, and you cross it by listening for the winds."),
  "olympus-station-tour": odyssey(4, "You've had the tour, so now try to leave. You've got 47 seconds to get your son across this station, and once the clock stops, you can walk back and see what everybody else was doing."),
  "penelope-in-the-odyssey-the-most-underrated-hero": odyssey(22, "Homer gives her the cleverest test in the poem, and here you're the one who sets it. Asking questions won't help, so say something untrue about the shelf he put up and watch him."),
  "polyphemus-station-the-prison-that-eats-emotions": odyssey(2, "This is that prison, and the warden's in. You start among the cells, ringing bells to turn one enormous red eye, and later you have to stand right in front of it."),
  "poseidon-greek-mythology-god-of-the-sea": odyssey(5, "There isn't a drop of water out there, and you could still drown in it. Poseidon's laid a sea over your ship, so you read the waves from whatever's rolling about on the bridge."),
  "poseidon-vs-odysseus-the-longest-grudge": odyssey(5, "The grudge catches up with you at the helm. If the lamp swings left, the wave's on the left, and if the pencils float, it's underneath you."),
  "scylla-and-charybdis-ulysses-universe": odyssey(15, "You can't save the six, but you can tell them properly. Kowalski doesn't want sympathy, so you bring him his gloves, because gloves mean there's a job to do."),
  "the-12-olympian-gods-explained": echos(14, "You'll run into a few of the twelve in this game, and Hermes is true to type. Shoot at him and he's gone, so you aim at where he's about to be, until he starts lying about that too."),
  "the-47-seconds-the-olympus-escape": odyssey(4, "You can play this scene. You'll get it wrong a few times, you'll find that you run faster with the boy on your shoulders, and then the clock will stop and let you look round."),
  "the-architects-civilisation-that-built-the-gods": odyssey(24, "There's something older than the gods under Ithaca, and it runs on memory. You're Echo, with 20 years of hers to spend, deciding what this machine gets to have."),
  "the-bow-that-knows-you": odyssey(21, "The bow knows you by what you've been through: a cell bell, a headset, a toast wrapper. Put your own journey in order, one notch at a time, and it'll open."),
  "the-bridge-of-the-odyssey": odyssey(5, "Here you take the helm on that bridge while the screens are lying. A cup of tea, a hanging lamp and Tanaka's pencils turn out to be the best instruments you've got."),
  "the-lotus-eaters-in-the-odyssey": odyssey(14, "The lotus has turned into a casino where nobody ever loses. Everybody's lovely to you, and you forget a little each time, so it's lucky that Thea's brought a pen."),
  "the-maintenance-ducts-where-echo-cleans-where-thea-hid": odyssey(23, "If you like the parts of a place that visitors never see, this one's all pipes and valves. You turn each wheel as a glass lung breathes out, so that nobody asleep will hear."),
  "the-merge-when-humanity-woke-the-gods": echos(7, "This is where waking them up has led: a city that the gods run. Apollo's lamp sweeps the streets at night, and you shoot down shop awnings to make yourself some shade."),
  "the-node-points-architect-bridges": odyssey(24, "You can stand at the node yourself, as Echo. It asks for memories, and if she's got time to finish saying one aloud, Telemachus writes it down before it goes."),
  "the-odyssey-monsters-ranked": odyssey(15, "Our Scylla takes six as well, and there's no beating her. The level's about the ten hours before, when you know the names and have to go and knock on their doors."),
  "the-odyssey-summary-book-by-book-breakdown": odyssey(19, "The second half of the poem is mostly a man in disguise in his own home. You can try it for yourself here, keeping your eyes down past everything that you built."),
  "the-odyssey-vs-the-iliad": echos(23, "If you're more of an Iliad person, try this one. It's a battle in broad daylight with an army beside you, and they follow because you're the one carrying the standard."),
  "the-pattern-as-calibrator": odyssey(21, "This is the contest with your own hands on the bow. Being strong won't help you, because each of its 12 notches is asking where you've been."),
  "the-phrygian-mode-and-the-colonised-silence": echos(1, "By now the gods' city has a public address system, and it's polite about everything. You wake on the floor of a great hall while it asks whether anybody's seen a goddess."),
  "the-sigil-they-walked-past": odyssey(10, "Here's something else that the suitors walk straight past. Penelope's model looks like needlework, but every thread opens a real door, and you use it to feed the lower decks."),
  "the-sirens-in-the-odyssey-what-they-really-represent": odyssey(11, "Odysseus was tied to the mast, so he never had to steer. You do, and the ship goes wherever you look, even when somebody behind you has started to listen."),
  "the-sirens-signal-that-rewrites-memory": odyssey(11, "You're at the helm while the signal works on your crew. Turn round to help one of them and the ship drifts off with your gaze, so you have to choose your moments."),
  "the-sleeping-crew-mira-santos-and-the-108": odyssey(1, "Every sleeper's a name in the captain's own handwriting. Tonight one of them, Kira Okonkwo, is in trouble, and you decide whether she wakes, waits or goes."),
  "the-starship-odyssey-ship-schematic": echos(18, "You've seen the plans, so come and stand on the outside. It's 20 years later, there are boarders on the hull, and you choose the targets for her big guns."),
  "the-stowaway": odyssey(9, "That first hour was about getting away. Ten years later Thea is back in Circe's garden, and you're the one doing the grafting."),
  "the-substrate-coming-2026": odyssey(16, "The book asks what reality's made of, and this beach lets you test it. Some of it's real and some of it's too good to be true, and you tell them apart by hunting for the flaws."),
  "the-suitors-of-ithaca-108-and-counting": odyssey(23, "Watch out for the quiet one. Eurymachus wants to shut off the air for 42,000 people, and you're under the station taking rooms off his supply, one wheel at a time."),
  "the-trojan-war-explained": echos(5, "A siege in miniature: you're at the bottom of 186 steps and there's a wall of shields in the way. Three shots will bring a statue down on it, and Odysseus would've liked that plan."),
  "the-ulysses-universe-reading-order": odyssey(1, "The game doesn't need the books first, so you can start it whenever you like. You're the captain, it's year ten, and somebody in the hold is humming a little flat."),
  "the-underworld-data-of-the-dead": odyssey(12, "The way into this underworld is through a kitchen. It was your mother's, and you put it back using the marks on the walls: a burn, a ring, four scratches by the door."),
  "the-void-storms-where-physics-breaks": odyssey(18, "The usual rules don't hold in here either. Lights run away when you walk towards them and follow when you leave, so you collect them by backing off."),
  "twenty-years-on-the-odyssey-master-timeline": odyssey(17, "Ten of those years fit into one corridor. You walk it seven times, turning the same wheel and signing the same log, and you see what the time does to a person."),
  "ulysses-vs-odysseus-same-hero-two-names": odyssey(2, "He's got a third name, and it's the one that gets him out of prison. You tell the warden that you're Nobody, then you keep him looking your way while Echo slips past."),
  "what-to-read-after-nolan-odyssey": odyssey(25, "Most versions stop once he's home. This one sends his son back out for three people who got left behind, each in a dream so good that you'll have to talk them out of it."),
  "who-was-homer-the-poet-behind-the-odyssey": odyssey(12, "The poets who sang this had to carry it all in their heads. You'll get a taste of that when the gate takes your journal, your map and even the words on the screen."),
  "why-i-wrote-a-space-opera-after-three-business-books": echos(22, "Three books about holding AI to account, and then this. You guard a stolen radio mast while twelve pages of evidence against the gods go out to the city that they run."),
  "why-odyssey-in-space": odyssey(5, "This is the wine-dark sea with the water taken out. A god's laid waves over empty space, no screen will show them to you, and you have to steer through by the swing of a lamp."),
  "zeus-greek-mythology-king-of-the-gods": echos(24, "This Zeus never raises his voice, and he's sure that he's being kind. You meet him in his council chamber, where he takes your goddess away and waits to see what you'll do."),
};
