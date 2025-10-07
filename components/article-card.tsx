import Link from "next/link"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Article } from "@/lib/data"
import { Calendar, Clock } from "lucide-react"

interface ArticleCardProps {
  article: Article
  featured?: boolean
}

export function ArticleCard({ article, featured = false }: ArticleCardProps) {
  if (featured) {
    return (
      <Link href={`/articles/${article.id}`} className="group block">
        <Card className="overflow-hidden border-0 shadow-none bg-transparent">
          <CardContent className="p-0">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                <Image
                  src={article.image || "/placeholder.svg"}
                  alt={article.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col justify-center">
                <Badge variant="secondary" className="w-fit mb-4">
                  {article.category}
                </Badge>
                <h2 className="text-3xl font-semibold tracking-tight mb-4 text-balance group-hover:text-accent transition-colors">
                  {article.title}
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6">{article.excerpt}</p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">{article.author}</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {new Date(article.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {article.readTime}
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>
    )
  }

  return (
    <Link href={`/articles/${article.id}`} className="group block">
      <Card className="overflow-hidden border-0 shadow-none bg-transparent h-full">
        <CardContent className="p-0 flex flex-col h-full">
          <div className="relative aspect-[3/2] overflow-hidden rounded-lg mb-4">
            <Image
              src={article.image || "/placeholder.svg"}
              alt={article.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <div className="flex flex-col flex-1">
            <Badge variant="secondary" className="w-fit mb-3">
              {article.category}
            </Badge>
            <h3 className="text-xl font-semibold tracking-tight mb-2 text-balance group-hover:text-accent transition-colors">
              {article.title}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">{article.excerpt}</p>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="font-medium text-foreground">{article.author}</span>
              <span className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {article.readTime}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
