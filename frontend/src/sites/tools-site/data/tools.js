// src/sites/tools-site/data/tools.js
import img1 from "../assets/tool1.jpg";
import img2 from "../assets/tool2.jpg";
import img3 from "../assets/tool3.jpg";

export const toolsData = [
  {
    id: "t1",
    name: "AI Text Summarizer",
    description:
      "Summarize long articles or essays into short, clear summaries using AI.",
    category: "AI Tools",
    trending: true,
    image: img1,
    route: "/tools/ai-text-summarizer",
  },
  {
    id: "t2",
    name: "Image Resizer",
    description: "Resize images instantly for web or social media use.",
    category: "Image Tools",
    trending: false,
    image: img2,
    route: "/tools/image-resizer",
  },
  {
    id: "t3",
    name: "Keyword Density Checker",
    description:
      "Analyze your text to optimize SEO keyword usage across content.",
    category: "SEO Tools",
    trending: true,
    image: img3,
    route: "/tools/keyword-checker",
  },
];
