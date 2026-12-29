export const clinic = {
  name: "BrightSmile Dental Clinic",
  doctor: {
    name: "Dr. Aanya Mehta",
    qualifications: "BDS, MDS (Conservative Dentistry & Endodontics)",
    photo:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=1000&q=85",
    photoAlt: "Portrait of a dentist in a white coat",
  },
  phone: "+91 98765 43210",
  phoneLink: "+919876543210",
  whatsapp: "919876543210",
  address: "2nd Floor, Sector 56 Market, Gurugram, Haryana 122011",
  timings: [
    { days: "Monday – Saturday", hours: "10:00 AM – 7:00 PM" },
    { days: "Sunday", hours: "By appointment" },
  ],
  preferredTimes: [
    "Morning (10 AM – 1 PM)",
    "Afternoon (1 PM – 4 PM)",
    "Evening (4 PM – 7 PM)",
    "Flexible",
  ],
  treatments: [
    {
      title: "Teeth cleaning",
      description:
        "A professional cleaning visit to help keep your teeth and gums healthy.",
      icon: "sparkle",
    },
    {
      title: "Root canal care",
      description:
        "Assessment and treatment options for teeth that may need endodontic care.",
      icon: "tooth",
    },
    {
      title: "Braces & alignment",
      description:
        "Discuss alignment options and a treatment plan shaped around your needs.",
      icon: "smile",
    },
    {
      title: "Dental implants",
      description:
        "Explore tooth replacement options with a careful, individual assessment.",
      icon: "implant",
    },
    {
      title: "Teeth whitening",
      description:
        "Talk through professional whitening options and what may suit your smile.",
      icon: "sun",
    },
    {
      title: "Family dentistry",
      description:
        "Friendly, routine dental visits for adults and children in one clinic.",
      icon: "family",
    },
  ],
  photos: {
    hero: {
      src: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1600&q=90",
      alt: "Bright, modern dental clinic treatment room",
    },
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1200&q=85",
        alt: "Sunlit dental clinic treatment room",
      },
      {
        src: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1200&q=85",
        alt: "Dental care tools arranged on a clean surface",
      },
      {
        src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=85",
        alt: "Contemporary dental clinic interior",
      },
      {
        src: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1200&q=85",
        alt: "Dentist preparing a clean treatment space",
      },
      {
        src: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=1200&q=85",
        alt: "Dental examination room with modern equipment",
      },
    ],
  },
  sampleNotice: "Sample clinic details — replace before publishing.",
} as const;
