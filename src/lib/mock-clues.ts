import type { Clue, FinaleData, GameStatus, SecretPage, UnlockResponse } from "./clue-types";

export const TOTAL_CLUES = 10;

export const MOCK_STATUS: GameStatus = {
  active: true,
  totalClues: TOTAL_CLUES,
  message: "The hunt is live.",
};

export const MOCK_CLUES: Record<number, Clue> = {
  1: {
    id: 1,
    title: "GO TOUCH GRASS",
    riddle:
      "Giants stand where silence grows, while circles rest where no rain flows. Follow the path the branches keep, but do not trust what stands the deepest. Between the climb and shaded ground,the hidden signal waits unbound.",
    location_hint: "It's so easy, u guys dun need a hint for this one :P",
    flavor_text: "// tranmission dun give u fk about this clue",
    media_type: "image",
    media_url: "/images/clue-1-grass-layout.svg",
    passcode: "REMISTHEIMP"
  },
  2: {
    
    id: 2,
    title: "yrerbiL",
    riddle: `The tower curves yet never breaks,
              guarding thoughts no silence shakes.
              Among the shelves where systems sleep,
              two fractured marks are hidden deep.

              One rests beside forgotten magic,
              where ancient knowledge turns cryptic.
              The other waits where coded minds
              stack their worlds in ordered lines.

              Alone, they mean almost nothing.
              Together, they reveal the path upward.`,
    location_hint: `DB-L6-6.3-P-CB21. The name is a clue, but not the only one.
                   VAV-CB02-06-14`,
    flavor_text: "// 404 — the library breathes",
    media_type: "text",
    passcode: "LIBRARY"
  },
  3: {
    id: 3,
    title: "THE FORGOTTEN VALLEY",
    riddle:
      `Between two giants sleeps a wound unseen,
      where light falls thin and echoes intervene.
      One tower teaches numbers to rise,
      the other bends truth through mirrored skies.

      Yet neither guards what you now seek.
      Descend where forgotten pathways breathe,
      where footsteps vanish underneath.

      The valley was never built to be found —
      only crossed by those who look down.

      Search where the city hides its pause,
      between concrete veins and silent walls.

      There, beneath the space both towers ignore,
      the next truth waits beneath the floor.`,
    location_hint: `Not every path belongs to a building.
                    Some places exist only between them..`,
    flavor_text: "// observed: yes — flagged: no",
    media_type: "text",
    passcode: "QUIET"
  },
  4: {
    id: 4,
    title: "THE FALSE FRONT",
    riddle: `The walls scream louder than the people here,
              layered with promises, events, and forgotten names. 

              Signals hide beside other signals,
              drowning safely inside the noise.
 
              Many will search what stands alone.
              Few will question what hides among copies.`,
    location_hint: `Blame this on DUY, He's know what he's doing. B1` ,
    flavor_text: "// Macdonald's, but not really",
    media_type: "text",
    passcode: "SNACK"
  },
  5: {
    id: 5,
    title: "WHERE THE BUS SLEEPS",
    riddle: "An empty bench facing the wrong direction. Underneath, taped to the wood, a folded square.",
    location_hint: "Wait for the silence between arrivals.",
    flavor_text: "// timetable corrupted",
    media_type: "text",
    passcode: "BUS"
  },
  6: {
    id: 6,
    title: "ROOM OF ECHOES",
    riddle: "Stand in the middle. Speak a single word. The walls will answer with another.",
    location_hint: "Acoustics building. Studio 2. The door is rarely closed.",
    flavor_text: "// resonance: 432 Hz",
    media_type: "text",
    passcode: "ECHO"
  },
  7: {
    id: 7,
    title: "GARDEN OF FORGOTTEN NAMES",
    riddle: "Find the bench with no plaque. That is the one to read.",
    location_hint: "Bring nothing. Leave nothing. The grass remembers your weight.",
    flavor_text: "// botanical archive: redacted",
    media_type: "text",
    passcode: "GARDEN"
  },
  8: {
    id: 8,
    title: "THE LONG HALL",
    riddle: "Count the doors. Open the one that wasn't there yesterday.",
    location_hint: "Trust the draft, not the signs.",
    flavor_text: "// architectural anomaly detected",
    media_type: "text",
    passcode: "LONG"
  },
  9: {
    id: 9,
    title: "STAIRS WITHOUT NUMBERS",
    riddle: "Descend until the air grows colder than your hands. Stop at the landing that hums.",
    location_hint: "Maintenance level. You shouldn't be here. That's the point.",
    flavor_text: "// breach: tolerated",
    media_type: "text",
    passcode: "STAIRS"
  },
  10: {
    id: 10,
    title: "THERE'S AN IMPOSTER AMONG U!",
    riddle: `Every 10 mintues, one of U will die and cannot use their ghost vote,
        Pick the right one to get to the final clues
        Information already provided at the beginning and during the HUNT!!`,
    location_hint: "1 IMP, 1 Scarlet Women",
    flavor_text: "// COME BACK TO THE SPACE!! I told u this game is about memory. Not just finding clues, but remembering them. ",
    media_type: "text",
    passcode: "SIGNAL"
  },
  11: {
    id: 11,
    title: "ONE PIECE",
    riddle: `10 clues, only 4 clues are real that unlock this clue,

            Two numbers dividied, yet never apart,
            One watches. One Follows`,
    location_hint: "I told u this game is about memory. Not just finding clues, but remembering them.",
    flavor_text: "// Earlier clues were never fully solved. It's a plus code ",
    media_type: "text",
    passcode: "3469"
  },
  
};

export const MOCK_FINALE: FinaleData = {
  ending_title: "YOU FOUND IT.",
  ending_message:
    "You were never lost. You were always being guided here. The signal was you all along.",
  secret_lore:
    "Years ago, in this same building, a group of students built a quiet machine that listened. They called it HUNTING TIME. It has been waiting for someone curious enough to follow its breadcrumbs back to the source. That someone, tonight, is you.",
  stats: {
    clues_completed: 10,
    hints_used: 0,
    duration_minutes: 0,
  },
};

export const MOCK_UNLOCK = (id: number): UnlockResponse => ({
  success: true,
  next_clue_id: id >= TOTAL_CLUES ? "final" : id + 1,
});

export const MOCK_SECRET = (code: string): SecretPage => ({
  valid: true,
  achievement_name: `OBSERVER · ${code.toUpperCase()}`,
  secret_fragment: "The third letter of the last word leads home.",
});
