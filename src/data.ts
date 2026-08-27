export type Call = "go" | "modify" | "stay";
export type Feel = "chill" | "flow" | "chunk";
export type Wet = "dry" | "some" | "soup";

export type Report = { who: string; when: string; text: string };

export type Trail = {
  id: string;
  name: string;
  network: string;
  driveMin: number;
  minutes: number;
  km: number;
  difficulty: string;
  feel: Feel;
  wet: Wet;
  parking: string;
  lat: number;
  lng: number;
  why: string;
  modify?: string;
  soil: string;
  crowd: string;
  daylight: string;
  closed?: string;
  reports: Report[];
};

export const TRAILS: Trail[] = [
  {
    id: "fromme",
    name: "Seventh Secret → Expresso",
    network: "Mt Fromme",
    driveMin: 22,
    minutes: 95,
    km: 8.4,
    difficulty: "Blue / black",
    feel: "flow",
    wet: "dry",
    parking: "Mountain Highway overflow",
    lat: 49.3358,
    lng: -123.0384,
    why: "Dry enough to be fast, short enough to beat sunset, storm still a rumour.",
    soil: "Tacky, not dusty",
    crowd: "After-work pulse at 6:15, then it thins",
    daylight: "Two full laps if you leave by 6:20",
    reports: [
      { who: "Jen K", when: "2h ago", text: "Secret is grippy. One slick root on the left before the wooden roller." },
      { who: "Trail crew", when: "today", text: "Lower Expresso cleared. Bridge is in." },
    ],
  },
  {
    id: "seymour",
    name: "Good Sir Martin loop",
    network: "Mt Seymour",
    driveMin: 28,
    minutes: 140,
    km: 11.2,
    difficulty: "Black",
    feel: "chunk",
    wet: "some",
    parking: "Old Buck / Mystery lot",
    lat: 49.3655,
    lng: -122.9482,
    why: "North-facing roots are still wet. Upper is a brake-pad tax.",
    modify: "Skip the alpine. Ride lower Cabin Fever and be in the lot by 7:40.",
    soil: "Damp in the trees, dry on the fire road",
    crowd: "Quiet — most people bailed for Fromme",
    daylight: "Full loop eats the light. Lower-only fits.",
    reports: [
      { who: "Chris O", when: "5h ago", text: "GSM greasy on the off-cambers. Walked two rolls I usually send." },
    ],
  },
  {
    id: "squamish",
    name: "Half Nelson + Angry Midget",
    network: "Alice Lake / Squamish",
    driveMin: 55,
    minutes: 180,
    km: 14.6,
    difficulty: "Blue",
    feel: "flow",
    wet: "dry",
    parking: "Alice Lake day lot",
    lat: 49.7806,
    lng: -123.122,
    why: "Best dirt of the bunch, but the drive eats the evening.",
    modify: "Save it for Saturday. Tonight you would climb in the dark.",
    soil: "Hero, almost dusty on the berms",
    crowd: "Weekend-busy already starting",
    daylight: "Need a 4pm leave. You don't have that.",
    reports: [
      { who: "Priya", when: "yesterday", text: "Half Nelson is a carnival. Angry Midget still has the new wood." },
    ],
  },
  {
    id: "cypress",
    name: "Browne → Roaches Run",
    network: "Cypress",
    driveMin: 26,
    minutes: 120,
    km: 9.1,
    difficulty: "Black",
    feel: "chunk",
    wet: "soup",
    parking: "Cypress Falls parking",
    lat: 49.3568,
    lng: -123.2044,
    why: "Still holding last week's rain. Closure on the upper connector.",
    closed: "Upper connector closed for machine work until Friday 6pm.",
    soil: "Soup in the fall-line, ruts opening",
    crowd: "Empty for a reason",
    daylight: "Irrelevant — you would be walking",
    reports: [
      { who: "NSMBA", when: "this morning", text: "Please stay off upper Browne until the machine is out." },
    ],
  },
  {
    id: "whistler",
    name: "Bike park — A-line lap",
    network: "Whistler",
    driveMin: 85,
    minutes: 240,
    km: 5.2,
    difficulty: "Black",
    feel: "flow",
    wet: "dry",
    parking: "Creekside / Village day lots",
    lat: 50.113,
    lng: -122.9544,
    why: "Lifts still spinning, but this is a Saturday move, not an after-work one.",
    soil: "Groomed, fast",
    crowd: "Tourist peak",
    daylight: "You'd arrive for last upload, maybe.",
    reports: [
      { who: "Park ops", when: "today", text: "Last upload 7:00. A-line open, Garbanzo wind hold possible." },
    ],
  },
  {
    id: "lady",
    name: "Lady M + Bobsled",
    network: "Mt Fromme",
    driveMin: 22,
    minutes: 70,
    km: 5.8,
    difficulty: "Green / blue",
    feel: "chill",
    wet: "dry",
    parking: "Mountain Highway overflow",
    lat: 49.3372,
    lng: -123.0398,
    why: "If you only have an hour: same parking as Secret, less commitment, still a grin.",
    soil: "Tacky",
    crowd: "Kids and after-work cruisers",
    daylight: "One lap with time for a beer",
    reports: [
      { who: "Sam", when: "1h ago", text: "Bobsled is dry. A few new riders walking the first drop — be cool." },
    ],
  },
];

export function mapsUrl(t: Trail) {
  return `https://www.google.com/maps/dir/?api=1&destination=${t.lat},${t.lng}&travelmode=driving`;
}
