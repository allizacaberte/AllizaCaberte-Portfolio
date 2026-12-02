
export type ContactLink = {
  id: string;
  name: string;
  description: string;
  href: string;
};

export const contactLinks: ContactLink[] = [
  {
    id: "github",
    name: "GitHub",
    description: "Explore my code and projects",
    href: "https://github.com/allizacaberte",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    description: "Connect with me professionally",
    href: "https://www.linkedin.com/in/alliza-caberte/",
  },
  {
    id: "email",
    name: "Email",
    description: "Let's start a conversation",
    href: "mailto:alliza.caberte@gmail.com",
  },
];
