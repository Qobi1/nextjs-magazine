import { notFound } from "next/navigation"
import Link from "next/link"
import { articles, categories } from "@/lib/data"
import { ArticleCard } from "@/components/article-card"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export function generateStaticParams() {
  return categories.map((category) => ({
    slug: category.slug,
  }))
}

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const category = categories.find((c) => c.slug === params.slug)

  if (!category) {
    notFound()
  }

  const categoryArticles = articles.filter((article) => article.category === category.name)

  return (
    <div className="flex flex-col">
      {/* Back Button */}
      <div className="border-b border-border/40">
        <div className="mx-auto max-w-7xl px-6 py-6 lg:px-8">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/categories">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Categories
            </Link>
          </Button>
        </div>
      </div>

      {/* Header */}
      <section className="border-b border-border/40 bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-16">
          <h1 className="text-4xl font-semibold tracking-tight text-balance mb-4">{category.name}</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            {category.count} articles exploring {category.name.toLowerCase()}
          </p>
        </div>
      </section>

      {/* Articles Grid */}
      <section>
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-16">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {categoryArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
