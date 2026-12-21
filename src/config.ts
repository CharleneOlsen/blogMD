export const SITE = {
  website: "https://alchemistsnotes.com/",
  author: "Charlene Olsen",
  profile: "https://charleneolsen.dev/",
  desc: "Alchemist's notes is a blog about the world, art, science and everything in between.",
  title: "Alchemist's notes",
  ogImage: "astropaper-og.jpg",
  lightAndDarkMode: true,
  postPerIndex: 1000,
  postPerPage: 1000,
  scheduledPostMargin: 15 * 60 * 1000, // 15 minutes
  showArchives: true,
  showBackButton: true, // show back button in post detail
  editPost: {
    enabled: false,
    text: "Edit page",
    url: "https://github.com/CharleneOlsen/blogMD/edit/main/",
  },
  listening: "Caribbean Blue by Enya",
  reading:
    "A Therapeutic Journey: Lessons From School of Life by Alain de Botton",
  dynamicOgImage: true,
  dir: "ltr", // "rtl" | "auto"
  lang: "en", // html lang code. Set this empty and default will be "en"
  timezone: "Europe/Prague", // Default global timezone (IANA format) https://en.wikipedia.org/wiki/List_of_tz_database_time_zones
} as const;

export const NOTE_CATEGORIES = {
  reactor: {
    title: "the reactor",
    desc: "Here you can find all notes related to science, scientific research my own and of my colleagues.",
  },
  synthesizer: {
    title: "the synthesizer",
    desc: "The synthesizer is a place to deconstruct and analyze my own works, thoughts and ideas, as well as those of others. It is a place to synthesize and create new knowledge and insights.",
  },
  observatory: {
    title: "the observatory",
    desc: "The observatory room is filled with reviews, recommendations and other things I found interesting and worth sharing with the world.",
  },
} as const;

export type NoteCategory = keyof typeof NOTE_CATEGORIES;
