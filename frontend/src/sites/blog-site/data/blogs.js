// src/sites/blog-site/data/blogs.js
import blog1 from "../assets/blog1.jpg";
import blog2 from "../assets/blog2.jpg";
import blog3 from "../assets/blog3.jpg";

export const blogs = [
  {
    id: "1",
    title: "The Future of AI in Web Development",
    author: "Altamash Shivkar",
    date: "2025-10-12",
    thumbnail: blog1, // ✅ matches your components
    slug: "future-of-ai-in-web-dev",
    category: "AI & Dev",
    categorySlug: "ai-dev",
    excerpt:
      "How artificial intelligence is reshaping web development — from smart design to intelligent debugging.",
    content: `
      <p>Artificial Intelligence is rapidly changing the way developers build, test, and deploy web apps.</p>
      <p>From AI-assisted coding to automated testing, developers can now focus more on creativity and user experience.</p>
    `,
  },
  {
    id: "2",
    title: "Top 10 Frontend Trends to Watch in 2025",
    author: "Jane Doe",
    date: "2025-09-25",
    thumbnail: blog2, // ✅
    slug: "frontend-trends-2025",
    category: "Frontend",
    categorySlug: "frontend",
    excerpt:
      "From React Server Components to AI-assisted code completion — here are the top frontend technologies for 2025.",
    content: `
      <p>The frontend ecosystem continues to evolve at lightning speed.</p>
      <p>In 2025, expect more AI-powered tools and better server-side rendering options for React.</p>
    `,
  },
  {
    id: "3",
    title: "Optimizing Your MERN Stack App for SEO",
    author: "John Smith",
    date: "2025-08-18",
    thumbnail: blog3, // ✅
    slug: "mern-seo-optimization",
    category: "MERN & SEO",
    categorySlug: "mern-seo",
    excerpt:
      "A practical guide to SEO optimization for React and Node.js-based apps.",
    content: `
      <p>SEO and performance optimization are crucial for modern web apps.</p>
      <p>This post explains how to handle meta tags, server-side rendering, and page speed in MERN apps.</p>
    `,
  },
];
