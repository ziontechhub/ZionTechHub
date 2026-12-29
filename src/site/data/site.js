export const SITE = {
  url: "https://ziontechub.com",
  name: "Zion Tech Hub",
  email: "info@ziontechub.com",
  salesEmail: "godsent@ziontechub.com",
  phone: "+234 805 509 4738",
  whatsappNumber: "2348055094738",
  community: "https://chat.whatsapp.com/Dlrzt1SyKuOHKeYInUmd1X?mode=gi_t",
  hours: "Monday to Saturday, 9am to 5pm (Nigerian time)",
  updated: "2026-12-28",
  social: {
    LinkedIn: "https://www.linkedin.com/company/zion-tech-hub/",
    Instagram: "https://www.instagram.com/zion_tech_hub",
    Facebook: "https://www.facebook.com/share/1FB5PYjfkN/",
    Discord: "https://discord.com/invite/s9PpHNv8h3",
  },
  // Rating shown on the homepage. Check it against the Google profile when new reviews come in.
  google: { rating: "4.9", url: "https://www.google.com/maps?cid=15259496106025204433" },
  press: "https://guardian.ng/?p=2665158",
};

export const waLink = (text) =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(text)}`;

export const FOUNDER = { name: "Godsent Ndoma", role: "Founder", linkedin: "https://www.linkedin.com/in/godsent-ndoma-7b919322b/" };
export const TEAM = [
  { name: FOUNDER.name, role: FOUNDER.role, img: "founder", linkedin: FOUNDER.linkedin },
  { name: "Samuel Sowah", role: "Associate, Research Strategy and Intelligence", img: "team-samuel" },
];
