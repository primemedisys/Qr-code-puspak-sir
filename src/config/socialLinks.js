// ============================================================
// All social media links live here. Edit this file only.
// ============================================================

// WhatsApp: digits only, with country code, no "+" or spaces.
// Example (India): '919876543210'. Leave as-is until you have the number.
export const WHATSAPP_NUMBER = '917873366631'

// Optional pre-filled message when someone taps the WhatsApp button.
export const WHATSAPP_MESSAGE = 'Hello Dr. Puspak Samal, I found you via your QR code.'

export const isWhatsAppConfigured = /^\d{8,15}$/.test(WHATSAPP_NUMBER)

const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`

// Google review link. Best: paste your "Write a review" link from Google Business Profile
// (Get more reviews -> Share review form, e.g. https://g.page/r/XXXX/review).
// Until then it falls back to a Google search for the clinic's reviews.
export const GOOGLE_REVIEW_URL = ''
const googleReviewUrl =
  GOOGLE_REVIEW_URL ||
  `https://www.google.com/search?q=${encodeURIComponent('Ortho Spine Care Dr Puspak Samal reviews')}`

// `id` selects the icon and colours in SocialButton.jsx.
export const socialLinks = [
  {
    id: "instagram",
    label: "Instagram",
    handle: "@dr_pushpak_samal",
    url: "https://www.instagram.com/dr_pushpak_samal?exln=ZTVvbnhpMjFpNnUy",
  },
  {
    id: "facebook",
    label: "Facebook",
    handle: "Follow our page",
    url: "https://www.facebook.com/share/1ET6GXMDGM/",
  },
  {
    id: "youtube",
    label: "YouTube",
    handle: "Watch our videos",
    url: "https://www.youtube.com/@Prof.Dr.PuspakSamalorthospinec",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    handle: "Chat with the clinic",
    url: whatsappUrl,
  },
  {
    id: "x",
    label: "X (Twitter)",
    handle: "@DrPuspaksamal",
    url: "https://x.com/DrPuspaksamal",
  },
  {
    id: "google",
    label: "Google Review",
    handle: "Rate & review our clinic",
    url: googleReviewUrl,
  },
];
