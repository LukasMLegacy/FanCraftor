export type CreatorCard = {
  initials: string;
  nickname: string;
  name: string;
  likes: string;
  photos: number;
  videos: number;
  subs: number;
  imageSrc: string;
  freeTrial?: boolean;
  verified?: boolean;
};

const PUBLIC_PROFILE_IMAGES = [
  "/profil1.jpeg",
  "/profil2.jpeg",
  "/profil3.jpeg",
  "/profil4.png",
  "/profil5.jpeg",
  "/profil6.png",
  "/profil6.webp",
  "/profil7.jpeg",
  "/profil8.webp",
  "/profil10.png",
] as const;

function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleWithSeed<T>(items: readonly T[], seed: number): T[] {
  const arr = [...items];
  const rnd = mulberry32(seed);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [arr[i], arr[j]] = [arr[j]!, arr[i]!];
  }
  return arr;
}

const creatorsData: Omit<CreatorCard, "imageSrc">[] = [
  {
    initials: "BS",
    nickname: "yourbella28",
    name: "Bella Sin",
    likes: "8,271",
    photos: 28,
    videos: 4,
    subs: 323,
    freeTrial: true,
    verified: true,
  },
  {
    initials: "LS",
    nickname: "lanascolaro",
    name: "Lana Scolaro",
    likes: "4,179",
    photos: 18,
    videos: 9,
    subs: 328,
    verified: true,
  },
  {
    initials: "BA",
    nickname: "fitbryceadams",
    name: "BRYCE ADAMS",
    likes: "61,832",
    photos: 505,
    videos: 91,
    subs: 812,
    verified: true,
  },
  {
    initials: "LV",
    nickname: "lyssandravoss",
    name: "Lyssandra Voss",
    likes: "1,572",
    photos: 5,
    videos: 1,
    subs: 35,
    freeTrial: true,
    verified: true,
  },
  {
    initials: "SN",
    nickname: "sashanoiir",
    name: "Sasha Noir",
    likes: "13,982",
    photos: 23,
    videos: 11,
    subs: 583,
    freeTrial: true,
    verified: true,
  },
  {
    initials: "SR",
    nickname: "siennarae8",
    name: "Sienna Rae",
    likes: "9,271",
    photos: 26,
    videos: 7,
    subs: 371,
    freeTrial: true,
    verified: true,
  },
  {
    initials: "NN",
    nickname: "nyxa.noire",
    name: "Nyxa Noire",
    likes: "1,891",
    photos: 102,
    videos: 21,
    subs: 311,
    freeTrial: true,
    verified: true,
  },
  {
    initials: "TS",
    nickname: "babytiff1",
    name: "Tiffany Stanley",
    likes: "17,281",
    photos: 48,
    videos: 7,
    subs: 891,
    verified: false,
  },
  {
    initials: "H",
    nickname: "har",
    name: "HARLEY",
    likes: "893",
    photos: 57,
    videos: 4,
    subs: 198,
    verified: true,
  },
  {
    initials: "C",
    nickname: "caroplanchart",
    name: "Caroplanchart",
    likes: "12",
    photos: 27,
    videos: 4,
    subs: 38,
    verified: true,
  },
];

const shuffledProfileImages = shuffleWithSeed(PUBLIC_PROFILE_IMAGES, 0xf00dace);

export const creators: CreatorCard[] = creatorsData.map((c, i) => ({
  ...c,
  imageSrc: shuffledProfileImages[i % shuffledProfileImages.length]!,
}));

export const countries = [
  { iso: "us", name: "United States" },
  { iso: "gb", name: "United Kingdom" },
  { iso: "ca", name: "Canada" },
  { iso: "au", name: "Australia" },
  { iso: "nz", name: "New Zealand" },
  { iso: "se", name: "Sweden" },
  { iso: "de", name: "Germany" },
  { iso: "es", name: "Spain" },
  { iso: "co", name: "Colombia" },
  { iso: "br", name: "Brazil" },
] as const;

export const FLAG_CDN = (iso: string) =>
  `https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.4.3/flags/1x1/${iso}.svg`;

export const AGE_GATE_MESSAGE =
  "You are about to enter a page intended for adults (18+). Do you want to proceed?";

export const EXIT_URL = "https://fanscraftor.com/";
