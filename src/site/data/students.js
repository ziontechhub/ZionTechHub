// Names, countries and quotes come from Zion Tech Hub's published student testimonials.
export const STUDENTS = [
  { id: "linda", name: "Linda Calixte", role: "Data Analyst", flag: "us", country: "United States", quote: "Zion Tech Hub has helped me transition into data analytics smoothly." },
  { id: "martha", name: "Martha Imoh", role: "Data Analyst", flag: "ng", country: "Nigeria" },
  { id: "timothy", name: "Timothy Adams", role: "Data Analyst", flag: "gb", country: "United Kingdom", quote: "Working with them was a game-changer." },
  { id: "samuel", name: "Samuel Sowah", role: "Data Analyst", flag: "gh", country: "Ghana" },
  { id: "aphiwe", name: "Miss Aphiwe", role: "Data Analytics student", flag: "za", country: "South Africa" },
  { id: "satya", name: "Satyashree Sahu", role: "Credit Manager", flag: "in", country: "India", quote: "Whether it’s live or recorded sessions, I thoroughly enjoy both." },
];
export const student = (id) => STUDENTS.find((s) => s.id === id);
