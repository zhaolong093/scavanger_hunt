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
    title: "FIRST BREATH",
    riddle:
      "Where the day begins with steam and whispered names on paper cups, find the third tile from the door.",
    location_hint: "They say those who look up never find what's below.",
    flavor_text: "// transmission origin: unknown // signal stable",
    media_type: "text",
  },
  2: {
    id: 2,
    title: "PAPER GHOSTS",
    riddle:
      "Between two thousand silent voices, a number repeats on every floor. Find the one that does not belong.",
    location_hint: "Spines remember. Pages forget. Look for the misshelved.",
    flavor_text: "// 04:13 — the library breathes",
    media_type: "text",
  },
  3: {
    id: 3,
    title: "THE QUIET CORNER",
    riddle:
      "Sit where the architect forgot a window. Count the bricks above your head. The answer is older than you.",
    location_hint: "South wing. Stairwell B. Don't take the elevator.",
    flavor_text: "// observed: yes — flagged: no",
    media_type: "text",
  },
  4: {
    id: 4,
    title: "VENDING MACHINE PSALMS",
    riddle: "The machine that takes more than it gives. Press the slot that costs nothing.",
    location_hint: "Coins are a distraction. The button knows.",
    flavor_text: "// snack protocol engaged",
    media_type: "text",
  },
  5: {
    id: 5,
    title: "WHERE THE BUS SLEEPS",
    riddle: "An empty bench facing the wrong direction. Underneath, taped to the wood, a folded square.",
    location_hint: "Wait for the silence between arrivals.",
    flavor_text: "// timetable corrupted",
    media_type: "text",
  },
  6: {
    id: 6,
    title: "ROOM OF ECHOES",
    riddle: "Stand in the middle. Speak a single word. The walls will answer with another.",
    location_hint: "Acoustics building. Studio 2. The door is rarely closed.",
    flavor_text: "// resonance: 432 Hz",
    media_type: "text",
  },
  7: {
    id: 7,
    title: "GARDEN OF FORGOTTEN NAMES",
    riddle: "Find the bench with no plaque. That is the one to read.",
    location_hint: "Bring nothing. Leave nothing. The grass remembers your weight.",
    flavor_text: "// botanical archive: redacted",
    media_type: "text",
  },
  8: {
    id: 8,
    title: "THE LONG HALL",
    riddle: "Count the doors. Open the one that wasn't there yesterday.",
    location_hint: "Trust the draft, not the signs.",
    flavor_text: "// architectural anomaly detected",
    media_type: "text",
  },
  9: {
    id: 9,
    title: "STAIRS WITHOUT NUMBERS",
    riddle: "Descend until the air grows colder than your hands. Stop at the landing that hums.",
    location_hint: "Maintenance level. You shouldn't be here. That's the point.",
    flavor_text: "// breach: tolerated",
    media_type: "text",
  },
  10: {
    id: 10,
    title: "THE LAST KNOWN SIGNAL",
    riddle:
      "Where everything started, look again. The first place you stood. Something has changed since you left.",
    location_hint: "Return to the beginning. You'll know it when you see it.",
    flavor_text: "// final fragment loaded",
    media_type: "text",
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
