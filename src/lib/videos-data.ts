export type VideoEntry = {
  youtubeId: string;
  title: string;
  description: string;
  titleEs?: string; // Spanish title and description for /es/videos (the videos themselves are in English)
  descriptionEs?: string;
  category: "history" | "buyers-guide" | "market";
};

// Pull the youtubeId from the video URL: youtube.com/watch?v=THIS_PART
// Update this list whenever you post something new. No rebuild logic needed,
// it's just data — Vercel redeploys on push.
export const videos: VideoEntry[] = [
  {
    youtubeId: "EM9gLYdrhzw",
    title: "Should You Wait for Mortgage Rates to Drop? Buy Now vs. Wait (The Real Math)",
    description: "What waiting for lower rates can cost you, with an $850,000 example of buying now versus waiting two years.",
    titleEs: "¿Debe esperar a que bajen las tasas? Comprar ahora o esperar (los números reales)",
    descriptionEs:
      "Lo que le puede costar esperar a que bajen las tasas, con un ejemplo de $850,000: comprar ahora o esperar dos años.",
    category: "market",
  },
  {
    youtubeId: "eaeOZNArF-c",
    title: "The Origins of Carmel-by-the-Sea's Fairy-Tale Cottages",
    description:
      "Where the storybook look actually came from, and why it's protected by code today.",
    titleEs: "El origen de las cabañas de cuento de Carmel-by-the-Sea",
    descriptionEs:
      "De dónde salió de verdad ese estilo de cuento, y por qué hoy lo protegen las reglas de construcción.",
    category: "history",
  },
  {
    youtubeId: "eMgMEWLS_yk",
    title: "How the Arts Built Carmel-by-the-Sea",
    description: "The arts colony roots that shaped the town before real estate did.",
    titleEs: "Cómo las artes construyeron Carmel-by-the-Sea",
    descriptionEs: "Las raíces de colonia de artistas que formaron el pueblo antes que los bienes raíces.",
    category: "history",
  },
];
