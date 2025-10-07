import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { articles } from "@/lib/data"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArticleCard } from "@/components/article-card"
import { Calendar, Clock, ArrowLeft, Share2 } from "lucide-react"

export function generateStaticParams() {
  return articles.map((article) => ({
    id: article.id,
  }))
}

export default async function ArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const article = articles.find((a) => a.id === id)

  if (!article) {
    notFound()
  }

  const relatedArticles = articles.filter((a) => a.id !== article.id && a.category === article.category).slice(0, 3)

  return (
    <div className="flex flex-col">
      {/* Back Button */}
      <div className="border-b border-border/40">
        <div className="mx-auto max-w-4xl px-6 py-6 lg:px-8">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/articles">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Articles
            </Link>
          </Button>
        </div>
      </div>

      {/* Article Header */}
      <article>
        <header className="border-b border-border/40">
          <div className="mx-auto max-w-4xl px-6 py-12 lg:px-8 lg:py-16">
            <Badge variant="secondary" className="mb-6">
              {article.category}
            </Badge>
            <h1 className="text-4xl font-semibold tracking-tight text-balance mb-6 lg:text-5xl">{article.title}</h1>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">{article.excerpt}</p>
            <div className="flex flex-wrap items-center gap-6 text-sm">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                  <span className="text-sm font-medium">{article.author.charAt(0)}</span>
                </div>
                <div>
                  <div className="font-medium">{article.author}</div>
                  <div className="text-muted-foreground text-xs">Author</div>
                </div>
              </div>
              <div className="flex items-center gap-4 text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" />
                  {new Date(article.date).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4" />
                  {article.readTime}
                </span>
              </div>
              <Button variant="ghost" size="sm" className="ml-auto">
                <Share2 className="mr-2 h-4 w-4" />
                Share
              </Button>
            </div>
          </div>
        </header>

        {/* Featured Image */}
        <div className="border-b border-border/40">
          <div className="mx-auto max-w-5xl px-6 py-8 lg:px-8 lg:py-12">
            <div className="relative aspect-[16/9] overflow-hidden rounded-lg">
              <Image
                src={article.image || "/placeholder.svg"}
                alt={article.title}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>

        {/* Article Content */}
        <div className="border-b border-border/40">
          <div className="mx-auto max-w-3xl px-6 py-12 lg:px-8 lg:py-16">
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="text-pretty leading-relaxed">
                In an era where sustainability has become more than just a buzzword, architects around the world are
                reimagining how we design and construct our living spaces. This shift represents not just a trend, but a
                fundamental rethinking of our relationship with the built environment.
              </p>

              <h2 className="text-2xl font-semibold tracking-tight mt-12 mb-4">The New Paradigm</h2>
              <p className="text-pretty leading-relaxed">
                Modern sustainable architecture goes beyond simply installing solar panels or using recycled materials.
                It's about creating buildings that work in harmony with their environment, reducing energy consumption
                while enhancing the quality of life for their inhabitants.
              </p>

              <p className="text-pretty leading-relaxed">
                Leading architects are now considering factors like passive heating and cooling, natural light
                optimization, and the use of locally sourced materials. These considerations are integrated from the
                earliest stages of design, rather than being added as afterthoughts.
              </p>

              <h2 className="text-2xl font-semibold tracking-tight mt-12 mb-4">Innovation in Practice</h2>
              <p className="text-pretty leading-relaxed">
                From vertical forests in Milan to zero-energy buildings in Copenhagen, examples of sustainable
                architecture are emerging worldwide. These projects demonstrate that environmental responsibility and
                aesthetic excellence are not mutually exclusive—in fact, they often enhance each other.
              </p>

              <p className="text-pretty leading-relaxed">
                The integration of smart technology allows these buildings to adapt to changing conditions, optimizing
                energy use in real-time. Sensors monitor everything from air quality to occupancy patterns, ensuring
                that resources are used efficiently without compromising comfort.
              </p>

              <h2 className="text-2xl font-semibold tracking-tight mt-12 mb-4">Looking Forward</h2>
              <p className="text-pretty leading-relaxed">
                As we face the challenges of climate change and urbanization, sustainable architecture offers a path
                forward. It's not just about building better structures—it's about creating spaces that nurture both
                people and planet, setting a new standard for how we live and work.
              </p>
            </div>
          </div>
        </div>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <section className="bg-muted/30">
            <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-16">
              <h2 className="text-2xl font-semibold tracking-tight mb-8">Related Articles</h2>
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {relatedArticles.map((relatedArticle) => (
                  <ArticleCard key={relatedArticle.id} article={relatedArticle} />
                ))}
              </div>
            </div>
          </section>
        )}
      </article>
    </div>
  )
}
