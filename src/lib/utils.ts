import { SITE_CONFIG } from "@/data/sponsorship";

export function cn(...classes: Array<string | undefined | null | false>): string {
  return classes.filter(Boolean).join(" ");
}

export function buildSponsorshipMailto(packageName?: string): string {
  const subject = "Sponsorship Enquiry – GDG SOIT RGPV";
  const bodyLines = [
    "Hello GDG on Campus – SOIT RGPV Team,",
    "",
    "I would like to explore a sponsorship opportunity for your upcoming event.",
    "",
    `Event: ${SITE_CONFIG.eventName}`,
    `Event Date: ${SITE_CONFIG.eventDate}`,
    `Venue: ${SITE_CONFIG.venue}`,
    `Package of Interest: ${packageName ?? "General Sponsorship / Partnership"}`,
    "",
    "Organization Name: ",
    "Contact Person: ",
    "Phone Number: ",
    "",
    "Best regards,",
  ];

  const params = new URLSearchParams({
    subject,
    body: bodyLines.join("\n"),
  });

  // URLSearchParams encodes spaces as '+', replace with '%20' for better mail client compatibility
  return `mailto:${SITE_CONFIG.organizerEmail}?${params.toString().replace(/\+/g, "%20")}`;
}
