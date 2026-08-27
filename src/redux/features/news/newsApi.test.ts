/**
 * @jest-environment node
 */
import { fetchNews } from "./newsApi"
import { Article } from "@/types/news"
function isValidArticle(article: any): article is Article {
  return (
    typeof article.title === "string" &&
    typeof article.url === "string" &&
    typeof article.publishedAt === "string" &&
    typeof article.source === "object" &&
    typeof article.source.name === "string"
  )
}
test("fetches real articles and data from the live API", async () => {
  const data = await fetchNews()

  expect(data.articles).toBeDefined()
  expect(Array.isArray(data.articles)).toBe(true)
  expect(data.articles.length).toBeGreaterThan(0)
  data.articles.forEach((article: any) => {
    expect(isValidArticle(article)).toBe(true)
  })
  
}, 10000)
