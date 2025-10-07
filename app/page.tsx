import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArticleCard } from "@/components/article-card"
import { articles, categories } from "@/lib/data"
import { ArrowRight } from "lucide-react"

export default function HomePage() {
  const featuredArticles = articles.filter((article) => article.featured)
  const latestArticles = articles.filter((article) => !article.featured).slice(0, 3)

  return (
    <div className="flex flex-col">
      <section className="relative border-b border-border/40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/modern-magazine-editorial-workspace-with-books-and.jpg" alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/90 to-background/80 dark:from-background/98 dark:via-background/95 dark:to-background/90" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-5xl font-bold tracking-tight text-balance sm:text-6xl lg:text-7xl mb-6">
              Thoughtful Stories for Curious Minds
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed mb-10">
              Exploring the intersection of culture, technology, and design. Join us on a journey through ideas that
              shape our world.
            </p>
            <div className="flex items-center justify-center gap-4">
              <Button asChild size="lg" className="h-12 px-8 text-base">
                <Link href="/articles">
                  Explore Articles
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-12 px-8 text-base bg-transparent">
                <Link href="/about">About Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      <section className="border-b border-border/40">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
          <div className="mb-12">
            <h2 className="text-3xl font-semibold tracking-tight mb-2">Featured Stories</h2>
            <p className="text-muted-foreground">Our most compelling reads this week</p>
          </div>
          <div className="space-y-16">
            {featuredArticles.map((article) => (
              <ArticleCard key={article.id} article={article} featured />
            ))}
          </div>
        </div>
      </section>

      {/* Latest Articles */}
      <section className="border-b border-border/40">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight mb-2">Latest Articles</h2>
              <p className="text-muted-foreground">Fresh perspectives and insights</p>
            </div>
            <Button asChild variant="ghost">
              <Link href="/articles">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {latestArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-semibold tracking-tight mb-2">Explore by Category</h2>
            <p className="text-muted-foreground">Discover stories that interest you</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/categories/${category.slug}`}
                className="group block rounded-lg border border-border/40 bg-card p-6 transition-all hover:border-accent hover:shadow-md"
              >
                <h3 className="text-xl font-semibold mb-2 group-hover:text-accent transition-colors">
                  {category.name}
                </h3>
                <p className="text-sm text-muted-foreground">{category.count} articles</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="border-t border-border/40">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight mb-4">Stay Updated</h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Get the latest stories delivered to your inbox. No spam, just quality content.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 rounded-md border border-input bg-background px-4 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
              <Button type="submit">Subscribe</Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}
