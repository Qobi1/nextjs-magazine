import { Card, CardContent } from "@/components/ui/card"

const team = [
  {
    name: "Sarah Chen",
    role: "Editor in Chief",
    bio: "With over 15 years in editorial leadership, Sarah brings a passion for storytelling and a keen eye for emerging trends.",
  },
  {
    name: "James Morrison",
    role: "Senior Writer",
    bio: "James specializes in cultural commentary and has contributed to numerous international publications.",
  },
  {
    name: "Emma Rodriguez",
    role: "Lifestyle Editor",
    bio: "Emma curates our lifestyle content, focusing on sustainable living and mindful practices.",
  },
  {
    name: "Michael Park",
    role: "Technology Editor",
    bio: "Michael explores the intersection of technology and society, with a focus on human-centered design.",
  },
]

const values = [
  {
    title: "Thoughtful Curation",
    description: "We carefully select stories that matter, prioritizing depth and insight over clickbait.",
  },
  {
    title: "Diverse Perspectives",
    description: "Our content reflects a wide range of voices and viewpoints, enriching the conversation.",
  },
  {
    title: "Quality Writing",
    description: "Every piece is crafted with care, edited meticulously, and designed to engage and inform.",
  },
  {
    title: "Community Focus",
    description: "We're building a community of curious minds who value meaningful content and thoughtful discourse.",
  },
]

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="border-b border-border/40 bg-muted/30">
        <div className="mx-auto max-w-4xl px-6 py-16 lg:px-8 lg:py-24 text-center">
          <h1 className="text-4xl font-semibold tracking-tight text-balance mb-6 lg:text-5xl">About Modern</h1>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            We're a contemporary magazine dedicated to exploring the ideas, people, and innovations shaping our world.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="border-b border-border/40">
        <div className="mx-auto max-w-4xl px-6 py-16 lg:px-8 lg:py-20">
          <h2 className="text-3xl font-semibold tracking-tight mb-6 text-center">Our Mission</h2>
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <p className="text-pretty leading-relaxed text-center text-muted-foreground">
              In an age of information overload, we believe in the power of thoughtful, well-crafted stories. Our
              mission is to provide a space where ideas can breathe, where complexity is embraced, and where readers can
              engage with content that challenges and inspires.
            </p>
            <p className="text-pretty leading-relaxed text-center text-muted-foreground mt-4">
              We cover the intersection of culture, technology, and design—not as separate domains, but as
              interconnected forces that shape how we live, work, and create. Every article is an invitation to think
              deeper, look closer, and engage more meaningfully with the world around us.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-b border-border/40 bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
          <h2 className="text-3xl font-semibold tracking-tight mb-12 text-center">Our Values</h2>
          <div className="grid gap-8 md:grid-cols-2">
            {values.map((value) => (
              <Card key={value.title} className="border-border/40">
                <CardContent className="p-8">
                  <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="border-b border-border/40">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
          <h2 className="text-3xl font-semibold tracking-tight mb-12 text-center">Meet the Team</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <div key={member.name} className="text-center">
                <div className="relative w-32 h-32 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
                  <span className="text-3xl font-medium">{member.name.charAt(0)}</span>
                </div>
                <h3 className="text-lg font-semibold mb-1">{member.name}</h3>
                <p className="text-sm text-accent mb-3">{member.role}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-muted/30">
        <div className="mx-auto max-w-4xl px-6 py-16 lg:px-8 lg:py-20 text-center">
          <h2 className="text-3xl font-semibold tracking-tight mb-4">Join Our Community</h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter and be part of a community that values thoughtful content and meaningful
            conversations.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 rounded-md border border-input bg-background px-4 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-2 text-sm font-medium text-primary-foreground ring-offset-background transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  )
}
