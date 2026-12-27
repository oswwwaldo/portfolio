import { person } from "./person";

interface ExternalArticle {
  "@type": "Article";
  headline: string;
  url: string;
  datePublished: string;
  author: { "@id": string };
}

export const externalArticles: ExternalArticle[] = [
  {
    "@type": "Article",
    headline: "I found a bug in LinkedIn's 'Seems like AI Slop' button and fixed it.",
    url: "https://dev.to/oswwwaldo/i-found-a-bug-in-linkedins-seems-like-ai-slop-button-and-fixed-it-4m82",
    datePublished: "2026-12-23",
    author: { "@id": person["@id"] },
  },
];