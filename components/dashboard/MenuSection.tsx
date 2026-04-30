"use client";

import { useState, useEffect } from "react";
import InfiniteMenu from "../InfiniteMenu";

const menuItems = [
  {
    image: "https://picsum.photos/400/400?grayscale&random=1",
    link: "#projects",
    title: "PROJECTS",
    description: "EchoWatch, Syntheon, GhostShell",
  },
  {
    image: "https://picsum.photos/400/400?grayscale&random=2",
    link: "#skills",
    title: "SKILLS",
    description: "ML, AI, Security, Frontend",
  },
  {
    image: "https://picsum.photos/400/400?grayscale&random=3",
    link: "#about",
    title: "ABOUT",
    description: "BCA Data Science, Bangalore",
  },
  {
    image: "https://picsum.photos/400/400?grayscale&random=4",
    link: "mailto:gsbhuvan78@gmail.com",
    title: "CONTACT",
    description: "gsbhuvan78@gmail.com",
  },
  {
    image: "https://picsum.photos/400/400?grayscale&random=5",
    link: "https://www.linkedin.com/in/bhuvan-gs",
    title: "LINKEDIN",
    description: "Connect with me",
  },
  {
    image: "https://picsum.photos/400/400?grayscale&random=6",
    link: "#interests",
    title: "INTERESTS",
    description: "AI, Cybersecurity, Data",
  },
];

export function MenuSection() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <InfiniteMenu items={menuItems} scale={0.8} />
    </div>
  );
}
