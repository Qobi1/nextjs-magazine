import Link from "next/link"
import { categories, articles } from "@/lib/data"
import { ArrowRight } from "lucide-react"

export default function CategoriesPage() {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="border-b border-border/40 bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-16">
          <h1 className="text-4xl font-semibold tracking-tight text-balance mb-4">Categories</h1>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
            Explore our diverse range of topics and discover stories that resonate with your interests.
          </p>
        </div>
      </section>

      {/* Categories Grid */}
      <section>
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-16">
          <div className="grid gap-8 md:grid-cols-2">
            {categories.map((category) => {
              const categoryArticles = articles.filter((article) => article.category === category.name).slice(0, 3)

              return (
                <div
                  key={category.slug}
                  className="group rounded-lg border border-border/40 bg-card p-8 transition-all hover:border-accent hover:shadow-lg"
                >
                  <div className="mb-6">
                    <h2 className="text-2xl font-semibold mb-2 group-hover:text-accent transition-colors">
                      {category.name}
                    </h2>
                    <p className="text-sm text-muted-foreground">{category.count} articles</p>
                  </div>

                  <div className="space-y-4 mb-6">
                    {categoryArticles.map((article) => (
                      <Link key={article.id} href={`/articles/${article.id}`} className="block group/article">
                        <h3 className="text-sm font-medium mb-1 group-hover/article:text-accent transition-colors line-clamp-2">
                          {article.title}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          {article.author} · {article.readTime}
                        </p>
                      </Link>
                    ))}
                  </div>

                  <Link
                    href={`/categories/${category.slug}`}
                    className="inline-flex items-center text-sm font-medium text-accent hover:underline"
                  >
                    View all {category.name} articles
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
