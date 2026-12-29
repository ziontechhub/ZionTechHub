export const SITE = {
  url: "https://ziontechub.com",
  name: "Zion Tech Hub",
  email: "info@ziontechub.com",
  salesEmail: "info.sales@ziontechub.com",
  phone: "+234 902 366 7623",
  whatsapp: "+234 805 509 4738",
  whatsappNumber: "2348055094738",
  community: "https://chat.whatsapp.com/Dlrzt1SyKuOHKeYInUmd1X?mode=gi_t",
  hours: "Monday to Friday, 8am to 5pm (Nigerian time)",
  updated: "2026-12-28",
  social: {
    LinkedIn: "https://www.linkedin.com/company/zion-tech-hub/",
    Instagram: "https://www.instagram.com/zion_tech_hub",
    Facebook: "https://www.facebook.com/share/1FB5PYjfkN/",
    Discord: "https://discord.com/invite/s9PpHNv8h3",
  },
  press: "https://guardian.ng/?p=2665158",
};

export const waLink = (text) =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(text)}`;

export const TEAM = [
  { name: "Ndoma Godsent", role: "Chief Executive Officer", img: "godsent" },
  { name: "Mba Olumba", role: "Chief Operations Officer", img: "olumba" },
  { name: "Afolami Timothy", role: "Chief Technical Officer", img: "timothy" },
  { name: "Annabel Uliyemi", role: "Chief Growth Officer", img: "annabel" },
  { name: "Igboekwu Emilia", role: "Chief Financial Officer", img: "emilia" },
  { name: "John Eze", role: "Associate, Operations and Training", img: "john" },
  { name: "Samuel Sowah", role: "Associate, Research Strategy and Intelligence", img: "samuel" },
  { name: "Muuezah Bello", role: "Social Media Manager", img: "muuezah" },
  { name: "Friday Love", role: "Digital Marketing Associate", img: "love" },
];
