export const CONTACT_EMAIL = "sumitgupta187@gmail.com";
export const CONTACT_PHONE = "+91-9752108490";
export const CONTACT_LINKEDIN = "https://www.linkedin.com/in/developwithsumit";
export const CONTACT_GITHUB = "https://github.com/SumitGupta9752";

export function getMailtoHref(subject: string, body?: string) {
  const params = new URLSearchParams();
  params.set("subject", subject);
  if (body) params.set("body", body);
  return `mailto:${CONTACT_EMAIL}?${params.toString()}`;
}

export function getProfessionalContactHref() {
  return getMailtoHref(
    "Hello Sumit — Collaboration / Opportunity",
    [
      "Hi Sumit,",
      "",
      "I came across your portfolio and wanted to connect regarding a potential opportunity or collaboration.",
      "",
      "Best regards,",
      "[Your Name]",
    ].join("\n"),
  );
}

export function openContactMail() {
  if (typeof window === "undefined") return;
  // Open Gmail compose in a new tab
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&to=${CONTACT_EMAIL}&subject=Hello%20Sumit%20%E2%80%94%20Collaboration%20%2F%20Opportunity`;
  window.open(gmailComposeUrl, "_blank", "noopener,noreferrer");
  // Fallback: also set mailto as backup for email clients
  setTimeout(() => {
    window.location.href = getProfessionalContactHref();
  }, 100);
}
