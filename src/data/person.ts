interface Thing {
  "@type": string;
  name: string;
  url?: string;
}

interface Mention {
  "@type": "WebPage" | "NewsArticle";
  name: string;
  url: string;
}

interface Person {
  "@type": "Person";
  "@id": string;
  name: string;
  givenName: string;
  additionalName: string;
  familyName: string;
  alternateName: string[];
  url: string;
  image: string;
  email: string;
  jobTitle: string[];
  description: string;
  award: string[];
  memberOf: Thing[];
  alumniOf: Thing[];
  affiliation: Thing[];
  homeLocation: Thing;
  knowsLanguage: string[];
  knowsAbout: string[];
  subjectOf: Mention[];
  sameAs: string[];
}

export const SITE: string = "https://oswwwaldo.com";

export const person: Person = {
  "@type": "Person",
  "@id": `${SITE}/#person`,
  name: "Oswaldo De Los Santos",
  givenName: "Oswaldo",
  additionalName: "Fabrizio Ascencio",
  familyName: "De Los Santos",
  alternateName: [
    "Oswaldo Fabrizio De Los Santos Ascencio",
    "Oswaldo Fabrizio Ascencio De Los Santos",
    "oswwwaldo",
    "byoswwwaldo",
    "ofdelossantosa",
    "ofdlsa",
  ],
  url: `${SITE}/`,
  image: `${SITE}/oswaldo.png`,
  email: "hi@oswwwaldo.com",
  jobTitle: ["Software Engineer", "Director of Design", "Technical Lead"],
  description:
    "Software engineer in New York City interested in cloud infrastructure, edge computing and backend systems.",
  award: [
    "Microsoft Cybersecurity Scholarship",
    "2nd Place, Fall 2024 AI Innovation Challenge (BMCC)",
  ],
  alumniOf: [
    { "@type": "Organization", name: "Cognizant" },
    { "@type": "Organization", name: "BumbleBear Games" },
  ],
  memberOf: [
    { "@type": "Organization", name: "Nunchi Health", url: "https://www.nunchihealth.org/" },
    { "@type": "Organization", name: "CodePath", url: "https://www.codepath.org/" },
    { "@type": "Organization", name: "ColorStack", url: "https://www.colorstack.org/" },
    { "@type": "Organization", name: "All Tech Is Human", url: "https://alltechishuman.org/" },
  ],
  affiliation: [
    { "@type": "EducationalOrganization", name: "The Marcy Lab School", url: "https://www.marcylabschool.org/" },
    { "@type": "CollegeOrUniversity", name: "Borough of Manhattan Community College", url: "https://www.bmcc.cuny.edu/" },
  ],
  homeLocation: { "@type": "City", name: "New York City" },
  knowsLanguage: ["en", "es", "fr"],
  knowsAbout: [
    "Backend systems",
    "Cloud infrastructure",
    "Edge computing",
    "Computer networking",
    "Systems design",
    "Software design",
    "Web performance",
  ],
  subjectOf: [
    {
      "@type": "WebPage",
      name: "Our Team — Nunchi Health",
      url: "https://www.nunchihealth.org/our-team",
    },
    {
      "@type": "WebPage",
      name: "Volunteer with Us — Nunchi Health",
      url: "https://www.nunchihealth.org/volunteer",
    },
    {
      "@type": "WebPage",
      name: "Fall 2024 AI Innovation Challenge: Winners",
      url: "https://challenge.aitechhub.tech/web/previous_winners/index.php?challenge_id=4",
    },
    {
      "@type": "NewsArticle",
      name: "From Ideas to AI Solutions: CUNY Innovation Challenge Returns to BMCC",
      url: "https://www.bmcc.cuny.edu/news/from-ideas-to-ai-solutions-cuny-innovation-challenge-returns-to-bmcc/",
    },
    {
      "@type": "WebPage",
      name: "CUNY AI Innovation Challenge 2026",
      url: "https://challenge.aitechhub.tech/web/previous_winners/index.php?challenge_id=6",
    },
    {
      "@type": "WebPage",
      name: "BMCC Computer Programming Club: About",
      url: "https://sites.google.com/view/bmcccpc/about",
    },
  ],
  sameAs: [
    "https://github.com/oswwwaldo",
    "https://www.linkedin.com/in/oswwwaldo/",
    "https://dev.to/oswwwaldo",
    "https://medium.com/@oswwwaldo",
    "https://hashnode.com/@oswwwaldo",
    "https://substack.com/@oswwwaldo",
    "https://www.youtube.com/@oswwwaldo",
    "https://x.com/byoswwwaldo",
    "https://www.instagram.com/byoswwwaldo/",
    "https://www.tiktok.com/@byoswwwaldo",
    "https://www.pinterest.com/byoswwwaldo/",
    "https://pypi.org/user/ofdelossantosa/",
    "https://gravatar.com/inventive4cb1c49edf",
    "https://theorg.com/org/nunchi-health/person/oswaldo-de-los-santos",
  ],
};