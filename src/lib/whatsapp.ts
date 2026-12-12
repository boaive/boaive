import { site } from "@/content/site";
import type { Project } from "@/data/types";

export type NeedTopic = "ai" | "automation" | "software" | "cloud" | "data" | "digital" | "marketing" | "idea";

/** Options for the contact composer ("What do you need?"): the service groups, plus an open door. */
export const needTopics: { id: NeedTopic; label: string; phrase: string }[] = [
  { id: "ai", label: "AI & Agentic Systems", phrase: "AI assistants or agentic systems" },
  { id: "automation", label: "Intelligent Automation", phrase: "automating part of our work" },
  { id: "software", label: "Custom Software Development", phrase: "custom software or a business platform" },
  { id: "cloud", label: "Cloud & DevOps", phrase: "cloud and DevOps engineering" },
  { id: "data", label: "Data & Analytics", phrase: "data and analytics" },
  { id: "digital", label: "Websites & Digital Experiences", phrase: "a website, web app or mobile app" },
  { id: "marketing", label: "Creative & Digital Marketing", phrase: "digital marketing and campaigns" },
  { id: "idea", label: "I'm exploring an idea", phrase: "" },
];

export function whatsappHref(message: string): string {
  return `https://wa.me/${site.contact.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

/** Default message used by the persistent "Discuss a project" button. */
export function introMessage(): string {
  return "Hi Boaive, I found you through your website and I'd like to talk about a project.";
}

export function topicMessage(topic: NeedTopic, brief = ""): string {
  const need = needTopics.find((t) => t.id === topic);
  const text = brief.trim();
  if (!need || !need.phrase) {
    const base =
      "Hi Boaive, I found you through your website. I'm exploring an idea (or a problem) and I'm not sure yet what needs to be built.";
    return text ? `${base} What I'm trying to improve: ${text}` : base;
  }
  const base = `Hi Boaive, I found you through your website. I'm looking for help with ${need.phrase}.`;
  return text ? `${base} What I'm trying to improve: ${text}` : `${base} A bit of context about my business:`;
}

export function similarProjectMessage(project: Pick<Project, "title">): string {
  return `Hi Boaive, I saw ${project.title} on your website and I'd like to build something similar for my business.`;
}

/**
 * The follow-up Boaive sends a prospective client along with their quotation and proposal.
 * Text only: nothing on the site sends it, and attachments are added by whoever does.
 * The asterisks are WhatsApp bold.
 */
export function quotationMessage(clientName = "Rhaj Integrated Services"): string {
  return `Hello Sir,

Warm greetings from *Boaive!*

Thank you for taking the time to discuss your requirements with us.

We've attached the website development quotation and an initial digital marketing proposal for *${clientName}*.

The digital marketing plan is a preliminary draft, and we can discuss and finalise the approach based on your requirements.

You can explore more about us and our work here:

*Our Website:* https://boaive.com

*Some of Our Top Works:*
• https://shapio3d.com
• https://rtarium.com
• https://veedo.space

We'd be happy to connect and discuss things further, either in person or virtually, at your convenience.

Looking forward to working together!

*Team Boaive*`;
}
