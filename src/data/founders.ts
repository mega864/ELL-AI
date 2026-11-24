export interface Founder {
  id: string;
  name: string;
  role: string;
  bio: string;
  linkedInUrl: string | null;
  initials: string;
}

export const FOUNDERS_DATA: Founder[] = [
  {
    id: "govindaraj",
    name: "Govindaraj Shankar",
    role: "Founder",
    bio: "Deep hardware and automotive engineering background, knowing how physical systems are built and tested.",
    linkedInUrl: "https://www.linkedin.com/in/govindaraj-sankar/",
    initials: "GS",
  },
  {
    id: "mallikarjunan",
    name: "Mallikarjunan Pechimuthu",
    role: "Co-Founder",
    bio: "Hands-on hardware and electronics testing engineer who knows where real systems break.",
    linkedInUrl: "https://in.linkedin.com/in/mallikarjunan-pechimuthu-29b62a1a3",
    initials: "MP",
  },
  {
    id: "meganathan",
    name: "Meganathan",
    role: "Co-Founder",
    bio: "AI engineer building the models and pipelines that turn test runs into clear answers.",
    linkedInUrl: "https://www.linkedin.com/in/meganathan-r-1b3854279/",
    initials: "M",
  },
  {
    id: "kathiravan",
    name: "Kathiravan",
    role: "Co-Founder",
    bio: "Product builder turning complex engineering workflows into tools teams can use every day.",
    linkedInUrl: "https://www.linkedin.com/in/kathiravan-rajendran/",
    initials: "K",
  },
];
