import { siteConfig } from "@/lib/site";
import { LEAD_INTENTS, LEAD_TIMELINES } from "@/lib/validation";
import type { LeadForm } from "@/types";

/**
 * Where no server can receive the consultation form (the static GitHub Pages
 * build), the visitor sends it themselves: the form writes the message and
 * opens it in their own Messages or Mail app, addressed to the broker.
 * Nothing is stored or passed through anyone else on the way.
 */

export interface LeadHandoff {
  /** The message as the visitor will see it before sending. */
  text: string;
  /** Opens the phone's messaging app with the message written. */
  smsHref: string;
  /** Opens the mail app with the message written. */
  mailHref: string;
}

export function buildLeadHandoff(lead: LeadForm, listingAddress?: string): LeadHandoff {
  const { broker, contact, name } = siteConfig;
  const intent = LEAD_INTENTS.find((option) => option.value === lead.intent)?.label ?? lead.intent;
  const timeline =
    LEAD_TIMELINES.find((option) => option.value === lead.timeline)?.label ?? lead.timeline;

  const text = [
    `Hello ${broker.name.split(" ")[0]}, this is ${lead.fullName}. I found you on the ${name} website.`,
    `I would like to: ${intent.toLowerCase()}. Timing: ${timeline.toLowerCase()}.`,
    listingAddress && `I am asking about ${listingAddress}.`,
    lead.message,
    [`Email: ${lead.email}`, lead.phone && `Phone: ${lead.phone}`].filter(Boolean).join("\n"),
  ]
    .filter(Boolean)
    .join("\n\n");

  const body = encodeURIComponent(text);
  const subject = encodeURIComponent(`Website consultation request from ${lead.fullName}`);

  return {
    text,
    // `?&body=` is the one spelling both iOS and Android accept.
    smsHref: `${broker.smsHref}?&body=${body}`,
    mailHref: `mailto:${contact.email}?subject=${subject}&body=${body}`,
  };
}
