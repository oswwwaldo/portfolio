import { person, SITE } from "./person";

interface ProjectSchema {
  "@type": "SoftwareSourceCode" | "SoftwareApplication" | "WebSite";
  "@id": string;
  name: string;
  description: string;
  url?: string;
  programmingLanguage?: string;
  codeRepository?: string;
  sameAs?: string[];
  author: { "@id": string };
}

export const projectSchemas: ProjectSchema[] = [
  {
    "@type": "SoftwareSourceCode",
    "@id": `${SITE}/#blexplain`,
    name: "blexplain",
    description: "Human-readable explanations for Bluetooth Low Energy (BLE) data.",
    programmingLanguage: "Python",
    codeRepository: "https://github.com/oswwwaldo/blexplain",
    sameAs: ["https://pypi.org/project/blexplain/"],
    author: { "@id": person["@id"] },
  },
];