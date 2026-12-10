// All project content lives here so components stay clean.
// Image paths resolve against Vite's base URL, so they work on any host.
const img = (path) => `${import.meta.env.BASE_URL}images/projects/${path}`;

export const projects = [
  {
    id: "courtyard-house",
    title: "Courtyard House, Indiranagar",
    city: "Bengaluru",
    location: "Indiranagar, Bengaluru",
    year: 2025,
    areaSqFt: 3400,
    leadArchitect: "Aarav Menon",
    brief:
      "A narrow urban plot, closed to the street and open to the sky. Every room in the house borrows light from a central courtyard planted with a single frangipani. Walls are lime-washed brick; floors are Kota stone, cool underfoot through the summer. The street facade is deliberately quiet, a single timber door set in a plain masonry plane.",
    // Editorial grid: each card gets its own span, ratio and vertical offset.
    gridClass: "md:col-span-7",
    aspect: "aspect-[4/3]",
    images: [
      { src: img("courtyard-house/1.webp"), alt: "Courtyard House: view across the central courtyard" },
      { src: img("courtyard-house/2.webp"), alt: "Courtyard House: living room with lime-washed walls" },
      { src: img("courtyard-house/3.webp"), alt: "Courtyard House: timber door on the street facade" },
    ],
  },
  {
    id: "laterite-villa",
    title: "Laterite Villa, Assagao",
    city: "Goa",
    location: "Assagao, North Goa",
    year: 2024,
    areaSqFt: 4200,
    leadArchitect: "Aarav Menon",
    brief:
      "Cut from the same red laterite that lines the lanes of Assagao, this villa sits low under a deep, overhanging roof. Cross-ventilation replaces air conditioning in all but two rooms. A long verandah follows the monsoon light around the house, and the pool is set into the garden, not the terrace.",
    gridClass: "md:col-span-5 md:mt-28",
    aspect: "aspect-[3/4]",
    images: [
      { src: img("laterite-villa/1.webp"), alt: "Laterite Villa: exterior in red laterite stone" },
      { src: img("laterite-villa/2.webp"), alt: "Laterite Villa: shaded verandah" },
      { src: img("laterite-villa/3.webp"), alt: "Laterite Villa: pool set into the garden" },
    ],
  },
  {
    id: "salt-lane-guesthouse",
    title: "Salt Lane Guesthouse, Siolim",
    city: "Goa",
    location: "Siolim, North Goa",
    year: 2023,
    areaSqFt: 5600,
    leadArchitect: "Meera Rao",
    brief:
      "A nine-room guesthouse built around an existing mango tree and the footprint of a Portuguese-era house. Rooms open onto a shared courtyard through timber louvres. Roof tiles were salvaged from the original structure, and the lime plaster is left unpainted so it weathers with each monsoon.",
    gridClass: "md:col-span-5",
    aspect: "aspect-[3/4]",
    images: [
      { src: img("salt-lane-guesthouse/1.webp"), alt: "Salt Lane Guesthouse: courtyard around the mango tree" },
      { src: img("salt-lane-guesthouse/2.webp"), alt: "Salt Lane Guesthouse: guest room with timber louvres" },
      { src: img("salt-lane-guesthouse/3.webp"), alt: "Salt Lane Guesthouse: salvaged tile roof" },
    ],
  },
  {
    id: "brick-screen-house",
    title: "Brick Screen House, Sadashivanagar",
    city: "Bengaluru",
    location: "Sadashivanagar, Bengaluru",
    year: 2022,
    areaSqFt: 2800,
    leadArchitect: "Meera Rao",
    brief:
      "A perforated brick screen wraps the upper floor of this family home, filtering the western sun into soft, moving patterns. Behind it, bedrooms and a reading room stay cool without mechanical help. Inside, the palette is limited to brick, oak and white lime plaster.",
    gridClass: "md:col-span-7 md:mt-28",
    aspect: "aspect-[4/3]",
    images: [
      { src: img("brick-screen-house/1.webp"), alt: "Brick Screen House: perforated brick facade" },
      { src: img("brick-screen-house/2.webp"), alt: "Brick Screen House: light patterns in the reading room" },
      { src: img("brick-screen-house/3.webp"), alt: "Brick Screen House: oak staircase and lime plaster" },
    ],
  },
];

export const pressItems = [
  { year: "2025", source: "Architectural Digest India", title: "Courtyard House, Indiranagar", kind: "Feature" },
  { year: "2025", source: "IIA Karnataka Chapter", title: "Award for Residential Architecture", kind: "Award" },
  { year: "2024", source: "The Hindu Business Line", title: "Building with laterite in coastal Goa", kind: "Feature" },
  { year: "2024", source: "Dezeen", title: "Laterite Villa, Assagao", kind: "Feature" },
  { year: "2023", source: "Wallpaper*", title: "Salt Lane Guesthouse, Siolim", kind: "Feature" },
  { year: "2022", source: "Inside Outside", title: "Young Practices to Watch", kind: "Feature" },
];
