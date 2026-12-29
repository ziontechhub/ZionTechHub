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

// Company facts confirmed by the founder on 29 December 2026.
export const COMPANY = {
  legalName: "Zion Tech Hub Limited",
  rc: "RC\u00a07669041",
  registered: "9 July 2024",
  started: "2023",
  refund: "Try the program for two weeks. If you're not satisfied, tell us by the end of week two and we'll refund 100% of your fee.",
};
export const NEWS = [
  ["The Guardian Nigeria", "Our national data analytics hackathon", SITE.press],
  ["THISDAY", "Our research team's plan for an AI tool that assesses heart disease risk", "https://www.thisdaylive.com/2025/08/07/zion-tech-hub-research-team-set-to-develop-ai-user-friendly-model-for-cardiovascular-disease-in-africa/"],
  ["Techparley Africa", "How we equip Africans with digital skills", "https://www.linkedin.com/posts/techparley-africa_techtrends-instagood-fyi-activity-7491042803725127680-HRT9"],
  ["Techparley Africa", "Our data analytics partnership with BraceMoni", "https://www.linkedin.com/posts/techparley-africa_techtrends-instagood-fyi-activity-7495451726024527873-ZBul"],
];

export const waLink = (text) =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(text)}`;

export const FOUNDER = { name: "Godsent Ndoma", role: "Founder", linkedin: "https://www.linkedin.com/in/godsent-ndoma-7b919322b/" };
export const TEAM = [
  { name: FOUNDER.name, role: FOUNDER.role, img: "founder", linkedin: FOUNDER.linkedin },
  { name: "Samuel Sowah", role: "Associate, Research Strategy and Intelligence", img: "team-samuel" },
];
