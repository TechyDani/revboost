// Client identities supplied by the user for the homepage, November 2026.
// Derivatives trim outer whitespace and resize while retaining original colours.
export const clients = [
  { slug: 'shifa-international', name: 'Shifa International Hospital', width: 427, height: 180 },
  { slug: 'century23', name: 'Century 23', width: 440, height: 93 },
  { slug: 'hm-diagnostics', name: 'HM Diagnostics & Clinics', width: 231, height: 180 },
  { slug: 'pro-consulting', name: 'Pro Consulting', width: 440, height: 143 },
  { slug: 'derma-care', name: 'Derma Care', width: 355, height: 102 },
  { slug: 'dental-wellness', name: 'Dental Wellness', width: 440, height: 138 },
  { slug: 'body-fit-gym', name: 'Body Fit Gym', width: 153, height: 180 },
  { slug: 'niku-adventures', name: 'Niku Adventures', width: 217, height: 180 },
  { slug: 'europe-work-visa', name: 'Europe Work Visa', width: 326, height: 180 },
  { slug: 'tezz-delivery', name: 'Tezz Delivery', width: 141, height: 180 },
].map(client => ({ ...client, src: `/media/clients/${client.slug}.webp` }));
