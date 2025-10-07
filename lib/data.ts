export interface Article {
  id: string
  title: string
  excerpt: string
  category: string
  author: string
  date: string
  readTime: string
  image: string
  featured?: boolean
}

export const articles: Article[] = [
  {
    id: "1",
    title: "The Future of Sustainable Architecture",
    excerpt:
      "Exploring how modern architects are reimagining urban spaces with sustainability at the core of their designs.",
    category: "Design",
    author: "Sarah Chen",
    date: "2024-03-15",
    readTime: "8 min read",
    image: "/modern-sustainable-architecture.jpg",
    featured: true,
  },
  {
    id: "2",
    title: "Minimalism in the Digital Age",
    excerpt: "How less is becoming more in our increasingly connected world, and why it matters for mental health.",
    category: "Culture",
    author: "James Morrison",
    date: "2024-03-12",
    readTime: "6 min read",
    image: "/minimalist-digital-workspace.jpg",
    featured: true,
  },
  {
    id: "3",
    title: "The Art of Slow Living",
    excerpt: "Rediscovering the joy of taking time in a world that never stops moving.",
    category: "Lifestyle",
    author: "Emma Rodriguez",
    date: "2024-03-10",
    readTime: "5 min read",
    image: "/peaceful-slow-living-scene.jpg",
  },
  {
    id: "4",
    title: "Crafting Digital Experiences",
    excerpt: "The intersection of design thinking and user experience in creating memorable digital products.",
    category: "Technology",
    author: "Michael Park",
    date: "2024-03-08",
    readTime: "7 min read",
    image: "/digital-interface-design.jpg",
  },
  {
    id: "5",
    title: "The Renaissance of Analog",
    excerpt: "Why vinyl records, film cameras, and handwritten letters are making a comeback.",
    category: "Culture",
    author: "Lisa Thompson",
    date: "2024-03-05",
    readTime: "6 min read",
    image: "/vintage-analog-equipment.jpg",
  },
  {
    id: "6",
    title: "Biophilic Design Principles",
    excerpt: "Bringing nature indoors through thoughtful design choices that enhance wellbeing.",
    category: "Design",
    author: "David Kim",
    date: "2024-03-01",
    readTime: "9 min read",
    image: "/biophilic-interior-design.jpg",
  },
]

export const categories = [
  { name: "Design", count: 24, slug: "design" },
  { name: "Culture", count: 18, slug: "culture" },
  { name: "Technology", count: 32, slug: "technology" },
  { name: "Lifestyle", count: 15, slug: "lifestyle" },
]
