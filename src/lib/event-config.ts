export interface RitualItem {
  id: string;
  time: string;
  title: string;
  hindiSubtitle: string;
  description: string;
  icon: "kalash" | "puja" | "flame" | "feast" | "music";
}

export const EVENT_CONFIG = {
  sacredHeader: "|| श्री गणेशाय नमः ||",
  mantraSubtext: "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ । निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥",
  title: "Grih Pravesh Ceremony",
  familyName: "The Mishra Family",
  hostsLine: "Smt.Munni Mishra & Ranjay Mishra along with Mayank Raj",
  residenceName: '"Mishra Nivas" — Residence No. 402',
  invitationMessage:
    "With the divine blessings of Lord Ganesha and the warm wishes of our elders, we joyfully invite you and your family to grace the auspicious Grih Pravesh ceremony of our new home. Your presence, warmth, and blessings will make this new beginning truly unforgettable.",

  // Date & Timing Details
  dateDisplay: "Monday, 14 December 2026",
  isoStartDate: "2026-12-14T09:15:00+05:30",
  panchangDetail: "Margashirsha Shukla Panchami • Shubh Abhijit Muhurat",
  muhuratTime: "09:15 AM – 02:30 PM",
  pujaSummary: "Kalash Yatra, Vastu Puja & Purnahuti",
  lunchTime: "FROM 01:45 PM",
  dinnerTime: "FROM 08:00 PM",

  // Venue Details
  venueTitle: "Vaastu shailey appartment",
  venueAddressLines: [
    "Near Sri Chaitanya Techno School, 51 S.M. Bose Road (near Duckback More, Lahabagan), Agarpara / Panihati."
  ],
  contactNote: "For directions or assistance: +91 9608774243 (Mayank Raj)",
  googleMapsUrl:
    "https://www.google.com/maps/place/Sri+Chaitanya+Techno+School/@22.6875026,88.3792657,17z/data=!3m1!4b1!4m6!3m5!1s0x39f89dc498769123:0xc035481276a2743a!8m2!3d22.6875026!4d88.3818406!16s%2Fg%2F11fhr2rwf_?entry=ttu&g_ep=EgoyMDI2MTIwOC4wIKXMDSoASAFQAw%3D%3D",
  googleMapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3681.09512298879!2d88.37926567530387!3d22.687502579409546!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f89dc498769123%3A0xc035481276a2743a!2sSri%20Chaitanya%20Techno%20School!5e0!3m2!1sen!2sin!4v1796966528404!5m2!1sen!2sin",

  // Ritual Schedule
  schedule: [
    {
      id: "kalash-yatra",
      time: "10:30 AM",
      title: "Kalash Yatra & Dwar Puja",
      hindiSubtitle: "कलश यात्रा एवं द्वार पूजा",
      description:
        "Welcoming prosperity at the threshold with sacred mango-leaf Kalash, auspicious conch shells, and threshold worship.",
      icon: "kalash",
    },
    {
      id: "ganesh-vastu",
      time: "11:15 AM",
      title: "Ganesh Vandana & Griha Pravesh",
      hindiSubtitle: "गणेश वंदना एवं गृह प्रवेश मुहूर्त",
      description:
        "Auspicious first entry into the home with boiled milk ritual, Ganesh-Lakshmi sthapana, and Vastu Shanti Sankalp.",
      icon: "puja",
    },
    {
      id: "havan",
      time: "12:45 AM",
      title: "Pavitra Havan & Purnahuti",
      hindiSubtitle: "पवित्र हवन एवं पूर्णाहुति",
      description:
        "Sacred fire offerings seeking peace, harmony, good health, and divine abundance for everyone gathered.",
      icon: "flame",
    },
    {
      id: "maha-prasad",
      time: "01:00 PM",
      title: "Maha Prasad (Festive Lunch)",
      hindiSubtitle: "महाप्रसाद एवं प्रीतिभोज",
      description:
        "Traditional Satvik celebratory feast served with warm hospitality, sweets, and family togetherness.",
      icon: "feast",
    },
    {
      id: "Dinner",
      time: "07:00 PM",
      title: "Sandhya Aarti, Sangeet & Dinner",
      hindiSubtitle: "संध्या आरती एवं रात्रिभोज",
      description:
        "Evening lamp lighting, devotional melodies, candid family portraits, and celebratory dinner.",
      icon: "music",
    },
  ] satisfies RitualItem[],

  // Cloudinary Photo Gallery Settings
  cloudinaryTag: "grih-pravesh",
  blessingTag: "grih-pravesh-blessing",
  photoCategories: ["All", "Puja", "Family", "Decor", "Feast"] as const,
};
